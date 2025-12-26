import React, { useState, useRef } from 'react';
import { 
    EFWForm, 
    type EFWFormFieldProps 
} from '@envisiongroup/porygon';
import './Styles.css';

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
  const formRef = useRef<any>(null);
  const fields: EFWFormFieldProps[] = [
    { id: 'titulo', typeAsString: 'Text', internalName: 'titulo',title: 'Nombre de Tarea',placeholder: 'Ej: Comprar latas de comida humeda',required: true},
    { id: 'descripcion', typeAsString: 'Note', internalName: 'descripcion',title: 'Descripción de la tarea',placeholder: 'Ej: Ir al súper por latas de comida húmeda PurinaCat...'},
    { id: 'fechaPlazo', typeAsString: 'Date', internalName: 'fechaPlazo',title: 'Fecha límite',placeholder: 'DD/MM/YYYY'},
    { id: 'estado', typeAsString: 'Choice', internalName: 'estado',title: 'Estado',
      options: [
        { key: 'Pendiente', text: 'Pendiente' },
        { key: 'En curso', text: 'En curso' },
        { key: 'Completado', text: 'Completado' }
      ], required: true},
    { id: 'responsable', typeAsString: 'Text', internalName: 'responsable',title: 'Responsable',placeholder: 'Ej: Paula Castillo'}
  ];

  const handleGuardar = () => {
    if (formRef.current && formRef.current.validateForm) {
      const isValid = formRef.current.validateForm();
      if (!isValid) {
        alert('Por favor completa todos los campos requeridos');
        return;
      }
    }
  
    let estadoValue: string = '';
    
    if (formValues.estado) {
        estadoValue = formValues.estado[0].key || formValues.estado[0].text;
    }

    // Validación manual adicional por si las moscas
    if (!formValues.titulo || formValues.titulo.trim() === '') {
      alert('Por favor completa el campo "Nombre de Tarea"');
      return;
    }

    if (!estadoValue || estadoValue.trim() === '') {
      alert('Por favor selecciona un "Estado"');
      return;
    }

    let fechaFormateada = '';
    if (formValues.fechaPlazo) {
      //Array
      if (Array.isArray(formValues.fechaPlazo) && formValues.fechaPlazo.length > 0) {
        const fecha = formValues.fechaPlazo[0];
        if (fecha instanceof Date) {
          fechaFormateada = fecha.toISOString().split('T')[0];
        }
      }
      //Date
      else if (formValues.fechaPlazo instanceof Date) {
        fechaFormateada = formValues.fechaPlazo.toISOString().split('T')[0];
      }
      //String
      else if (typeof formValues.fechaPlazo === 'string') {
        fechaFormateada = formValues.fechaPlazo;
      }
    }
    const nuevaTarea: IGatitoTarea = {
      titulo: formValues.titulo.trim(),
      descripcion: formValues.descripcion ? formValues.descripcion.trim() : '',
      fechaPlazo: fechaFormateada,
      estado: estadoValue as 'Pendiente' | 'En curso' | 'Completado',
      responsable: formValues.responsable ? formValues.responsable.trim() : ''
    };
        
    onTareaCreada(nuevaTarea);
    
    if (formRef.current && formRef.current.resetValues) {
      formRef.current.resetValues();
    }
    setFormValues({});
  };

  return (
    <div className="gatitos-container">
      <h2 className="gatitos-title"> Registrar Nueva Tarea</h2>
      <p className="gatitos-subtitle">Completa los campos para la agenda de gatitos</p>
      
      <EFWForm 
        formRef={formRef}
        fields={fields}
        gridTemplateColumns={{
          autoFit: {
            minColumnWidth: '280px',
            maxColumns: 2
          }
        }}
        onValuesChange={(values) => {
          console.log(" Valores del formulario cambiaron:", values);
          setFormValues(values);
        }}
      />

      <div className="button-group">
        <button className="btn-primary" onClick={handleGuardar}>
           Guardar Tarea
        </button>
      </div>
    </div>
  );
};