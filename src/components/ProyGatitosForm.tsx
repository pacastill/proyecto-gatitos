import React, { useState, useRef } from 'react';
import { 
    EFWForm, 
    type EFWFormFieldProps,
    type EFWFormMessageBar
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
  const [messages, setMessages] = useState<EFWFormMessageBar[]>([]);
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
    setMessages([]);

    if (formRef.current && formRef.current.validateForm) {
      const isValid = formRef.current.validateForm();
      if (!isValid) {
        setMessages([{
          id: 'error-validation',
          title: 'Error de validación',
          intent: 'error',
          message: 'Por favor completa todos los campos requeridos (Nombre de Tarea y Estado)',
          dismissable: true
        }]);
        return;
      }
    }
  
    let estadoValue: string = '';
    
    if (formValues.estado) {
        estadoValue = formValues.estado[0].key || formValues.estado[0].text;
    }

    // Validación manual adicional por si las moscas
    if (!formValues.titulo || formValues.titulo.trim() === '') {
      setMessages([{
        id: 'error-titulo',
        title: 'Campo requerido',
        intent: 'error',
        message: 'El campo "Nombre de Tarea" es obligatorio',
        dismissable: true
      }]);
      return;
    }

    if (!estadoValue || estadoValue.trim() === '') {
      setMessages([{
        id: 'error-estado',
        title: 'Campo requerido',
        intent: 'error',
        message: 'Debes seleccionar un "Estado" para la tarea',
        dismissable: true
      }]);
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
        
    try {
      onTareaCreada(nuevaTarea);
    } catch (error) {
      // Mostrar mensaje de error si algo falla
      setMessages([{
        id: 'error-guardar',
        title: 'Error al guardar',
        intent: 'error',
        message: 'Ocurrió un error al intentar guardar la tarea. Por favor intenta nuevamente.',
        dismissable: true
      }]);
    }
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