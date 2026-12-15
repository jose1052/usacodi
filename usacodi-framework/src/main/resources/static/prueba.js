// ==========================================
// CONTROL DE ACCESO POR ROLES (1: ADMIN, 2: USUARIO)
// ==========================================
document.addEventListener("DOMContentLoaded", function() {
    const rolActivo = localStorage.getItem("usacodi_rol");
    const nombreActivo = localStorage.getItem("usacodi_usuario");

    // 1. Si no hay sesión iniciada, devuelve al login por seguridad
    if (!rolActivo) {
        window.location.href = "login.html";
        return;
    }

    // 2. Si el rol es 2 (Usuario estándar), oculta los botones exclusivos de Administrador
    if (rolActivo === "2") {
        const btnGestionUsuarios = document.getElementById("btn-gestionusuario");
        const panelGestionUsuarios = document.getElementById("gestionusuario");
        
        if (btnGestionUsuarios) {
            btnGestionUsuarios.style.display = "none"; // Oculta el botón del menú
        }
        if (panelGestionUsuarios) {
            panelGestionUsuarios.remove(); // Elimina el formulario de usuarios del DOM por seguridad
        }
        console.log(`Sesión iniciada como Usuario Estándar (${nombreActivo}): Módulo de Gestión de Usuarios restringido.`);
    }
});

// Función para el botón rojo "Cerrar Sesión" en prueba.html
function cerrarSesionUsacodi() {
    localStorage.removeItem("usacodi_rol");
    localStorage.removeItem("usacodi_usuario");
    window.location.href = "login.html";
}





//boton cerrar sesion de usacodi(administrador)


// variables constantes de la notificacion
const btnNotificaciones = document.getElementById("btnNotificaciones");

const panelNotificaciones = document.getElementById("panelNotificaciones");


btnNotificaciones.addEventListener("click", function() {

    if (panelNotificaciones.style.display === "block") {

        panelNotificaciones.style.display = "none";


    } 
    else if (cantidad>=1){



    }
    
    else {

        panelNotificaciones.style.display = "block";

    }
    

});
function togglePanel(idPanel) {
    // Ocultar todos los formularios flotantes primero para que no se superpongan
    document.querySelectorAll('.formulario-flotante').forEach(p => p.style.display = 'none');
    
    // Mostrar el panel solicitado
    const panelAAbrir = document.getElementById(idPanel);
    if (panelAAbrir) {
        panelAAbrir.style.display = 'block';
    }
}


// codigo para cada boton del menu.
function togglePanel(idDelPanelFormulario) {
    // Esta lista debe tener exactamente los mismos IDs que pusimos en los DIVs del HTML
    const paneles = [
        'miInformacion', 
        'mensaje', 
        'gestionusuario', 
        'gestiontareas', 
        'busqueda', 
        'configuracion'
    ];

    const panelObjetivo = document.getElementById(idDelPanelFormulario);

    // Si el panel que tocamos ya está abierto, lo ocultamos y cerramos la función
    if (panelObjetivo && panelObjetivo.style.display === "block") {
        panelObjetivo.style.display = "none";
        return; 
    }

    // Oculto todos los paneles obligatoriamente para limpiar la pantalla por completo
    paneles.forEach(id => {
        const elemento = document.getElementById(id);
        if (elemento) {
            elemento.style.display = "none";
        }
    });

    // Abro únicamente el panel que corresponde al botón presionado
    if (panelObjetivo) {
        panelObjetivo.style.display = "block";
    }
}
//otro chats
function cambiarChat(idPersonal) {
    // 1. Buscamos el menú desplegable de destinatarios
    const selectDestinatario = document.getElementById('tipo');
    
    // 2. Cambiamos su valor al ID del usuario seleccionado
    selectDestinatario.value = idPersonal;
    
    // 3. Opcional: Podrías limpiar el textarea para escribir un mensaje nuevo
    document.getElementById('descripcion').value = '';
    
    console.log("Cambiado al chat de: " + idPersonal);
}
// Lógica para renderizar los globos de texto
function mostrarHistorial(idPersonal) {
    const contenedorHistorial = document.getElementById('historialChat');
    contenedorHistorial.innerHTML = ''; // Limpiar mensajes anteriores

    // Si el usuario no tiene mensajes o no es válido
    if (!idPersonal || !mensajesBD[idPersonal] || mensajesBD[idPersonal].length === 0) {
        contenedorHistorial.innerHTML = '<p class="chat-vacio">No hay mensajes previos en esta conversación.</p>';
        return;
    }

    // Recorrer los mensajes e insertarlos en el contenedor HTML
    mensajesBD[idPersonal].forEach(msg => {
        const msgDiv = document.createElement('div');
        
        // Asignar clase diferente si el mensaje es tuyo o de la otra persona
        const esMio = msg.remitente === "Tú";
        msgDiv.className = `globo-mensaje ${esMio ? 'mensaje-mio' : 'mensaje-otro'}`;
        
        msgDiv.innerHTML = `
            <span class="autor">${msg.remitente}</span>
            <p class="texto">${msg.texto}</p>
            <span class="hora">${msg.fecha}</span>
        `;
        contenedorHistorial.appendChild(msgDiv);
    });

    // Auto-scroll al final del chat para ver los últimos mensajes
    contenedorHistorial.scrollTop = contenedorHistorial.scrollHeight;
}

// Función por si el usuario cambia el destinatario usando el menú desplegable en vez de los botones inferiores
function cargarHistorialDesdeSelect() {
    const idSeleccionado = document.getElementById('tipo').value;
    mostrarHistorial(idSeleccionado);
    resaltarChatActivo(idSeleccionado);
}

// Aplica una clase CSS para saber qué chat está seleccionado abajo
function resaltarChatActivo(idPersonal) {
    // Quitar la clase activa de todos los botones primero
    document.querySelectorAll('.chat-item').forEach(btn => btn.classList.remove('activo'));
    
    // Añadirla solo al seleccionado si existe en la lista de abajo
    const botonActivo = document.getElementById(`btn-${idPersonal}`);
    if (botonActivo) {
        botonActivo.classList.add('activo');
    }
}
/* FECHA Y HORA DE LOS MENSAJES*/
document.getElementById('form-mensaje').addEventListener('submit', function(event) {
    // 1. Evitar que la página se recargue (comportamiento por defecto del formulario)
    event.preventDefault();

    const selectDestinatario = document.getElementById('tipo');
    const textareaDescripcion = document.getElementById('descripcion');
    const historialChat = document.getElementById('historialChat');

    // Validar que se haya seleccionado un destinatario y que el mensaje no esté vacío
    if (selectDestinatario.value === "") {
        alert("Por favor, seleccione un destinatario.");
        return;
    }
    if (textareaDescripcion.value.trim() === "") {
        alert("Por favor, escriba un mensaje.");
        return;
    }

    // 2. Obtener y formatear la fecha y hora actual
    const ahora = new Date();
    const opciones = { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' };
    const fechaHoraFormateada = ahora.toLocaleString('es-ES', opciones);

    // Si es el primer mensaje, limpiamos el texto de "Selecciona un chat..."
    const chatVacio = historialChat.querySelector('.chat-vacio');
    if (chatVacio) {
        historialChat.innerHTML = ''; 
    }

    // 3. Crear el nuevo elemento del mensaje
    const nuevoMensajeDiv = document.createElement('div');
    nuevoMensajeDiv.className = 'mensaje-enviado'; 

    // 4. Insertar el contenido (Texto del textarea + Fecha/Hora)
    nuevoMensajeDiv.innerHTML = `
        <div class="contenido-texto">${textareaDescripcion.value}</div>
        <span class="fecha-hora-chat">${fechaHoraFormateada}</span>
    `;

    // 5. Agregar el mensaje al contenedor visual
    historialChat.appendChild(nuevoMensajeDiv);

    // 6. Limpiar el campo de texto para el próximo mensaje
    textareaDescripcion.value = '';

    // Hacer scroll automático hacia abajo para ver el último mensaje
    historialChat.scrollTop = historialChat.scrollHeight;
});
// CUANDO EL BOTON CANCELAR DE MENSAJE ES PRESIONADO.
// 1. Pausa el envío/cierre y despliega la alerta en pantalla
function mostrarAlertaCancelarMensaje() {
    document.getElementById('mensaje').style.display = 'none';
    document.getElementById('panelAlertaCancelarMensaje').style.display = 'block';
}

// 2. Si se arrepiente, vuelve a la ventana del mensaje tal como estaba
function cerrarAlertaCancelarMensaje() {
    document.getElementById('panelAlertaCancelarMensaje').style.display = 'none';
    document.getElementById('mensaje').style.display = 'block';
}

// 3. Si confirma, limpia los campos de escritura y vuelve al menú principal
function confirmarCancelacionMensaje() {
    // Resetea el formulario (Limpia el select, el textarea de descripción y el input file)
    document.getElementById('form-mensaje').reset();
    
    // Opcional: Si quieres restaurar el texto por defecto en el historial del chat
    document.getElementById('historialChat').innerHTML = '<p class="chat-vacio">Selecciona un chat para ver los mensajes anteriores</p>';

    // Oculta la alerta
    document.getElementById('panelAlertaCancelarMensaje').style.display = 'none';
    
    // Ejecuta tu función del sistema para cerrar paneles de forma definitiva
    togglePanel(''); 
    
    console.log("Mensaje cancelado. Formulario limpio y redirigido al menú.");
}

//NUEVA INFORMACION
// FECHA Y HORA CUANDO SE GARGA UNA NUEVA INFORMACION

document.getElementById('formulario').addEventListener('submit', function(event) {
    event.preventDefault(); // Detiene la recarga automática de la página

    // 1. CAPTURAR LOS ELEMENTOS DEL DOM Y SUS VALORES
    const marca = document.getElementById('marca').value;
    // CORREGIDO: Buscamos el elemento tal como está en el HTML id="Modelo"
    const modelo = document.getElementById('Modelo').value; 
    const anio = document.getElementById('anio').value;
    const tipo = document.getElementById('Tipo').value;
    const placa = document.getElementById('Placa').value;
    
    const inputFoto = document.getElementById('foto');
    const imagenResumen = document.getElementById('resumenFoto');

    // Validación básica para evitar envíos vacíos
    if (!marca || !modelo || !placa) {
        alert("Por favor, complete los campos obligatorios (Marca, Modelo y Placa).");
        return;
    }

    // 2. OBTENER Y FORMATEAR LA FECHA ACTUAL
    const ahora = new Date();
    
    // Formato Humano para el Panel de Resumen (DD/MM/AAAA HH:MM:SS)
    const opciones = { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    const fechaHoraHumana = ahora.toLocaleString('es-ES', opciones);

    // Formato Estándar ISO para tu Base de Datos SQL (YYYY-MM-DD HH:MM:SS)
    const timestampSQL = `${ahora.getFullYear()}-${String(ahora.getMonth() + 1).padStart(2, '0')}-${String(ahora.getDate()).padStart(2, '0')} ${String(ahora.getHours()).padStart(2, '0')}:${String(ahora.getMinutes()).padStart(2, '0')}:${String(ahora.getSeconds()).padStart(2, '0')}`;
    
    // Inyectamos el valor en el input hidden si existe
    const inputFecha = document.getElementById('fecha_registro');
    if (inputFecha) inputFecha.value = timestampSQL;

    // 3. CREAR EL PAQUETE FORMDATA CON LLAVES EN MINÚSCULAS
    const formData = new FormData();
    formData.append('marca', marca);
    formData.append('modelo', modelo); // CORREGIDO: 'modelo' en minúscula para el backend
    formData.append('anio', anio);
    formData.append('tipo', tipo);     // CORREGIDO: 'tipo' en minúscula
    formData.append('placa', placa);   // CORREGIDO: 'placa' en minúscula
    formData.append('fecha_registro', timestampSQL);
    
    // Adjuntar el archivo físico de la foto si existe
    if (inputFoto.files && inputFoto.files[0]) {
        formData.append('foto', inputFoto.files[0]);
    }

    // 4. ENVÍO REAL MEDIANTE FETCH AL SERVIDOR
    fetch('http://localhost:3000/api/vehiculo', {
        method: 'POST',
        body: formData // Enviamos el FormData directamente (sin headers de Content-Type)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("El servidor respondió con un error técnico.");
        }
        return response.json();
    })
    .then(data => {
        console.log("Respuesta del servidor backend:", data);
        
        // 5. ACCIÓN VISUAL: Si el servidor guardó con éxito, pintamos y mostramos el panel único
        if (data.status === "success" || data.status === "success") {
            
            // Inyectar los datos de texto en el Panel de Resumen
            document.getElementById('resumenFecha').innerText = fechaHoraHumana;
            document.getElementById('resumenMarca').innerText = marca;
            document.getElementById('resumenModelo').innerText = modelo;
            document.getElementById('resumenAnio').innerText = anio;
            document.getElementById('resumenTipo').innerText = tipo;
            document.getElementById('resumenPlaca').innerText = placa;

            // Lógica para leer y procesar la foto subida en la vista previa del resumen
            if (inputFoto.files && inputFoto.files[0]) {
                const lector = new FileReader();

                lector.onload = function(e) {
                    imagenResumen.src = e.target.result; // Asigna la imagen leída al atributo src
                    imagenResumen.style.display = 'block'; // Hace visible la imagen
                }

                lector.readAsDataURL(inputFoto.files[0]); // Convierte el archivo a una cadena Base64
            } else {
                imagenResumen.style.display = 'none'; // Si no subió foto, oculta el elemento de imagen
                imagenResumen.src = '';
            }

            // Intercambio de paneles visuales
            document.getElementById('miInformacion').style.display = 'none'; 
            document.getElementById('panelResumen').style.display = 'block'; 
        }
    })
    .catch(error => {
        console.error("Error al conectar con el backend:", error);
        alert("No se pudo conectar con el servidor backend. Revisa que 'node server.js' esté activo.");
    });
});



//GESTION DE USUARIOS
// ==========================================
// ==========================================
// CONTROL DE ALERTAS DE CANCELACIÓN DE USUARIO
// ==========================================
let modoEdicion = false;

function mostrarAlertaCancelarUsuario(event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    document.getElementById('wrapperFormUsuario').style.display = 'none';
    document.getElementById('panelAlertaCancelarUsuario').style.display = 'block';
}

function cerrarAlertaCancelarUsuario() {
    document.getElementById('panelAlertaCancelarUsuario').style.display = 'none';
    document.getElementById('wrapperFormUsuario').style.display = 'block';
}

function restaurarFormularioUsuario() {
    document.getElementById('form-usuario').reset();
    modoEdicion = false;

    const inputId = document.getElementById("id_usuario");
    inputId.readOnly = false;
    inputId.style.backgroundColor = "";

    const btnGuardar = document.querySelector("#form-usuario .btn-guardar");
    if (btnGuardar) btnGuardar.textContent = "Guardar";

    const imgPrevia = document.getElementById("vista-previa-foto");
    if (imgPrevia) {
        imgPrevia.src = "";
        imgPrevia.style.display = "none";
    }
}

function confirmarCancelacionUsuario() {
    restaurarFormularioUsuario();
    document.getElementById('cedula-buscar').value = "";
    document.getElementById('cedula-eliminar').value = "";
    
    document.getElementById('panelAlertaCancelarUsuario').style.display = 'none';
    document.getElementById('wrapperFormUsuario').style.display = 'block';
    
    togglePanel('');
}

// ==========================================
// GUARDAR, BUSCAR, EDITAR Y ELIMINAR + FOTO EN MYSQL (USACODI)
// ==========================================

function convertirImagenABase64(archivo) {
    return new Promise((resolve, reject) => {
        const lector = new FileReader();
        lector.readAsDataURL(archivo);
        lector.onload = () => resolve(lector.result);
        lector.onerror = error => reject(error);
    });
}

// 1. GUARDAR O ACTUALIZAR USUARIO (POST / PUT)
document.getElementById("form-usuario").addEventListener("submit", async function(e) {
    e.preventDefault();

    const camposObligatorios = [
        { id: "id_usuario", nombre: "Id usuario (Cédula)" },
        { id: "nombres", nombre: "Nombres" },
        { id: "apellidos", nombre: "Apellidos" },
        { id: "edad", nombre: "Edad" },
        { id: "direccion", nombre: "Dirección" },
        { id: "Correo", nombre: "Correo electrónico" },
        { id: "contrasena", nombre: "Contraseña" },
        { id: "telefono", nombre: "Teléfono" },
        { id: "rol", nombre: "Rol" }
    ];

    for (let campo of camposObligatorios) {
        const elementoInput = document.getElementById(campo.id);
        if (!elementoInput || elementoInput.value.trim() === "") {
            alert(`⚠️ Campo obligatorio vacío: Complete "${campo.nombre}" antes de guardar.`);
            if (elementoInput) {
                elementoInput.focus();
                elementoInput.style.border = "2px solid red";
            }
            return;
        } else {
            elementoInput.style.border = "";
        }
    }

    const inputFoto = document.getElementById("foto-perfil");
    if (!modoEdicion && (!inputFoto.files || inputFoto.files.length === 0)) {
        alert("⚠️ Foto obligatoria: Por favor, seleccione una foto de perfil antes de guardar.");
        inputFoto.focus();
        return;
    }

    let fotoBase64 = null;
    if (inputFoto.files && inputFoto.files.length > 0) {
        try {
            fotoBase64 = await convertirImagenABase64(inputFoto.files[0]);
        } catch (err) {
            alert("❌ Error al procesar la imagen seleccionada.");
            return;
        }
    }

    const idUsuarioValor = document.getElementById("id_usuario").value.trim();
    const rolTexto = document.getElementById("rol").value.trim();
    let idRolNumerico = parseInt(rolTexto);
    if (isNaN(idRolNumerico)) {
        idRolNumerico = rolTexto.toLowerCase().includes("admin") ? 1 : 2;
    }

    const datosUsuario = {
        idUsuario: parseInt(idUsuarioValor),
        nombres: document.getElementById("nombres").value.trim(),
        apellidos: document.getElementById("apellidos").value.trim(),
        edad: parseInt(document.getElementById("edad").value),
        direccion: document.getElementById("direccion").value.trim(),
        correo: document.getElementById("Correo").value.trim(),
        contrasena: document.getElementById("contrasena").value.trim(),
        telefono: document.getElementById("telefono").value.trim(),
        idRol: idRolNumerico,
        fotos: fotoBase64
    };
    // <--- AQUI TERMINA TU const datosUsuario = { ... };

    const url = modoEdicion 
        ? `http://localhost:8080/api/usuarios/${idUsuarioValor}` 
        : "http://localhost:8080/api/usuarios";
    const metodo = modoEdicion ? "PUT" : "POST";

    try {
        const respuesta = await fetch(url, {
            method: metodo,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datosUsuario)
        });

        if (respuesta.ok) {
            const usuarioGuardado = await respuesta.json();
            const esActualizacion = modoEdicion; // Guardamos el estado antes de limpiar el formulario
            const accionTexto = esActualizacion ? "actualizado" : "registrado";
            
            restaurarFormularioUsuario();

            if (typeof mostrarPanelNotificacion === "function") {
                const tipoNotificacion = esActualizacion ? 'actualizar' : 'guardar';
                const mensajeNotificacion = esActualizacion
                    ? `El usuario ${usuarioGuardado.nombres} ${usuarioGuardado.apellidos} (ID: ${usuarioGuardado.idUsuario}) ha sido actualizado Exitosamente.`
                    : `El usuario ${usuarioGuardado.nombres} ${usuarioGuardado.apellidos} (ID: ${usuarioGuardado.idUsuario}) fue registrado con éxito.`;
                
                mostrarPanelNotificacion(tipoNotificacion, mensajeNotificacion);
            } else {
                alert(`✅ El usuario ${usuarioGuardado.nombres} ha sido ${accionTexto} Exitosamente.`);
            }
        } else {
            alert("❌ Error al guardar en MySQL: Verifica que el ID o correo no estén duplicados y que el Rol exista.");
        }
    } catch (error) {
        console.error("Error de conexión con Spring Boot:", error);
        alert("⚠️ No se pudo conectar con Spring Boot en el puerto 8080.");
    }
});

const url = modoEdicion 
? `http://localhost:8080/api/usuarios/${idUsuarioValor}` 
: "http://localhost:8080/api/usuarios";
const metodo = modoEdicion ? "PUT" : "POST";

    


// 2. BUSCAR Y CARGAR USUARIO PARA EDITAR (GET por ID)
async function buscarYEditarUsuario() {
    const idBuscar = document.getElementById("cedula-buscar").value.trim();
    if (!idBuscar) {
        alert("⚠️ Ingrese el número de cédula o ID que desea buscar.");
        document.getElementById("cedula-buscar").focus();
        return;
    }

    try {
        const respuesta = await fetch(`http://localhost:8080/api/usuarios/${idBuscar}`);

        if (respuesta.ok) {
            const usuario = await respuesta.json();

            const inputId = document.getElementById("id_usuario");
            inputId.value = usuario.idUsuario;
            inputId.readOnly = true;
            inputId.style.backgroundColor = "#e9ecef";

            document.getElementById("nombres").value = usuario.nombres || "";
            document.getElementById("apellidos").value = usuario.apellidos || "";
            document.getElementById("edad").value = usuario.edad || "";
            document.getElementById("direccion").value = usuario.direccion || "";
            document.getElementById("Correo").value = usuario.correo || "";
            document.getElementById("contrasena").value = usuario.contrasena || "";
            document.getElementById("telefono").value = usuario.telefono || "";
            document.getElementById("rol").value = usuario.idRol || "";

            const imgPrevia = document.getElementById("vista-previa-foto");
            if (imgPrevia) {
                if (usuario.fotos) {
                    imgPrevia.src = usuario.fotos;
                    imgPrevia.style.display = "block";
                } else {
                    imgPrevia.style.display = "none";
                }
            }

            modoEdicion = true;
            const btnGuardar = document.querySelector("#form-usuario .btn-guardar");
            if (btnGuardar) btnGuardar.textContent = "Actualizar Usuario";

            document.getElementById("cedula-buscar").value = "";
            alert(`✅ Usuario ${usuario.nombres} encontrado. Modifique los datos arriba y presione "Actualizar Usuario".`);
            document.getElementById("form-usuario").scrollIntoView({ behavior: "smooth" });
        } else {
            alert(`❌ No se encontró ningún usuario con la cédula/ID ${idBuscar} en MySQL.`);
        }
    } catch (error) {
        console.error("Error al buscar usuario:", error);
        alert("⚠️ No se pudo conectar con Spring Boot en el puerto 8080.");
    }
}


// 3. ELIMINAR USUARIO POR CÉDULA / ID CON CONFIRMACIÓN (DELETE)
async function eliminarUsuarioPorCedula() {
    const cedula = document.getElementById('cedula-eliminar').value.trim();
    
    if (!cedula) {
        alert("⚠️ Ingrese el número de cédula o ID para eliminar.");
        document.getElementById('cedula-eliminar').focus();
        return;
    }

    // Ventana de confirmación antes de borrar en MySQL
    const confirmar = confirm(`⚠️ ¿Estás seguro que deseas eliminar al usuario con cédula/ID ${cedula}? Esta acción no se puede deshacer.`);
    
    if (!confirmar) {
        return; // Si presiona "Cancelar", detiene todo y no borra nada
    }

    try {
        const respuesta = await fetch(`http://localhost:8080/api/usuarios/${cedula}`, {
            method: "DELETE"
        });
        const resultado = await respuesta.json();

        if (respuesta.ok && resultado.deleted) {
            document.getElementById('cedula-eliminar').value = "";
            const mensaje = `El usuario con cédula/ID ${cedula} fue eliminado de MySQL de forma permanente.`;
            
            if (typeof mostrarPanelNotificacion === "function") {
                mostrarPanelNotificacion('eliminar', mensaje);
            } else {
                alert(`✅ ${mensaje}`);
            }
        } else {
            alert("❌ No se pudo eliminar: la cédula no existe o tiene registros asociados en MySQL.");
        }
    } catch (error) {
        console.error("Error al eliminar:", error);
        alert("⚠️ Error de conexión con el servidor Spring Boot.");
    }
}



// ==========================================
// PROCESAMIENTO DINÁMICO DEL PANEL ÚNICO
// ==========================================
// Función que controla el título, ícono y texto del panel de notificación
function mostrarPanelNotificacion(tipo, mensaje) {
    const panel = document.getElementById('panelNotificacionUsuario'); // Verifica que este sea el ID de tu panel en prueba.html
    const titulo = document.getElementById('tituloNotificacion');
    const texto = document.getElementById('mensajeNotificacion');
    const icono = document.getElementById('iconoNotificacion');

    if (!panel) {
        alert(mensaje); // Respaldo por si el ID del panel en HTML tiene otro nombre
        return;
    }

    if (tipo === 'guardar') {
        if (icono) icono.textContent = '✅';
        if (titulo) {
            titulo.textContent = 'Usuario Registrado Exitosamente';
            titulo.style.color = '#155724';
        }
    } else if (tipo === 'actualizar') {
        if (icono) icono.textContent = '🔄';
        if (titulo) {
            titulo.textContent = 'El usuario ha sido actualizado Exitosamente';
            titulo.style.color = '#0056b3';
        }
    } else if (tipo === 'eliminar') {
        if (icono) icono.textContent = '🗑️';
        if (titulo) {
            titulo.textContent = 'El usuario se ha eliminado con éxito';
            titulo.style.color = '#721c24';
        }
    }

    if (texto) texto.textContent = mensaje;
    panel.style.display = 'block';
}


function cerrarNotificacion() {
    document.getElementById('panelNotificacion').style.display = 'none';
    document.getElementById('form-usuario').reset();
    document.getElementById('cedula-buscar').value = "";
    document.getElementById('cedula-eliminar').value = "";
    document.getElementById('notifFotoPerfil').src = "";
    document.getElementById('contenedorFotoPerfil').style.display = "none";
    
    document.getElementById('gestionusuario').style.display = 'block';
}

/*GESTION DE TAREAS */
// ==========================================

document.getElementById('formulariotareas').addEventListener('submit', function(event) {
    event.preventDefault();

    const formData = new FormData();
    formData.append('tipo', document.getElementById('destinatario-tarea').value);
    formData.append('prioridad', document.getElementById('prioridad').value);
    formData.append('titulo', document.getElementById('titulo').value);
    formData.append('descripcion', document.getElementById('descripcion-tarea').value);

    const inputFotoTarea = document.getElementById('foto-tarea');
    if (inputFotoTarea.files[0]) {
        formData.append('foto-tarea', inputFotoTarea.files[0]);
    }

    fetch('http://localhost:3000/api/tarea', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        console.log("Tarea enviada al backend:", data);
        if (data.status === "success") {
            // Llama aquí a tu panel único de notificación de tareas
        }
    })
    .catch(error => console.error("Error:", error));
});



function mostrarAlertaCancelarTarea(event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation(); // Congela eventos automáticos del framework o plantilla
    }
    document.getElementById('wrapperFormTareas').style.display = 'none';
    document.getElementById('panelAlertaCancelarTarea').style.display = 'block';
}

function cerrarAlertaCancelarTarea() {
    document.getElementById('panelAlertaCancelarTarea').style.display = 'none';
    document.getElementById('wrapperFormTareas').style.display = 'block';
}

function confirmarCancelacionTarea() {
    // Resetea todos los campos del formulario
    document.getElementById('formulariotareas').reset();
    
    // Cierra la alerta y reestablece los wrappers internos
    document.getElementById('panelAlertaCancelarTarea').style.display = 'none';
    document.getElementById('wrapperFormTareas').style.display = 'block';
    
    // Cerramos el contenedor global mediante tu función base
    togglePanel('');
}

// ==========================================
// CONTROL DE ENVÍO Y GENERACIÓN DE RESUMEN
// ==========================================
document.getElementById('formulariotareas').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita recarga de página

    const selectDestinatario = document.getElementById('destinatario-tarea');
    const destinatarioTexto = selectDestinatario.options[selectDestinatario.selectedIndex].text;
    const prioridad = document.getElementById('prioridad').value;
    const titulo = document.getElementById('titulo').value;
    const descripcion = document.getElementById('descripcion-tarea').value;
    const inputFoto = document.getElementById('foto-tarea');

    // Validación de campos obligatorios
    if (selectDestinatario.value === "" || !titulo.trim() || !descripcion.trim()) {
        alert("Por favor, complete los campos obligatorios (Destinatario, Título y Descripción).");
        return;
    }

    // Calcular estampa de tiempo actual
    const ahora = new Date();
    const opciones = { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    const fechaHora = ahora.toLocaleString('es-ES', opciones);

    // Inyectar datos planos en el panel único de éxito
    document.getElementById('notifTareaFecha').innerText = fechaHora;
    document.getElementById('notifTareaTitulo').innerText = titulo;
    document.getElementById('notifTareaDestinatario').innerText = destinatarioTexto;
    document.getElementById('notifTareaPrioridad').innerText = prioridad.toUpperCase();
    document.getElementById('notifTareaDesc').innerText = descripcion;

    // Procesamiento y previsualización de la foto cargada
    const contenedorFoto = document.getElementById('contenedorFotoTarea');
    const imgElemento = document.getElementById('notifFotoTarea');

    if (inputFoto.files && inputFoto.files[0]) {
        const lector = new FileReader();
        lector.onload = function(e) {
            imgElemento.src = e.target.result;
            contenedorFoto.style.display = "block";
        }
        lector.readAsDataURL(inputFoto.files[0]);
    } else {
        contenedorFoto.style.display = "none";
        imgElemento.src = "";
    }

    // Intercambio dinámico de pantallas
    document.getElementById('gestiontareas').style.display = 'none';
    document.getElementById('panelNotifTarea').style.display = 'block';
});

// Cierre del resumen de éxito
function cerrarNotificacionTarea() {
    document.getElementById('panelNotifTarea').style.display = 'none';
    document.getElementById('formulariotareas').reset();
    
    // Limpieza física del elemento img
    document.getElementById('notifFotoTarea').src = "";
    document.getElementById('contenedorFotoTarea').style.display = "none";
    
    // Deja el formulario de tareas activo e inicializado para el próximo uso
    document.getElementById('gestiontareas').style.display = 'block';
}

/* CONFIGURACION*/
// ==========================================

function mostrarAlertaCancelarConfig(event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation(); // Evita que la plantilla cierre el panel de manera automática
    }
    document.getElementById('wrapperFormConfig').style.display = 'none';
    document.getElementById('panelAlertaCancelarConfig').style.display = 'block';
}

function cerrarAlertaCancelarConfig() {
    document.getElementById('panelAlertaCancelarConfig').style.display = 'none';
    document.getElementById('wrapperFormConfig').style.display = 'block';
}

function confirmarCancelacionConfig() {
    // Reestablece los elementos internos al estado original
    document.getElementById('panelAlertaCancelarConfig').style.display = 'none';
    document.getElementById('wrapperFormConfig').style.display = 'block';
    
    // Ejecuta tu función base del sistema para apagar el contenedor de forma limpia
    togglePanel('');
}

// ==========================================
// GUARDAR Y APLICAR CAMBIOS VISUALES
// ==========================================
function guardarConfiguracion() {
    const colorSeleccionado = document.getElementById('colortema').value;
    const fuenteSeleccionada = document.getElementById('fuente').value;

    // --- ACCIÓN EN TIEMPO REAL ---
    // Aplica la fuente elegida a todo el cuerpo de la página
    document.body.style.fontFamily = fuenteSeleccionada;
    
    // (Opcional) Cambia una variable CSS o el color de fondo de los botones principales como muestra:
    console.log(`Aplicando tema visual: Color ${colorSeleccionado} y Fuente ${fuenteSeleccionada}`);

    // Calcular estampa de tiempo actual
    const ahora = new Date();
    const opciones = { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    const fechaHora = ahora.toLocaleString('es-ES', opciones);

    // Inyectar marca de tiempo en la notificación
    document.getElementById('notifConfigFecha').innerText = fechaHora;

    // Intercambio dinámico de pantallas
    document.getElementById('configuracion').style.display = 'none';
    document.getElementById('panelNotifConfig').style.display = 'block';
}

// Cierre del resumen de éxito
function cerrarNotificacionConfig() {
    document.getElementById('panelNotifConfig').style.display = 'none';
    
    // Deja el panel de configuración activo en su estado normal para futuras modificaciones
    document.getElementById('configuracion').style.display = 'block';
}


// ==========================================
// CONTROL DE CIERRE DE SESIÓN
// ==========================================
function mostrarAlertaCerrarSesion() {
    var overlay = document.getElementById("panelAlertaCerrarSesion");
    overlay.classList.add("activo");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-abierto");
}

function cerrarAlertaCerrarSesion() {
    var overlay = document.getElementById("panelAlertaCerrarSesion");
    overlay.classList.remove("activo");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-abierto");
}

function confirmarCierreSesion() {
    localStorage.removeItem("usacodi_rol");
    localStorage.removeItem("usacodi_usuario");
    window.location.href = "login.html";
}


document.getElementById("panelAlertaCerrarSesion").addEventListener("click", function (evento) {
    if (evento.target === this) {
        cerrarAlertaCerrarSesion();
    }
});

document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
        var overlay = document.getElementById("panelAlertaCerrarSesion");
        if (overlay.classList.contains("activo")) {
            cerrarAlertaCerrarSesion();
        }
    }
});






















 



// Función auxiliar para vaciar los campos del formulario
function limpiarFormularioUsuario() {
    document.getElementById('nombres').value = "";
    document.getElementById('apellidos').value = "";
    document.getElementById('Correo').value = "";
    document.getElementById('cargo').value = "";
    document.getElementById('rol').value = "";
}




// 1. Base de datos simulada global
// Base de datos simulada - No interfiere con el menú
const baseDatosVehiculos = [
    { 
        placa: "ABC123", 
        marca: "Toyota", 
        modelo: "Corolla", 
        anio: 2022, 
        color: "Gris Platino",
        propietario: "Juan Pérez Gómez",
        seguro: "Seguros Alfa - Activo",
        historial: "Mantenimiento al día. Sin multas pendientes."
    },
    { 
        placa: "XYZ789", 
        marca: "Chevrolet", 
        modelo: "Onix", 
        anio: 2020, 
        color: "Blanco",
        propietario: "María Rodríguez",
        seguro: "SURA - Vencido",
        historial: "Pendiente revisión técnico-mecánica."
    }
];

// Función de búsqueda aislada - Ejecuta el scroll de forma segura
function simularBusquedaPlaca() {
    const inputBuscar = document.getElementById('buscar');
    const contenedorResultado = document.getElementById('resultado');

    if (!inputBuscar || !contenedorResultado) return;

    const placaBuscada = inputBuscar.value.trim().toUpperCase();

    if (placaBuscada.length !== 6) {
        alert("⚠️ La placa debe tener exactamente 6 caracteres.");
        contenedorResultado.innerHTML = ""; 
        return;
    }

    const vehiculoEncontrado = baseDatosVehiculos.find(v => v.placa === placaBuscada);

    if (vehiculoEncontrado) {
        // Forzar contenedor con dimensiones de scroll sin tocar otras vistas
        contenedorResultado.style.display = "block";
        contenedorResultado.style.maxHeight = "110px";
        contenedorResultado.style.overflowY = "auto";
        contenedorResultado.style.marginBottom = "15px";
        contenedorResultado.style.borderRadius = "5px";

        contenedorResultado.innerHTML = `
            <div style="background: #e2f0d9; padding: 10px; border: 1px solid #385723; color: #2e4d1e; text-align: left; font-size: 13px; line-height: 1.4;">
                <p style="margin: 2px 0;"><strong>Placa:</strong> ${vehiculoEncontrado.placa}</p>
                <p style="margin: 2px 0;"><strong>Marca:</strong> ${vehiculoEncontrado.marca}</p>
                <p style="margin: 2px 0;"><strong>Modelo:</strong> ${vehiculoEncontrado.modelo}</p>
                <p style="margin: 2px 0;"><strong>Año:</strong> ${vehiculoEncontrado.anio}</p>
                <p style="margin: 2px 0;"><strong>Color:</strong> ${vehiculoEncontrado.color}</p>
                <p style="margin: 2px 0;"><strong>Propietario:</strong> ${vehiculoEncontrado.propietario}</p>
                <p style="margin: 2px 0;"><strong>Seguro:</strong> ${vehiculoEncontrado.seguro}</p>
                <p style="margin: 2px 0;"><strong>Historial:</strong> ${vehiculoEncontrado.historial}</p>
            </div>
        `;
    } else {
        contenedorResultado.innerHTML = ""; 
        alert(`❌ Error: La placa "${placaBuscada}" no se encuentra registrada en el sistema.`);
    }
}
