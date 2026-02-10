import React, { useEffect, useState, useCallback } from 'react';
import { Menu } from '../components/menu';

const App: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [menuData, setMenuData] = useState<any>(null);

  // Recibe mensajes de NUI
  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (event.data?.action === 'openMenu') {
        setMenuData(event.data.data);
        setOpen(true);
      }
      if (event.data?.action === 'closeMenu') {
        setOpen(false);
        setMenuData(null);
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  // Enviar respuesta a Lua
  const submit = useCallback((result: any) => {
    fetch('https://mk_menu_default/menuSubmit', {
      method: 'POST',
      body: JSON.stringify(result),
    });
    setOpen(false);
    setMenuData(null);
  }, []);

  const cancel = useCallback(() => {
    fetch('https://mk_menu_default/menuCancel', { method: 'POST' });
    setOpen(false);
    setMenuData(null);
  }, []);

  return (
    <div>
      {open && menuData && (
        <Menu data={menuData} onSubmit={submit} onCancel={cancel} />
      )}
    </div>
  );
};

export default App;
