import React, { useState } from 'react';
import { GatitosForm } from './components/ProyGatitosForm';
import { GatitosTable } from './components/ProyGatitosTable';
import './App.css';
import { AddCircle24Regular, List24Regular } from '@fluentui/react-icons';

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
      titulo: 'Comprar Arena', 
      descripcion: 'Pedir e ir a buscar la arena donde Don Juan', 
      fechaPlazo: '2025-12-31', 
      estado: 'Pendiente', 
      responsable: 'Joyce' 
    },
    { 
      id: '2', 
      titulo: 'Cortar uñas', 
      descripcion: 'De Misifus, Felix, Cucho y Pelusa', 
      fechaPlazo: '2026-01-02', 
      estado: 'Pendiente', 
      responsable: 'Lucas' 
    },
    { 
      id: '3', 
      titulo: 'Comprar juguetes', 
      descripcion: 'En la feria navideña nos harán una oferta', 
      fechaPlazo: '2025-12-24', 
      estado: 'Completado', 
      responsable: 'Will' 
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
    <div className="app-main-container">
    <nav className="app-nav">
      <div className="nav-content">
        <button onClick={() => setVista('formulario')} className={`nav-button ${vista === 'formulario' ? 'active' : ''}`}>
        <AddCircle24Regular /> Nuevo Registro
      </button>
      <button onClick={() => setVista('tabla')} className={`nav-button ${vista === 'tabla' ? 'active' : ''}`}>
        <List24Regular /> Ver Tareas ({tareas.length})
      </button>
      </div>
    </nav>

    <div className="app-body-content">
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