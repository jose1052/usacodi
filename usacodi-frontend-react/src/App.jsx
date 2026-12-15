import React from 'react';
import PanelNotificaciones from './components/PanelNotificaciones';
import GestionUsuarios from './components/GestionUsuarios';
import './App.css';

/**
 * Componente raíz App
 * Integra el encabezado con notificaciones y el módulo de gestión de usuarios de USACODI.
 */
function App() {
  return (
    <div className="app-container">
      <PanelNotificaciones />
      <main>
        <GestionUsuarios />
      </main>
    </div>
  );
}

export default App;

