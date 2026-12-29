# Documentación Técnica de Servicios Web API REST - Proyecto USACODI
**Servidor Base:** `http://localhost:8080` | **Formato de intercambio:** `application/json`

## 1. Servicio de Autenticación (`AuthController`)
* **`POST /api/auth/registro`**: Registra un usuario nuevo en MySQL asignando el rol estándar (`2`).
  * *Entrada JSON:* `{ "idUsuario", "nombres", "apellidos", "edad", "direccion", "correo", "contrasena", "telefono" }`
  * *Respuestas:* `201 Created` (Registro satisfactorio) | `409 Conflict` (Correo duplicado).
* **`POST /api/auth/login`**: Valida credenciales para el inicio de sesión.
  * *Entrada JSON:* `{ "correo", "contrasena" }`
  * *Respuestas:* `200 OK` (Autenticación satisfactoria) | `401 Unauthorized` (Error en la autenticación).

## 2. Servicio de Gestión de Usuarios (`UsuarioRestController`)
* **`GET /api/usuarios`**: Retorna la lista completa de usuarios registrados (`200 OK`).
* **`GET /api/usuarios/{id}`**: Consulta un usuario específico por su ID/cédula (`200 OK` | `404 Not Found`).
* **`POST /api/usuarios`**: Crea un usuario desde el panel administrativo (`200 OK`).
* **`PUT /api/usuarios/{id}`**: Actualiza los datos de un usuario existente (`200 OK` | `404 Not Found`).
* **`DELETE /api/usuarios/{id}`**: Elimina un usuario por su ID (`200 OK`).

## 3. Servicio de Gestión de Tareas (`TareaRestController`)
* **`GET /api/tareas`**: Lista todas las tareas registradas en el sistema (`200 OK`).
* **`GET /api/tareas/usuario/{idUsuario}`**: Filtra y retorna las tareas asignadas a un usuario específico (`200 OK`).
* **`POST /api/tareas`**: Registra una nueva tarea (`{ "titulo", "descripcion", "estado", "idUsuario" }`) (`200 OK`).
* **`PUT /api/tareas/{id}`**: Actualiza el estado o detalles de una tarea (`200 OK` | `404 Not Found`).
* **`DELETE /api/tareas/{id}`**: Elimina una tarea por su ID (`200 OK`).

## 4. Servicio de Inventario Vehicular (`VehiculoRestController`)
* **`GET /api/vehiculos`**: Consulta todos los vehículos registrados (`200 OK`).
* **`POST /api/vehiculos`**: Registra un vehículo nuevo (`{ "marca", "modelo", "anio", "tipo", "placa" }`) (`200 OK`).
* **`PUT /api/vehiculos/{id}`**: Modifica los datos de un vehículo existente (`200 OK` | `404 Not Found`).
* **`DELETE /api/vehiculos/{id}`**: Elimina un vehículo del inventario (`200 OK` | `404 Not Found`).
