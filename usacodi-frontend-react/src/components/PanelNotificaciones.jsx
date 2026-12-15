import React, { useState } from 'react';

/**
 * Componente PanelNotificaciones
 * Muestra el encabezado principal de USACODI y gestiona las alertas del sistema.
 */
function PanelNotificaciones() {
  const [abierto, setAbierto] = useState(false);
  const [notificaciones, setNotificaciones] = useState([
    { id: 1, icono: '📊', titulo: 'Nuevo reporte', texto: 'Reporte técnico listo para revisión.', tiempo: 'Hace 5 min', leida: false },
    { id: 2, icono: '💬', titulo: 'Nuevo mensaje', texto: 'Rafael Torrealba envió un mensaje.', tiempo: 'Hace 15 min', leida: false }
  ]);

  // Calcula dinámicamente las notificaciones sin leer
  const sinLeer = notificaciones.filter((n) => !n.leida).length;

  const marcarComoLeida = (id) => {
    setNotificaciones(
      notificaciones.map((n) => (n.id === id ? { ...n, leida: true } : n))
    );
  };

  return (
    <header className="header-usacodi">
      <h1><strong>USACODI</strong> - Panel Administrativo</h1>
      <button type="button" className="btn-notif" onClick={() => setAbierto(!abierto)}>
        <span className="badge">{sinLeer}</span> 🔔 Notificaciones
      </button>

      {abierto && (
        <div className="panel-flotante-notif">
          <h3>Notificaciones ({sinLeer} nuevas)</h3>
          {notificaciones.map((item) => (
            <div key={item.id} className={`item-notif ${!item.leida ? 'no-leida' : ''}`}>
              <span>{item.icono}</span>
              <div>
                <strong>{item.titulo}</strong>
                <p>{item.texto}</p>
                <small>{item.tiempo}</small>
              </div>
              {!item.leida && (
                <button type="button" onClick={() => marcarComoLeida(item.id)}>Ver</button>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}

export default PanelNotificaciones;
