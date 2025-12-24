import React from 'react';
import { EFWTable, type EFWFormFieldProps } from '@envisiongroup/porygon';

interface IGatitoTarea {
  id: string;
  titulo: string;
  descripcion: string;
  fechaPlazo: string;
  estado: 'Pendiente' | 'En curso' | 'Completado';
  responsable: string;
}

interface GatitosTableProps {
  tareas: IGatitoTarea[];
}

export const GatitosTable: React.FC<GatitosTableProps> = ({ tareas }) => {
  const fields: EFWFormFieldProps[] = [
    { id: 'titulo', typeAsString: 'Text', internalName: 'titulo',title: 'Tarea',required: true },
    { id: 'descripcion', typeAsString: 'Note', internalName: 'descripcion',title: 'Descripción'},
    { id: 'fechaPlazo', typeAsString: 'Date', internalName: 'fechaPlazo',title: 'Fecha Límite'},
    { id: 'estado', typeAsString: 'Choice', internalName: 'estado',title: 'Estado',
      options: [
        { key: 'Pendiente', text: 'Pendiente' },
        { key: 'En curso', text: 'En curso' },
        { key: 'Completado', text: 'Completado' }
      ]},
    { id: 'responsable', typeAsString: 'Text', internalName: 'responsable', title: 'Responsable'},
  ];

  const itemsParaTabla = tareas.map((tarea) => ({
    id: tarea.id,
    titulo: tarea.titulo,
    descripcion: tarea.descripcion,
    fechaPlazo: tarea.fechaPlazo,
    estado: [{ key: tarea.estado, text: tarea.estado }], 
    responsable: tarea.responsable,
  }));

  return (
    <div className="gatitos-container" style={{ maxWidth: '100%' }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 className="gatitos-title">📋 Lista de Tareas</h2>
        <p className="gatitos-subtitle">
          {tareas.length === 0 ? 'No hay tareas' : `Tareas: ${tareas.length}`}
        </p>
      </div>

      {tareas.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: '48px' }}>🐱</div>
          <h3>No hay tareas registradas</h3>
        </div>
      ) : (
        <EFWTable 
          fields={fields}
          items={itemsParaTabla}
          height={500}
          autoSizeColumns={true}
        />
      )}
    </div>
  );
};