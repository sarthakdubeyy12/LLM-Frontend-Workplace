import React, { useState } from 'react';
import { Handle, Position } from 'reactflow';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  return (
    <div
      style={{
        width: 260, // Consistent width
        padding: 12, // Consistent outer padding
        border: '2px solid #4B5EFC', // Professional blue (updated from #16a34a)
        borderRadius: 12, // Softer corners
        backgroundColor: '#F5F7FF', // Clean background (updated from #dcfce7)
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
        Output Node
      </div>

      {/* Name Field */}
      <label style={{ marginBottom: 8, display: 'block' }}>
        Name:
        <div style={{ padding: '0 12px' }}> {/* Equal left and right padding */}
          <input
            type="text"
            value={currName}
            onChange={(e) => setCurrName(e.target.value)}
            placeholder="Enter output name..."
            style={{
              width: '100%',
              padding: 8, // Increased padding
              marginTop: 4, // Adjusted spacing
              borderRadius: 6, // Softer corners
              border: '1px solid #CBD5E1', // Lighter border (updated from #a7f3d0)
              outline: 'none',
              boxSizing: 'border-box', // Ensures padding doesn't exceed width
              fontSize: 14,
              transition: 'border-color 0.2s', // Smooth focus effect
              '&:focus': {
                borderColor: '#4B5EFC', // Highlight on focus
              },
            }}
          />
        </div>
      </label>

      {/* Type Selector */}
      <label style={{ marginBottom: 8, display: 'block' }}>
        Type:
        <div style={{ padding: '0 12px' }}> {/* Equal left and right padding */}
          <select
            value={outputType}
            onChange={(e) => setOutputType(e.target.value)}
            style={{
              width: '100%',
              padding: 8, // Increased padding
              marginTop: 4, // Adjusted spacing
              borderRadius: 6, // Softer corners
              border: '1px solid #CBD5E1', // Lighter border (updated from #a7f3d0)
              outline: 'none',
              boxSizing: 'border-box', // Ensures padding doesn't exceed width
              fontSize: 14,
              backgroundColor: '#F5F7FF', // Updated to match background
              transition: 'border-color 0.2s', // Smooth focus effect
              '&:focus': {
                borderColor: '#4B5EFC', // Highlight on focus
              },
            }}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </div>
      </label>

      {/* Connectivity Handle */}
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-input`}
        style={{
          background: '#4B5EFC', // Updated handle color
          width: 10,
          height: 10,
          borderRadius: '50%', // Circular handle
          top: '50%',
          transform: 'translateY(-50%)',
        }}
      />
    </div>
  );
};