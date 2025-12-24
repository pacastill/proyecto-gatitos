import React, {useState} from 'react';
import { 
    EFWForm, 
    type EFWFormFieldProps 
} from '@envisiongroup/porygon';
import './Styles.css';

// Definimos la interfaz para que TypeScript sepa qué datos manejamos
interface IGatitoTarea {
  titulo: string;
  descripcion: string;
  fechaPlazo: string;
  estado: 'Pendiente' | 'En curso' | 'Completado';
  responsable: string;
}

interface GatitosFormProps {
  onTareaCreada: (tarea: IGatitoTarea) => void;
}

export const GatitosForm: React.FC<GatitosFormProps> = ({ onTareaCreada }) => {
  const [formValues, setFormValues] = useState<any>({});
  const fields: EFWFormFieldProps[] =[
    { id: 'titulo', typeAsString: 'Text', internalName: 'Nombre de Tarea', required: true },
    { id: 'descripcion', typeAsString: 'Note', internalName: 'Descripción de la tarea' },
    { id: 'fechaPlazo', typeAsString: 'Date', internalName: 'Fecha límite'},
    { id: 'estado', typeAsString: 'Choice', internalName: 'Estado', options: [{ key: 'Pendiente', text: 'Pendiente' },{ key: 'En curso', text: 'En curso' },{ key: 'Completado', text: 'Completado' }], required: true },
    { id: 'responsable', typeAsString: 'Text', internalName: 'Responsable'}, //ESto debería ser como conectado con las personas que estarán enla BD
  ]
  const handleGuardar = () => {
    console.log("Guardando datos:", formValues);
    
    // Validar que los campos requeridos estén completos
    if (!formValues.titulo || !formValues.estado) {
      alert('Por favor completa los campos requeridos (Nombre de Tarea y Estado)');
      return;
    }

    //Formato correcto por si las moscas
    const nuevaTarea: IGatitoTarea = {
      titulo: formValues.titulo || '',
      descripcion: formValues.descripcion || '',
      fechaPlazo: formValues.fechaPlazo || '',
      estado: formValues.estado || 'Pendiente',
      responsable: formValues.responsable || ''
    };
    
    onTareaCreada(nuevaTarea);
    setFormValues({});
  };
  return (
    <div className="gatitos-container">
      <h2 className="gatitos-title">🐱 Registrar Nueva Tarea</h2>
      <p className="gatitos-subtitle">Completa los campos para la agenda de gatitos</p>
      
      <EFWForm 
        fields={fields} 
        onValuesChange={(values) => setFormValues(values)} 
      />

      <div className="button-group">
        <button className="btn-secondary" onClick={() => setFormValues({})}>
          Limpiar
        </button>
        <button className="btn-primary" onClick={handleGuardar}>
          Guardar Tarea
        </button>
      </div>
    </div>
  );
};