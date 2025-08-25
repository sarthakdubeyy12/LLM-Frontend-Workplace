import { useState } from 'react';
import { Handle, Position } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <div
      style={{
        width: 260, // Consistent width
        padding: 12, // Consistent outer padding
        border: '2px solid #4B5EFC', // Professional blue (updated from #4f46e5)
        borderRadius: 12, // Softer corners
        backgroundColor: '#F5F7FF', // Clean background (updated from #eef2ff)
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)', // Softer, professional shadow
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch', // Ensures proper alignment
        fontFamily: '"Segoe UI", Roboto, Arial, sans-serif', // Modern typography
        fontSize: 14,
      }}
    >
      {/* Node Label */}
      <div
        style={{
          fontWeight: '600', // Lighter bold for readability
          marginBottom: 10, // Increased spacing
          textAlign: 'center',
          color: '#1E3A8A', // Dark professional blue
          textTransform: 'uppercase', // Subtle professional touch
          letterSpacing: '0.5px', // Improved readability
        }}
      >
        Text Node
      </div>

      {/* Input Container with Symmetric Padding */}
      <div style={{ padding: '0 12px' }}> {/* Equal left and right padding */}
        <input
          type="text"
          value={currText}
          onChange={handleTextChange}
          placeholder="Enter text..."
          style={{
            padding: 8, // Increased padding
            borderRadius: 6, // Softer corners
            border: '1px solid #CBD5E1', // Lighter border (updated from #c7d2fe)
            outline: 'none',
            width: '100%', // Fills the inner container
            boxSizing: 'border-box', // Already present, maintained
            fontSize: 14,
            transition: 'border-color 0.2s', // Smooth focus effect
            '&:focus': {
              borderColor: '#4B5EFC', // Highlight on focus
            },
          }}
        />
      </div>

      {/* Handles */}
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-input`}
        style={{
          background: '#4B5EFC', // Updated handle color
          width: 10,
          height: 10,
          borderRadius: '50%', // Circular handles
          top: '50%',
          transform: 'translateY(-50%)',
        }}
      />
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{
          background: '#4B5EFC', // Updated handle color
          width: 10,
          height: 10,
          borderRadius: '50%', // Circular handles
          top: '50%',
          transform: 'translateY(-50%)',
        }}
      />
    </div>
  );
};