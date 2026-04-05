'use client';

import { useState, useCallback, useMemo } from 'react';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge, Handle, Position, Background, Controls } from '@xyflow/react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Box } from '@mui/material';
import '@xyflow/react/dist/style.css';

// 1. Nodo Personalizado (Sin cambios en tu lógica, solo estilos limpios)
const LongTextNode = ({ data }) => {
  return (
    <div
      style={{
        padding: '12px',
        borderRadius: '8px',
        background: '#fff',
        border: '1.5px solid #1a192b',
        boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
        width: '280px',
        fontSize: '13px',
        lineHeight: '1.4'
      }}
    >
      <Handle type="target" position={Position.Top} style={{ background: '#555' }} />
      <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', color: '#333' }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 0.5 }}>
          {data.title || 'Descripción'}
        </Typography>
        <Box sx={{ height: '1px', bgcolor: '#eee', mb: 1 }} />
        {data.label}
      </div>
      <Handle type="source" position={Position.Bottom} style={{ background: '#555' }} />
    </div>
  );
};

const offset_x = 120; // Aumentado un poco para mejor espaciado en pantalla grande
const offset_y = 100;

const initialNodes = [
  {
    id: 'n1',
    position: { x: 0, y: 0 },
    data: { label: 'IAM', description: 'Identity and Access Management...' },
    style: { width: 80, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '5px' }
  },
  {
    id: 'n2',
    position: { x: offset_x * 1, y: 0 },
    data: { label: 'EC2', description: 'Servidores virtuales...' },
    style: { width: 80, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '5px' }
  },
  {
    id: 'n4',
    position: { x: offset_x * 3, y: 0 },
    data: { label: 'MSK', description: 'Managed Streaming for Apache Kafka.' },
    style: { width: 80, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '5px' }
  },
  {
    id: 'n3',
    position: { x: offset_x * 2, y: 0 },
    data: { label: 'Float manager', description: 'Gestión de flujos dinámicos.' },
    style: { width: 100, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '5px' }
  },
  {
    id: 'description',
    type: 'textNode',
    position: { x: offset_x * 4, y: -50 }, // Ajustado un poco en Y para centrar visualmente
    data: {
      title: 'Resumen de Configuración',
      label:
        'Gestione permisos y roles en IAM para permitir la conexion con mi cluster MSK, Utilize una EC2 como proxy por problemas en las politicas de seguridad. Ademas de configurar un MSK Kafka para las pruebas iniciales conectandome al mismo atraves de CLI para pruebas',
      description: 'Detalles técnicos del flujo de Kafka.'
    }
  },
  {
    id: 'java_spring',
    position: { x: 0, y: offset_y },
    data: {
      label: 'Java Springboot',
      description: 'Desarrollo de Microservicios distribuidos con Java.'
    },
    style: { width: 120, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '5px' }
  }
];

const initialEdges = [
  { id: 'n1-n2', source: 'n1', target: 'n2', animated: true },
  { id: 'n2-n3', source: 'n2', target: 'n3' },
  { id: 'n3-n4', source: 'n3', target: 'n4' }
];

export default function App_flow() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
  const [open, setOpen] = useState(true); // Control del Popup principal

  const nodeTypes = useMemo(() => ({ textNode: LongTextNode }), []);

  const onNodesChange = useCallback((changes) => setNodes((nds) => applyNodeChanges(changes, nds)), []);
  const onEdgesChange = useCallback((changes) => setEdges((eds) => applyEdgeChanges(changes, eds)), []);
  const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), []);

  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      fullWidth={true}
      maxWidth="lg"
      PaperProps={{
        sx: { height: '90vh', borderRadius: '12px' }
      }}
    >
      <DialogTitle sx={{ m: 0, p: 2, fontWeight: 'bold' }}>Visualización del Flujo Técnico</DialogTitle>

      <DialogContent dividers sx={{ p: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {/* Contenedor del Flow: Importante que tenga flex: 1 */}
        <Box sx={{ flex: 1, width: '100%', position: 'relative' }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            fitView
            fitViewOptions={{ padding: 0.2 }} // Esto centra el contenido con aire alrededor
          >
            <Background color="#f1f1f1" gap={20} />
            <Controls />
          </ReactFlow>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={() => setOpen(false)} variant="contained" color="primary">
          Cerrar Vista
        </Button>
      </DialogActions>
    </Dialog>
  );
}
