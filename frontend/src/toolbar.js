// toolbar.js
import React from "react";
import { DraggableNode } from "./draggableNode";
import { SubmitButton } from "./submit";

export const PipelineToolbar = () => {
  return (
    <div style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>
      <div style={{ marginTop: "10px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
        <DraggableNode type="customInput" label="Input" />
        <DraggableNode type="llm" label="LLM" />
        <DraggableNode type="customOutput" label="Output" />
        <DraggableNode type="text" label="Text" />
        <DraggableNode type="notification" label="Notification" />
        <DraggableNode type="data" label="Data" />
        <DraggableNode type="agent" label="Agent" />
        <DraggableNode type="process" label="Process" />
        <DraggableNode type="timer" label="Timer" />
        <DraggableNode type="output" label="Output" />
        <DraggableNode type="decision" label="Decision" />
        <DraggableNode type="condition" label="Condition" />
      </div>
      <div style={{ marginTop: "20px" }}>
        <SubmitButton />
      </div>
    </div>
  );
};