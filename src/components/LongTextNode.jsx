'use client';

import React, { useMemo } from 'react';
import ReactFlow, { Background, Controls, Handle, Position, NodeResizer } from 'reactflow';

// Importante: Importar los estilos base de ReactFlow
import 'reactflow/dist/style.css';

/**
 * 1. DEFINICIÓN DEL NODO PERSONALIZADO
 * Este componente maneja cómo se ve el "cuadrado" y el texto largo.
 */
const LongTextNode = ({ data, selected }) => {
  return (
    <div
      style={{
        padding: '15px',
        borderRadius: '8px',
        background: '#fff',
        border: '1px solid #1a192b',
        boxShadow: selected ? '0 0 0 2px #3f51b5' : '0 4px 6px rgba(0,0,0,0.1)',
        fontSize: '14px',
        color: '#333',
        // Configuración clave para el texto largo:
        width: 'auto',
        minWidth: '150px',
        maxWidth: '250px', // Limita el ancho para que el texto baje
        textAlign: 'left'
      }}
    >
      {/* NodeResizer permite que el usuario estire el cuadro manualmente */}
      <NodeResizer minWidth={100} minHeight={50} isVisible={selected} />

      <Handle type="target" position={Position.Top} style={{ background: '#555' }} />

      <div
        style={{
          whiteSpace: 'pre-wrap' /* Respeta saltos de línea */,
          wordBreak: 'break-word' /* Rompe palabras largas */,
          overflowWrap: 'break-word' /* Asegura que nada se salga */
        }}
      >
        {data.label}
      </div>

      <Handle type="source" position={Position.Bottom} style={{ background: '#555' }} />
    </div>
  );
};

/**
 * 2. COMPONENTE PRINCIPAL
 */
export default function Flow() {
  // Definimos los tipos de nodos (usamos useMemo por performance)
  const nodeTypes = useMemo(
    () => ({
      textNode: LongTextNode
    }),
    []
  );

  // Datos de ejemplo con un texto muy largo
  const initialNodes = [
    {
      id: '1',
      type: 'textNode',
      data: {
        label:
          'Este es un ejemplo de texto sumamente largo dentro de un nodo de ReactFlow. ' +
          'Gracias a la propiedad white-space: pre-wrap y un maxWidth definido, ' +
          'el texto no se sale horizontalmente y el componente crece verticalmente ' +
          'de forma automática según el contenido.'
      },
      position: { x: 250, y: 100 }
    },
    {
      id: '2',
      type: 'textNode',
      data: { label: 'Nodo de respuesta corto.' },
      position: { x: 250, y: 350 }
    }
  ];

  const initialEdges = [{ id: 'e1-2', source: '1', target: '2', animated: true }];

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#f8f9fa' }}>
      <ReactFlow nodes={initialNodes} edges={initialEdges} nodeTypes={nodeTypes} fitView>
        <Background color="#aaa" gap={20} />
        <Controls />
      </ReactFlow>
    </div>
  );
}
