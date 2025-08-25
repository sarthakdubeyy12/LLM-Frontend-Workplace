import React, { useState } from 'react';
import { Handle, Position } from 'reactflow';

export const AgentNode = ({ id, data }) => {
  const [agentName, setAgentName] = useState(data?.label || 'Agent');

  return (
    <div
      style={{
        width: 260, // Increased width to allow for symmetric padding
        padding: 12, // Consistent outer padding
        border: '2px solid #4B5EFC', // Professional blue
        borderRadius: 12, // Softer corners
        backgroundColor: '#F5F7FF', // Clean background
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)', // Subtle shadow
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        fontFamily: '"Segoe UI", Roboto, Arial, sans-serif', // Modern typography
        fontSize: 14,
      }}
    >
      {/* Node Label */}
      <div
        style={{
          fontWeight: '600', // Readable bold
          marginBottom: 10, // Consistent spacing
          textAlign: 'center',
          color: '#1E3A8A', // Dark professional blue
          textTransform: 'uppercase', // Subtle professional touch
          letterSpacing: '0.5px', // Improved readability
        }}
      >
        Agent Node
      </div>

      {/* Agent Name Input Container */}
      <div style={{ padding: '0 12px' }}> {/* Equal padding on left and right */}
        <input
          type="text"
          value={agentName}
          onChange={(e) => setAgentName(e.target.value)}
          placeholder="Enter Agent Name"
          style={{
            padding: 8, // Consistent inner padding
            borderRadius: 6, // Softer corners
            border: '1px solid #CBD5E1', // Lighter border
            outline: 'none',
            width: '100%', // Fills the inner container
            boxSizing: 'border-box', // Ensures padding doesn't exceed width
            fontSize: 14,
            transition: 'border-color 0.2s', // Smooth focus effect
            '&:focus': {
              borderColor: '#4B5EFC', // Highlight on focus
            },
          }}
        />
      </div>

      {/* Connectivity Handles */}
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-input`}
        style={{
          background: '#4B5EFC',
          width: 10,
          height: 10,
          borderRadius: '50%',
          top: '50%',
          transform: 'translateY(-50%)',
        }}
      />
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