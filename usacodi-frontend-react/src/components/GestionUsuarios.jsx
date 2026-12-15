import React, { useState, useEffect } from 'react';

/**
 * Componente GestionUsuarios
 * Permite registrar, consultar, buscar por cédula/ID, editar y eliminar usuarios en MySQL.
 */
function GestionUsuarios() {
  const API_URL = 'http://localhost:8080/api/usuarios';

  const estadoInicial = {
    idUsuario: '',
    nombres: '',
    apellidos: '',
    edad: '',
    direccion: '',
    correo: '',
    contrasena: '',
    telefono: '',
    idRol: ''
  };

  const [formUsuario, setFormUsuario] = useState(estadoInicial);
  const [listaUsuarios, setListaUsuarios] = useState([]);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [idBuscar, setIdBuscar] = useState('');
  const [alerta, setAlerta] = useState({ tipo: '', mensaje: '' });

  // Carga inicial de usuarios desde MySQL al montar el componente
  useEffect(() => {
    obtenerUsuarios();
  }, []);

  /**
   * Consulta todos los usuarios registrados en el backend (GET)
   */
  const obtenerUsuarios = async () => {
    try {
      const respuesta = await fetch(API_URL);
      if (respuesta.ok) {
        const datos = await respuesta.json();
        setListaUsuarios(datos);
      }
    } catch (error) {
      mostrarAlerta('error', 'No se pudo conectar con Spring Boot en el puerto 8080.');
    }
  };

  const mostrarAlerta = (tipo, mensaje) => {
    setAlerta({ tipo, mensaje });
    setTimeout(() => setAlerta({ tipo: '', mensaje: '' }), 5000);
  };

  // Controla los cambios de todos los inputs del formulario
  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setFormUsuario({ ...formUsuario, [name]: value });
  };

  /**
   * Envía los datos del formulario para crear (POST) o actualizar (PUT) un usuario
   */
  const guardarUsuario = async (e) => {
    e.preventDefault();

    const payload = {
      idUsuario: parseInt(formUsuario.idUsuario),
      nombres: formUsuario.nombres.trim(),
      apellidos: formUsuario.apellidos.trim(),
      edad: parseInt(formUsuario.edad),
      direccion: formUsuario.direccion.trim(),
      correo: formUsuario.correo.trim(),
      contrasena: formUsuario.contrasena.trim(),
      telefono: formUsuario.telefono.trim(),
      idRol: parseInt(formUsuario.idRol)
    };

    const url = modoEdicion ? `${API_URL}/${payload.idUsuario}` : API_URL;
    const metodo = modoEdicion ? 'PUT' : 'POST';

    try {
      const respuesta = await fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (respuesta.ok) {
        const guardado = await respuesta.json();
        const textoAccion = modoEdicion ? 'actualizado Exitosamente' : 'registrado con éxito';
        mostrarAlerta('exito', `El usuario ${guardado.nombres} (ID: ${guardado.idUsuario}) ha sido ${textoAccion}.`);
        limpiarFormulario();
        obtenerUsuarios();
      } else {
        mostrarAlerta('error', 'Error al guardar en MySQL: verifica que el ID o correo no estén duplicados.');
      }
    } catch (error) {
      mostrarAlerta('error', 'Error de red al comunicarse con el servidor.');
    }
  };

  /**
   * Busca un usuario por ID/Cédula y carga sus datos en el formulario para edición
   */
  const buscarPorCedula = async () => {
    if (!idBuscar.trim()) {
      mostrarAlerta('error', 'Ingrese un ID o cédula para buscar.');
      return;
    }

    try {
      const respuesta = await fetch(`${API_URL}/${idBuscar.trim()}`);
      if (respuesta.ok) {
        const u = await respuesta.json();
        setFormUsuario({
          idUsuario: u.idUsuario,
          nombres: u.nombres,
          apellidos: u.apellidos,
          edad: u.edad,
          direccion: u.direccion,
          correo: u.correo,
          contrasena: u.contrasena,
          telefono: u.telefono,
          idRol: u.idRol
        });
        setModoEdicion(true);
        setIdBuscar('');
        mostrarAlerta('info', `Usuario ${u.nombres} cargado para edición.`);
      } else {
        mostrarAlerta('error', `No se encontró ningún usuario con el ID ${idBuscar}.`);
      }
    } catch (error) {
      mostrarAlerta('error', 'Error al consultar el usuario.');
    }
  };

  /**
   * Elimina un usuario previa confirmación del administrador (DELETE)
   */
  const eliminarUsuario = async (id, nombre) => {
    const confirmar = window.confirm(`¿Estás seguro que deseas eliminar al usuario ${nombre} (ID: ${id})?`);
    if (!confirmar) return;

    try {
      const respuesta = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      const resultado = await respuesta.json();

      if (respuesta.ok && resultado.deleted) {
        mostrarAlerta('exito', `El usuario con ID ${id} fue eliminado de MySQL.`);
        obtenerUsuarios();
      } else {
        mostrarAlerta('error', 'No se pudo eliminar: el usuario tiene tareas o registros asociados.');
      }
    } catch (error) {
      mostrarAlerta('error', 'Error al intentar eliminar el usuario.');
    }
  };

  const limpiarFormulario = () => {
    setFormUsuario(estadoInicial);
    setModoEdicion(false);
  };

  return (
    <section className="contenedor-modulo">
      <h2>Gestión de Usuarios - USACODI</h2>

      {/* Alerta dinámica */}
      {alerta.mensaje && (
        <div className={`alerta alerta-${alerta.tipo}`}>{alerta.mensaje}</div>
      )}

      {/* Buscador rápido para edición */}
      <div className="barra-busqueda">
        <input
          type="number"
          placeholder="Buscar por ID / Cédula para editar..."
          value={idBuscar}
          onChange={(e) => setIdBuscar(e.target.value)}
        />
        <button type="button" onClick={buscarPorCedula}>Buscar y Editar</button>
      </div>

      {/* Formulario principal */}
      <form className="formulario-grid" onSubmit={guardarUsuario}>
        <input type="number" name="idUsuario" placeholder="ID Usuario (Cédula)" value={formUsuario.idUsuario} onChange={manejarCambio} readOnly={modoEdicion} required />
        <input type="text" name="nombres" placeholder="Nombres" value={formUsuario.nombres} onChange={manejarCambio} required />
        <input type="text" name="apellidos" placeholder="Apellidos" value={formUsuario.apellidos} onChange={manejarCambio} required />
        <input type="number" name="edad" placeholder="Edad" min="18" max="99" value={formUsuario.edad} onChange={manejarCambio} required />
        <input type="text" name="direccion" placeholder="Dirección" value={formUsuario.direccion} onChange={manejarCambio} required />
        <input type="email" name="correo" placeholder="Correo electrónico" value={formUsuario.correo} onChange={manejarCambio} required />
        <input type="password" name="contrasena" placeholder="Contraseña" value={formUsuario.contrasena} onChange={manejarCambio} required />
        <input type="text" name="telefono" placeholder="Teléfono" value={formUsuario.telefono} onChange={manejarCambio} required />

        <select name="idRol" value={formUsuario.idRol} onChange={manejarCambio} required>
          <option value="">Seleccione un rol...</option>
          <option value="1">1 - Administrador</option>
          <option value="2">2 - Usuario</option>
        </select>

        <div className="grupo-botones">
          <button type="submit" className="btn-primario">
            {modoEdicion ? 'Actualizar Usuario' : 'Guardar Usuario'}
          </button>
          <button type="button" className="btn-secundario" onClick={limpiarFormulario}>
            Cancelar
          </button>
        </div>
      </form>

      {/* Tabla dinámica sincronizada con MySQL */}
      <table className="tabla-usuarios">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombres</th>
            <th>Apellidos</th>
            <th>Correo</th>
            <th>Teléfono</th>
            <th>Rol</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {listaUsuarios.map((u) => (
            <tr key={u.idUsuario}>
              <td>{u.idUsuario}</td>
              <td>{u.nombres}</td>
              <td>{u.apellidos}</td>
              <td>{u.correo}</td>
              <td>{u.telefono}</td>
              <td>{u.idRol === 1 ? 'Administrador' : 'Usuario'}</td>
              <td>
                <button type="button" className="btn-eliminar" onClick={() => eliminarUsuario(u.idUsuario, u.nombres)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default GestionUsuarios;
