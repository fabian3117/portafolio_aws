'use client';

import { useState, useCallback, useMemo } from 'react';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge, Handle, Position, Background, Controls } from '@xyflow/react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Box } from '@mui/material';

import '@xyflow/react/dist/style.css';

const LongTextNode = ({ data }) => {
  return (
    <div
      style={{
        padding: '24px',
        borderRadius: '2px',
        background: '#fff',
        border: '1.5px solid #000',
        width: '340px',
        color: '#000',
        boxShadow: '6px 6px 0px #000'
      }}
    >
      <Handle type="target" position={Position.Left} style={{ background: '#000', width: '8px', height: '8px' }} />

      <div
        style={{
          fontSize: '10px',
          fontWeight: '800',
          marginBottom: '10px',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          color: '#666'
        }}
      >
        {data.title}
      </div>

      <div style={{ fontSize: '13px', lineHeight: '1.6', marginBottom: '16px' }}>{data.label}</div>

      <div style={{ borderTop: '1px solid #000', paddingTop: '12px' }}>
        <div style={{ fontSize: '9px', fontWeight: 'bold', marginBottom: '6px' }}>CONCLUSIÓN TÉCNICA:</div>
        <div style={{ fontSize: '11px', fontStyle: 'italic', color: '#333', lineHeight: '1.4' }}>{data.desenlace}</div>
      </div>
    </div>
  );
};

const offset_x = 160;
const offset_y = 220; // Aumentado ligeramente para dar aire entre filas

const initialNodes = [
  // Fila 1: Cloud (Alineada en Y: -95 para centrar la caja de 240px con el nodo de 50px)
  { id: 'n1', position: { x: 0, y: 0 }, data: { label: 'IAM' }, className: 'tech-node' },
  { id: 'n2', position: { x: offset_x, y: 0 }, data: { label: 'EC2' }, className: 'tech-node' },
  { id: 'n3', position: { x: offset_x * 2, y: 0 }, data: { label: 'Float manager' }, className: 'tech-node' },
  { id: 'n4', position: { x: offset_x * 3, y: 0 }, data: { label: 'MSK Kafka' }, className: 'tech-node' },
  {
    id: 'description',
    type: 'textNode',
    position: { x: offset_x * 5.5, y: -95 }, // Alineado al centro
    data: {
      title: 'Infraestructura Cloud',
      label: 'Configuración de permisos IAM y MSK Kafka. Implementación de EC2 como proxy para bypass de políticas de seguridad.',
      desenlace: 'Visión global de CI/CD y monitoreo verboso en ambientes de nube.'
    }
  },

  // Fila 2: Protocolos (Alineada en Y: offset_y - 95)
  { id: 'grpc', position: { x: 0, y: offset_y }, data: { label: 'gRPC' }, className: 'tech-node' },
  { id: 'soap', position: { x: offset_x, y: offset_y }, data: { label: 'SOAP' }, className: 'tech-node' },
  { id: 'api_rest', position: { x: offset_x * 2, y: offset_y }, data: { label: 'API REST' }, className: 'tech-node' },
  { id: 'kafka', position: { x: offset_x * 3, y: offset_y }, data: { label: 'Kafka' }, className: 'tech-node' },
  { id: 'redis', position: { x: offset_x * 4, y: offset_y }, data: { label: 'Redis' }, className: 'tech-node' },
  {
    id: 'description_protocols',
    type: 'textNode',
    position: { x: offset_x * 5.5, y: offset_y - 95 }, // Alineado al centro
    data: {
      title: 'Protocolos de Comunicación',
      label: 'Abordaje de sistemas distribuidos multi-lenguaje. Integración crítica con entes gubernamentales vía SOAP/JAX.',
      desenlace: 'Dominio de precompilación Java y gestión de errores en sistemas legacy.'
    }
  },

  // Fila 3: Backend (Alineada en Y: offset_y*2 - 95)
  { id: 'java_spring', position: { x: 0, y: offset_y * 2 }, data: { label: 'Java Spring' }, className: 'tech-node' },
  { id: 'python', position: { x: offset_x, y: offset_y * 2 }, data: { label: 'Python' }, className: 'tech-node' },
  {
    id: 'description_back',
    type: 'textNode',
    position: { x: offset_x * 5.5, y: offset_y * 2 - 95 }, // Alineado al centro
    data: {
      title: 'Desarrollo Backend',
      label: 'Optimización de JVM para Kubernetes. Definición de requerimientos técnicos y funcionales para microservicios.',
      desenlace: 'Implementación de patrones de idempotencia y optimización de recursos.'
    }
  }
];

const initialEdges = [
  { id: 'e1-2', source: 'n1', target: 'n2', animated: true },
  { id: 'e2-3', source: 'n2', target: 'n3' },
  { id: 'e3-4', source: 'n3', target: 'n4' },
  { id: 'e4-desc', source: 'n4', target: 'description' },
  { id: 'e-p1', source: 'grpc', target: 'description_protocols' },
  { id: 'e-p2', source: 'soap', target: 'description_protocols' },
  { id: 'e-p3', source: 'api_rest', target: 'description_protocols' },
  { id: 'e-p4', source: 'kafka', target: 'description_protocols' }, // Nueva conexión
  { id: 'e-p5', source: 'redis', target: 'description_protocols' }, // Nueva conexión
  { id: 'e-b1', source: 'java_spring', target: 'description_back' },
  { id: 'e-b2', source: 'python', target: 'description_back' }
];

export default function App_flow() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
  const [open, setOpen] = useState(true);

  const nodeTypes = useMemo(() => ({ textNode: LongTextNode }), []);

  const onNodesChange = useCallback((changes) => setNodes((nds) => applyNodeChanges(changes, nds)), []);
  const onEdgesChange = useCallback((changes) => setEdges((eds) => applyEdgeChanges(changes, eds)), []);

  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      fullWidth
      maxWidth="xl"
      PaperProps={{
        sx: { height: '90vh', borderRadius: '0px', border: '2px solid #000', boxShadow: 'none' }
      }}
    >
      <DialogTitle sx={{ fontFamily: 'monospace', fontWeight: 'bold', borderBottom: '2px solid #000', bgcolor: '#fff' }}>
        RoadMap Federico
      </DialogTitle>

      <DialogContent sx={{ p: 0, bgcolor: '#fafafa' }}>
        <Box sx={{ width: '100%', height: '100%' }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            fitView
            fitViewOptions={{ padding: 0.1 }}
            sx={{
              '& .tech-node': {
                background: '#fff',
                border: '1.5px solid #000',
                borderRadius: '0px',
                fontSize: '11px',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 120,
                height: 50,
                boxShadow: '4px 4px 0px #000'
              },
              '& .react-flow__edge-path': {
                stroke: '#000',
                strokeWidth: 2
              }
            }}
          >
            <Background variant="lines" gap={50} color="#e5e5e5" />
            <Controls />
          </ReactFlow>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2, borderTop: '2px solid #000', bgcolor: '#fff' }}>
        <Button
          onClick={() => setOpen(false)}
          sx={{
            color: '#000',
            fontWeight: 'bold',
            border: '2px solid #000',
            borderRadius: '0',
            px: 4,
            '&:hover': { bgcolor: '#000', color: '#fff' }
          }}
        >
          SALIR
        </Button>
      </DialogActions>
    </Dialog>
  );
}
