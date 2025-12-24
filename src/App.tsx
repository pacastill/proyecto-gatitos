import React, { useState } from 'react';
import { GatitosForm } from './components/ProyGatitosForm';
import { GatitosTable } from './components/ProyGatitosTable';
import './App.css';

interface IGatitoTarea {
  id: string;
  titulo: string;
  descripcion: string;
  fechaPlazo: string;
  estado: 'Pendiente' | 'En curso' | 'Completado';
  responsable: string;
}

const App: React.FC = () => {
  const [vista, setVista] = useState<'formulario' | 'tabla'>('formulario');
  const [tareas, setTareas] = useState<IGatitoTarea[]>([
    { 
      id: '1', 
      titulo: 'Comprar Atún', 
      descripcion: 'Ir al súper por latas de atún premium', 
      fechaPlazo: '2025-12-24', 
      estado: 'Pendiente', 
      responsable: 'Michi 1' 
    },
    { 
      id: '2', 
      titulo: 'Siesta de 4 horas', 
      descripcion: 'Dormir en el rayito de sol del living', 
      fechaPlazo: '2025-12-23', 
      estado: 'En curso', 
      responsable: 'Michi 2' 
    },
    { 
      id: '3', 
      titulo: 'Jugar con ovillo', 
      descripcion: 'Practicar habilidades de caza con ovillo de lana', 
      fechaPlazo: '2025-12-25', 
      estado: 'Completado', 
      responsable: 'Michi 3' 
    }
  ]);

  const agregarTarea = (nuevaTarea: Omit<IGatitoTarea, 'id'>) => {
    const tareaConId: IGatitoTarea = {
      ...nuevaTarea,
      id: (tareas.length + 1).toString()
    };
    setTareas([...tareas, tareaConId]);
    setVista('tabla');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f3f2f1' }}>
      <nav style={{
        backgroundColor: '#0078d4',
        padding: '15px 20px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '20px'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '10px' }}>
          <button 
            onClick={() => setVista('formulario')}
            style={{
              padding: '10px 20px',
              backgroundColor: vista === 'formulario' ? '#005a9e' : '#0078d4',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: vista === 'formulario' ? 'bold' : 'normal',
              transition: 'all 0.2s'
            }}
          >
            🐱 Nuevo Registro
          </button>
          <button 
            onClick={() => setVista('tabla')}
            style={{
              padding: '10px 20px',
              backgroundColor: vista === 'tabla' ? '#005a9e' : '#0078d4',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: vista === 'tabla' ? 'bold' : 'normal',
              transition: 'all 0.2s'
            }}
          >
            📋 Ver Tareas ({tareas.length})
          </button>
        </div>
      </nav>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        {vista === 'formulario' ? (
          <GatitosForm onTareaCreada={agregarTarea} />
        ) : (
          <GatitosTable tareas={tareas} />
        )}
      </div>
    </div>
  );
};

export default App;