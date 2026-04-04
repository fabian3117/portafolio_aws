'use client';

import { useState, useCallback } from 'react';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge } from '@xyflow/react';
import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';
import '@xyflow/react/dist/style.css';

const offset_x = 85;

const initialNodes = [
  {
    id: 'n1',
    position: { x: 0, y: 0 },
    data: {
      label: 'IAM',
      description: 'Identity and Access Management: Controla quién puede acceder a tus recursos.'
    },
    style: { width: 65, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }
  },
  {
    id: 'n2',
    position: { x: offset_x * 1, y: 0 },
    data: {
      label: 'EC2',
      description: 'Elastic Compute Cloud: Servidores virtuales en la nube.'
    },
    style: { width: 65, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }
  },
  {
    id: 'n4',
    position: { x: offset_x * 3, y: 0 },
    data: {
      label: 'MSK',
      description: 'Managed Streaming for Apache Kafka.'
    },
    style: { width: 65, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }
  },
  {
    id: 'n3',
    position: { x: offset_x * 2, y: 0 },
    data: {
      label: 'Float manager',
      description: 'Gestión de flujos dinámicos.'
    },
    style: { width: 65, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }
  }
];

const initialEdges = [
  { id: 'n1-n2', source: 'n1', target: 'n2' },
  { id: 'n2-n3', source: 'n3', target: 'n2' }
];

export default function App_flow() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
  const [selectedNode, setSelectedNode] = useState(null);

  const onNodesChange = useCallback((changes) => setNodes((nds) => applyNodeChanges(changes, nds)), []);

  const onEdgesChange = useCallback((changes) => setEdges((eds) => applyEdgeChanges(changes, eds)), []);

  const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), []);

  const onNodeClick = (event, node) => {
    setSelectedNode(node);
  };

  const handleClose = () => setSelectedNode(null);

  return (
    <div style={{ width: '100vh', height: '100vh', border: '0px solid #eee' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        fitView
      />

      <Dialog open={Boolean(selectedNode)} onClose={handleClose}>
        <DialogTitle>Detalles de: {selectedNode?.data.label}</DialogTitle>
        <DialogContent>
          <DialogContentText>{selectedNode?.data.description}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cerrar</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
