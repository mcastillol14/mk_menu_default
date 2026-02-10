

// Importa React y hooks necesarios
import React, { useState, useEffect, useCallback } from 'react';
// Importa el componente Dialog de Radix UI para accesibilidad y diseño profesional
import * as Dialog from '@radix-ui/react-dialog';



// Tipado de las props del menú: recibe los datos, función de submit y de cancelación
interface MenuProps {
  data: any;
  onSubmit: (result: any) => void;
  onCancel: () => void;
}


// Componente principal del menú
// Usa Radix UI Dialog para accesibilidad y animaciones
// Usa Tailwind CSS para el diseño minimalista, oscuro y detalles morados
export const Menu: React.FC<MenuProps> = ({ data, onSubmit, onCancel }) => {
  // Estado para la opción seleccionada
  const [selected, setSelected] = useState(0);

  // Maneja la navegación por teclado (flechas, enter, escape)
  useEffect(() => {
    const keyHandler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') setSelected((s) => (s + 1) % data.elements.length); // Siguiente opción
      if (e.key === 'ArrowUp') setSelected((s) => (s - 1 + data.elements.length) % data.elements.length); // Opción anterior
      if (e.key === 'Enter') onSubmit(data.elements[selected]); // Selecciona la opción
      if (e.key === 'Escape') onCancel(); // Cancela el menú
    };
    window.addEventListener('keydown', keyHandler);
    return () => window.removeEventListener('keydown', keyHandler);
  }, [data, selected, onSubmit, onCancel]);

  // Maneja el click en una opción
  const handleClick = useCallback((idx: number) => {
    setSelected(idx);
    onSubmit(data.elements[idx]);
  }, [data, onSubmit]);

  // Renderiza el menú como un modal accesible
  return (
    <Dialog.Root open={true}>
      {/* Portal para el modal */}
      <Dialog.Portal>
        {/* Fondo oscuro traslúcido */}
        <Dialog.Overlay className="fixed inset-0 bg-black/60 z-50" />
        {/* Contenido principal del menú */}
        <Dialog.Content className="menu-container">
          {/* Título del menú */}
          <Dialog.Title className="menu-title">{data.title || 'Menú'}</Dialog.Title>
          {/* Opciones del menú */}
          <div className="flex flex-col gap-2">
            {data.elements.map((el: any, idx: number) => (
              <button
                key={el.value || idx}
                className={`menu-option${selected === idx ? ' selected' : ''}`}
                style={{ color: selected === idx ? '#a259ff' : undefined }}
                onClick={() => handleClick(idx)}
                autoFocus={selected === idx}
              >
                {/* Etiqueta de la opción */}
                {el.label || el.value || 'Opción'}
              </button>
            ))}
          </div>
          {/* Pie de menú con ayuda */}
          <div className="menu-footer">Pulsa ESC para cancelar</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
