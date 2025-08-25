import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { NotificationNode } from './nodes/NotificationNode';
import { DataNode } from './nodes/DataNode';
import { AgentNode } from './nodes/AgentNode';
import { ProcessNode } from './nodes/ProcessNode';
import { TimerNode } from './nodes/TimerNode';
import { DecisionNode } from './nodes/DecisionNode';
import { ConditionNode } from './nodes/ConditionNode';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  notification: NotificationNode,
  data: DataNode,
  agent: AgentNode,
  process: ProcessNode,
  timer: TimerNode,
  output: OutputNode,
  decision: DecisionNode,
  condition: ConditionNode,
};

const nodeButtons = [
  { type: 'customInput', label: 'Input' },
  { type: 'llm', label: 'LLM' },
  { type: 'customOutput', label: 'Output' },
  { type: 'text', label: 'Text' },
  { type: 'notification', label: 'Notification' },
  { type: 'data', label: 'Data' },
  { type: 'agent', label: 'Agent' },
  { type: 'process', label: 'Process' },
  { type: 'timer', label: 'Timer' },
  { type: 'decision', label: 'Decision' },
  { type: 'condition', label: 'Condition' },
];

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const { nodes, edges, getNodeID, addNode, onNodesChange, onEdgesChange, onConnect } =
    useStore(selector, shallow);

  const getInitNodeData = (nodeID, type) => ({ id: nodeID, nodeType: type });

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const appData = event.dataTransfer.getData('application/reactflow');
      if (!appData) return;

      const { nodeType: type } = JSON.parse(appData);
      if (!type) return;

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const nodeID = getNodeID(type);
      addNode({ id: nodeID, type, position, data: getInitNodeData(nodeID, type) });
    },
    [reactFlowInstance, addNode, getNodeID]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType }));
    event.dataTransfer.effectAllowed = 'move';
  };

  const onConnectEnhanced = (params) => {
    onConnect({
      ...params,
      style: { stroke: '#7C3AED', strokeWidth: 3 },
      animated: true,
    });
  };

  // Calculate bounding box for MiniMap
  const getMiniMapScale = () => {
    if (nodes.length === 0) return { scaleX: 1, scaleY: 1, minX: 0, minY: 0 };
    const padding = 20;
    const minX = Math.min(...nodes.map((n) => n.position.x));
    const minY = Math.min(...nodes.map((n) => n.position.y));
    const maxX = Math.max(...nodes.map((n) => n.position.x));
    const maxY = Math.max(...nodes.map((n) => n.position.y));
    const mapWidth = 180 - padding * 2;
    const mapHeight = 120 - padding * 2;
    const scaleX = mapWidth / (maxX - minX + 1);
    const scaleY = mapHeight / (maxY - minY + 1);
    return { scaleX, scaleY, minX, minY, padding };
  };

  const { scaleX, scaleY, minX, minY, padding } = getMiniMapScale();

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Toolbar */}
      <div
        style={{
          padding: '14px 20px',
          backgroundColor: '#F0F4FF',
          borderBottom: '1px solid #D1D9FF',
          display: 'flex',
          gap: '12px',
          flexWrap: 'wrap',
          boxShadow: '0 3px 10px rgba(0,0,0,0.08)',
          alignItems: 'center',
        }}
      >
        {nodeButtons.map((button) => (
          <button
            key={button.type}
            onDragStart={(e) => onDragStart(e, button.type)}
            draggable
            style={{
              padding: '12px 22px',
              border: 'none',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #4B5EFC, #7C3AED)',
              color: '#FFF',
              fontWeight: 600,
              fontSize: '15px',
              cursor: 'grab',
              boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
              transition: 'all 0.2s ease-in-out',
              userSelect: 'none',
            }}
          >
            {button.label}
          </button>
        ))}
      </div>

      <div ref={reactFlowWrapper} style={{ flex: 1, position: 'relative' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnectEnhanced}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onInit={setReactFlowInstance}
          nodeTypes={nodeTypes}
          proOptions={proOptions}
          snapGrid={[gridSize, gridSize]}
          connectionLineType="smoothstep"
          connectionLineStyle={{ stroke: '#7C3AED', strokeWidth: 3 }}
          style={{ backgroundColor: '#EDE9FE' }}
        >
          <Background color="#111" gap={gridSize} size={1} />
          <Controls />

          {/* Custom MiniMap */}
          <div
            style={{
              position: 'absolute',
              top: 600,
              right: 20,
              width: '180px',
              height: '120px',
              backgroundColor: 'rgba(243, 232, 255, 0.9)',
              border: '1px solid #7C3AED',
              borderRadius: '8px',
              padding: '4px',
              overflow: 'hidden',
              pointerEvents: 'none',
              boxShadow: '0 2px 10px rgba(96, 40, 40, 0.15)',
              zIndex: 10,
            }}
          >
            {nodes.map((node) => (
              <div
                key={node.id}
                style={{
                  position: 'absolute',
                  left: `${padding + (node.position.x - minX) * scaleX}px`,
                  top: `${padding + (node.position.y - minY) * scaleY}px`,
                  width: '6px',
                  height: '6px',
                  backgroundColor: '#111',
                  borderRadius: '50%',
                }}
              />
            ))}
          </div>
        </ReactFlow>
      </div>
    </div>
  );
};