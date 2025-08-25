import { useState } from 'react';
import { Handle, Position } from 'reactflow';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  const handleNameChange = (e) => setCurrName(e.target.value);
  const handleTypeChange = (e) => setInputType(e.target.value);

  return (
    <div
      style={{
        width: 260,
        padding: 12,
        border: '2px solid #4B5EFC',
        borderRadius: 12,
        backgroundColor: '#F5F7FF',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        fontFamily: '"Segoe UI", Roboto, Arial, sans-serif',
        fontSize: 14,
      }}
    >
      <div
        style={{
          fontWeight: '600',
          marginBottom: 10,
          textAlign: 'center',
          color: '#1E3A8A',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        }}
      >
        Input Node
      </div>

      <label style={{ marginBottom: 8, display: 'block' }}>
        Name:
        <div style={{ padding: '0 12px' }}>
          <input
            type="text"
            value={currName}
            onChange={handleNameChange}
            style={{
              width: '100%',
              padding: 8,
              marginTop: 4,
              borderRadius: 6,
              border: '1px solid #CBD5E1',
              outline: 'none',
              boxSizing: 'border-box',
              fontSize: 14,
              transition: 'border-color 0.2s',
            }}
          />
        </div>
      </label>

      <label style={{ marginBottom: 8, display: 'block' }}>
        Type:
        <div style={{ padding: '0 12px' }}>
          <select
            value={inputType}
            onChange={handleTypeChange}
            style={{
              width: '100%',
              padding: 8,
              marginTop: 4,
              borderRadius: 6,
              border: '1px solid #CBD5E1',
              outline: 'none',
              boxSizing: 'border-box',
              fontSize: 14,
              backgroundColor: '#F5F7FF',
              transition: 'border-color 0.2s',
            }}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </div>
      </label>

      {/* Only keep the right source handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{
          background: '#4B5EFC',
          width: 10,
          height: 10,
          borderRadius: '50%',
          top: '50%',
          transform: 'translateY(-50%)',
        }}
      />
    </div>
  );
};