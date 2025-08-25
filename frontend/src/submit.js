import React, { useState } from "react";
import axios from "axios";
import { useStore } from "./store";

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const [infoBox, setInfoBox] = useState({ visible: false, message: "", type: "" });

  const handleSubmit = async () => {
    try {
      const backendNodes = nodes.map((n) => ({
        id: n.id,
        type: n.type || "agent",
        label: n.data?.label || "",
        data: n.data || {},
      }));

      const backendEdges = edges.map((e) => ({
        source: e.source,
        target: e.target,
      }));

      const payload = { nodes: backendNodes, edges: backendEdges };

      const res = await axios.post("http://localhost:8000/pipelines/parse", payload);
      const { num_nodes, num_edges, is_dag } = res.data;

      setInfoBox({
        visible: true,
        message: `Nodes: ${num_nodes} | Edges: ${num_edges} | Is DAG: ${is_dag ? "✅ Yes" : "❌ No"}`,
        type: "success",
      });

      setTimeout(() => setInfoBox({ visible: false, message: "", type: "" }), 4000);
    } catch (error) {
      console.error("Error submitting pipeline:", error);
      setInfoBox({
        visible: true,
        message: "Failed to submit pipeline. Check console for details.",
        type: "error",
      });
      setTimeout(() => setInfoBox({ visible: false, message: "", type: "" }), 4000);
    }
  };

  return (
    <>
      {/* Submit Button */}
      <div
        style={{
          position: "fixed",
          bottom: "830px",
          right: "30px",
          zIndex: 1000,
        }}
      >
        <button
          type="button"
          onClick={handleSubmit}
          style={{
            padding: "14px 28px",
            background: "linear-gradient(135deg, #34D399, #60A5FA)",
            color: "#1F2937",
            fontWeight: 600,
            fontSize: "16px",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
            boxShadow: "0 6px 14px rgba(0,0,0,0.1)",
            transition: "all 0.2s ease-in-out",
            userSelect: "none",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 6px 14px rgba(0,0,0,0.1)";
          }}
          onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.95)")}
          onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        >
          Submit Pipeline
        </button>
      </div>

      {/* Mild Info Box */}
      {infoBox.visible && (
        <div
          style={{
            position: "fixed",
            bottom: "100px",
            right: "30px",
            padding: "16px 24px",
            backgroundColor: infoBox.type === "success" ? "#D1FAE5" : "#FEE2E2",
            color: infoBox.type === "success" ? "#065F46" : "#B91C1C",
            border: "1px solid",
            borderColor: infoBox.type === "success" ? "#10B981" : "#F87171",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            fontSize: "14px",
            fontWeight: 500,
            minWidth: "280px",
            zIndex: 1100,
          }}
        >
          {infoBox.message}
        </div>
      )}
    </>
  );
};