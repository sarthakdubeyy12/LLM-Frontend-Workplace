from typing import List, Optional, Dict, Any
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

# ---------- Pydantic models ----------
class Node(BaseModel):
    id: str = Field(..., description="Unique node id")
    type: Optional[str] = Field(None, description="Node type (optional)")
    label: Optional[str] = Field(None, description="Human-friendly label (optional)")
    data: Dict[str, Any] = Field(default_factory=dict, description="Arbitrary metadata")

class Edge(BaseModel):
    source: str = Field(..., description="Source node id")
    target: str = Field(..., description="Target node id")

class Pipeline(BaseModel):
    nodes: List[Node] = Field(default_factory=list)
    edges: List[Edge] = Field(default_factory=list)

class StatsResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool

# ---------- App ----------
app = FastAPI(title="Pipeline Parser", version="1.0.0")

# Allow your frontend to call this API (adjust origins if you want)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok"}

# ---------- Helpers ----------
def _validate_pipeline(p: Pipeline):
    # Unique node ids
    ids = [n.id for n in p.nodes]
    if len(ids) != len(set(ids)):
        raise HTTPException(status_code=400, detail="Duplicate node ids found.")
    # Edges must reference existing nodes
    node_set = set(ids)
    invalid = [
        (e.source, e.target) for e in p.edges
        if e.source not in node_set or e.target not in node_set
    ]
    if invalid:
        raise HTTPException(
            status_code=400,
            detail=f"Edges reference unknown node ids: {invalid}"
        )

def _is_dag_kahn(p: Pipeline) -> bool:
    """
    Kahn's algorithm for cycle detection.
    Works even if there are parallel edges; self-loop => not a DAG.
    """
    node_ids = [n.id for n in p.nodes]
    adj: Dict[str, List[str]] = {i: [] for i in node_ids}
    indeg: Dict[str, int] = {i: 0 for i in node_ids}

    for e in p.edges:
        if e.source == e.target:
            return False  # self-loop makes it cyclic
        adj[e.source].append(e.target)
        indeg[e.target] += 1

    # queue of nodes with indegree 0
    zero = [nid for nid in node_ids if indeg[nid] == 0]
    visited = 0

    while zero:
        u = zero.pop()
        visited += 1
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                zero.append(v)

    return visited == len(node_ids)

# ---------- Endpoint ----------
@app.post("/pipelines/parse", response_model=StatsResponse)
def parse_pipeline(pipeline: Pipeline):
    """
    Accepts:
    {
      "nodes": [{"id":"A","type":"agent","data":{...}}, ...],
      "edges": [{"source":"A","target":"B"}, ...]
    }
    Returns: { "num_nodes": int, "num_edges": int, "is_dag": bool }
    """
    _validate_pipeline(pipeline)

    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)
    is_dag = _is_dag_kahn(pipeline)

    return StatsResponse(num_nodes=num_nodes, num_edges=num_edges, is_dag=is_dag)