import React, { useState } from 'react';
import { Handle, Position } from 'reactflow';

export const LLMNode = ({ id, data }) => {
  const [systemPrompt, setSystemPrompt] = useState(data?.system || '');
  const [userPrompt, setUserPrompt] = useState(data?.prompt || '');

  return (
    <div
      style={{
        width: 260, // Consistent width
        padding: 12, // Consistent outer padding
        border: '2px solid #4B5EFC', // Professional blue (updated from #3b82f6)
        borderRadius: 12, // Softer corners
        backgroundColor: '#F5F7FF', // Clean background (updated from #dbeafe)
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
        LLM Node
      </div>

      {/* System Prompt Input */}
      <div style={{ padding: '0 12px', marginBottom: 8 }}> {/* Equal padding and spacing */}
        <input
          type="text"
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
          placeholder="System prompt..."
          style={{
            padding: 8, // Increased padding
            borderRadius: 6, // Softer corners
            border: '1px solid #CBD5E1', // Lighter border (updated from #93c5fd)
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

      {/* User Prompt Input */}
      <div style={{ padding: '0 12px', marginBottom: 8 }}> {/* Equal padding and spacing */}
        <input
          type="text"
          value={userPrompt}
          onChange={(e) => setUserPrompt(e.target.value)}
          placeholder="User prompt..."
          style={{
            padding: 8, // Increased padding
            borderRadius: 6, // Softer corners
            border: '1px solid #CBD5E1', // Lighter border (updated from #93c5fd)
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
        id={`${id}-system`}
        style={{
          background: '#4B5EFC', // Updated handle color
          width: 10,
          height: 10,
          borderRadius: '50%', // Circular handles
          top: '33%', // Adjusted for two inputs
          transform: 'translateY(-50%)',
        }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-prompt`}
        style={{
          background: '#4B5EFC', // Updated handle color
          width: 10,
          height: 10,
          borderRadius: '50%', // Circular handles
          top: '66%', // Adjusted for two inputs
          transform: 'translateY(-50%)',
        }}
      />
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-response`}
        style={{
          background: '#4B5EFC', // Updated handle color
          width: 10,
          height: 10,
          borderRadius: '50%', // Circular handles
          top: '50%', // Centered for output
          transform: 'translateY(-50%)',
        }}
      />
    </div>
  );
};