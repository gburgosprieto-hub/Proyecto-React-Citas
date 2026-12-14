# Proyecto React - API de Citas

## 1. Introducción

Para este proyecto he elegido la opción C, que consiste en desarrollar una aplicación web con React que consuma todos los endpoints de la API de citas proporcionada por el profesor.

## 2. Entorno de desarrollo

- Sistema operativo: Windows.
- Editor: Visual Studio Code.
- Node.js: 26.14.0.
- NPM: 11.21.3.
- Git: 2.56.1.
- Python: 3.12.10.
- pip: 25.0.1.
- Docker: 29.10.1.
- Docker Compose: 5.8.1.

## 3. Instalación de la API

En primer lugar, he descargado el repositorio oficial mediante Git:

```bash
git clone https://github.com/andriufit/api-citas-flask.git
cd api-citas-flask
```

Después he instalado Docker Desktop para Windows utilizando WSL 2.

He elegido Docker porque permite ejecutar todos los servicios necesarios sin tener que instalar y configurar MongoDB y las dependencias de Flask manualmente.

Para comprobar la instalación he utilizado los siguientes comandos:

```bash
docker --version
docker compose version
docker info
```

Evidencia: [Instalación de Docker](documentacion/01_instalacion_docker.png).

## 4. Puesta en marcha del servidor

Desde la carpeta `api-citas-flask`, con Docker Desktop abierto, he ejecutado el siguiente comando:

```bash
docker compose up --build
```

Este comando construye y levanta los tres servicios que utiliza el backend:

- Flask: contiene los endpoints y la lógica de la API.
- MongoDB: almacena los usuarios, centros de salud y citas.
- Nginx: actúa como proxy inverso.

Para comprobar que los contenedores estaban funcionando he utilizado, desde otra terminal situada en la misma carpeta:

```bash
docker compose ps
```

Los contenedores de Flask y MongoDB aparecen como `healthy` y el contenedor de Nginx está activo.

La API es accesible mediante el puerto 5001.

Evidencias:

- [Levantamiento del servidor](documentacion/02_levantamiento_servidor.png).
- [Contenedores activos](documentacion/03_contenedores_activos.png).

## 5. Acceso a la documentación de la API

Una vez levantado el servidor, he accedido a Swagger mediante la siguiente dirección:

http://localhost:5001/apidocs/

Swagger permite consultar y probar los endpoints disponibles en la API.

Evidencia: [Swagger](documentacion/04_swagger.png).

## 6. Exploración de los endpoints

He realizado las diez peticiones disponibles desde Swagger utilizando datos ficticios para comprobar el funcionamiento del backend antes de comenzar el desarrollo del frontend.

Para cada petición he utilizado los botones `Try it out` y `Execute` y he comprobado el código HTTP y la respuesta del servidor.

### Resumen de las peticiones realizadas

| Método | Endpoint | Body | Código obtenido |
| --- | --- | --- | --- |
| POST | `/register` | Sí | 201 |
| POST | `/login` | Sí | 200 |
| GET | `/profile` | No | 200 |
| GET | `/centers` | No | 200 |
| POST | `/centers` | Sí | 201 |
| POST | `/date/create` | Sí | 201 |
| GET | `/date/getByUser` | No | 200 |
| GET | `/dates` | No | 200 |
| POST | `/date/getByDay` | Sí | 200 |
| POST | `/date/delete` | Sí | 200 |

### 6.1. Registro de usuario

**Método:** `POST /register`

Permite registrar un nuevo usuario en la aplicación. No necesita un token JWT para realizar el registro.

Body utilizado (contraseña ocultada en la documentación):

```json
{
  "date": "15/05/2000",
  "email": "prueba@example.com",
  "lastname": "Garcia",
  "name": "Usuario",
  "password": "<contraseña de prueba>",
  "phone": "600123456",
  "username": "usuario_prueba"
}
```

La fecha de nacimiento se introduce con el formato `DD/MM/YYYY`.

**Resultado obtenido:** 201 Created.

```json
{
  "msg": "Usuario creado correctamente"
}
```

Evidencia: [Registro de usuario](documentacion/05_post_register.png).

### 6.2. Inicio de sesión

**Método:** `POST /login`

Recibe el nombre de usuario y la contraseña. He utilizado las credenciales del usuario registrado anteriormente.

Body utilizado:

```json
{
  "username": "usuario_prueba",
  "password": "<contraseña de prueba>"
}
```

**Resultado obtenido:** 200 OK.

La API devuelve un objeto JSON con el campo `access_token`, que contiene el token JWT.

```json
{
  "access_token": "<token JWT>"
}
```

Para realizar las siguientes peticiones he utilizado el botón `Authorize` de Swagger, introduciendo la palabra `Bearer`, un espacio y el token obtenido en el login.

De esta forma, Swagger envía la siguiente cabecera en las peticiones protegidas:

```text
Authorization: Bearer <token>
```

Evidencia: [Inicio de sesión](documentacion/06_post_login.png).

### 6.3. Perfil del usuario

**Método:** `GET /profile`

Devuelve los datos del usuario autenticado. No necesita parámetros ni body, ya que identifica al usuario mediante el token JWT.

**Resultado obtenido:** 200 OK.

```json
{
  "date": "15/05/2000",
  "email": "prueba@example.com",
  "lastname": "Garcia",
  "name": "Usuario",
  "phone": "600123456",
  "username": "usuario_prueba"
}
```

La respuesta no devuelve la contraseña del usuario.

Evidencia: [Perfil del usuario](documentacion/07_get_profile.png).

### 6.4. Listado de centros

**Método:** `GET /centers`

Devuelve un listado de los centros médicos disponibles. He realizado la petición con el token JWT y sin body.

**Resultado obtenido:** 200 OK.

En la primera consulta aparecen dos centros cargados inicialmente por la API:

```json
[
  {
    "address": "Calle de la Salud, 123, Madrid",
    "name": "Centro de Salud Madrid Norte"
  },
  {
    "address": "Avenida de la Medicina, 456, Madrid",
    "name": "Centro Médico Madrid Sur"
  }
]
```

La respuesta de estos centros contiene los campos `name` y `address`.

Aunque el ejemplo de Swagger incluye el campo `phone`, este no aparece en los dos centros iniciales.

Evidencia: [Listado de centros](documentacion/08_get_centers.png).

### 6.5. Creación de centros

**Método:** `POST /centers`

Permite crear un nuevo centro médico enviando su nombre, dirección y teléfono. He realizado la petición con el token JWT.

Body utilizado:

```json
{
  "name": "Centro de Salud Majadahonda",
  "address": "Calle de Prueba, 10, Majadahonda",
  "phone": "910123456"
}
```

**Resultado obtenido:** 201 Created.

```json
{
  "msg": "Centro creado correctamente"
}
```

Evidencia: [Creación de centro](documentacion/09_post_centers.png).

### 6.6. Creación de citas

**Método:** `POST /date/create`

Permite reservar una cita médica en un centro. El usuario se identifica mediante el token JWT.

Body utilizado:

```json
{
  "center": "Centro de Salud Majadahonda",
  "date": "18/12/2026 10:00:00"
}
```

El formato de fecha utilizado es `DD/MM/YYYY HH:00:00`.

**Resultado obtenido:** 201 Created.

```json
{
  "msg": "Cita creada correctamente"
}
```

Evidencia: [Creación de cita](documentacion/10_post_date_create.png).

### 6.7. Consulta de citas del usuario

**Método:** `GET /date/getByUser`

Devuelve las citas no canceladas del usuario autenticado. No necesita body.

**Resultado obtenido:** 200 OK.

La respuesta es un array de citas con los siguientes campos:

- `cancel`: estado de cancelación (0 cuando la cita está activa).
- `center`: nombre del centro médico.
- `created_at`: fecha y hora de creación de la cita.
- `date`: fecha y hora de la cita.
- `username`: usuario que ha reservado la cita.

Se ha comprobado que aparece la cita creada anteriormente para el 18/12/2026 a las 10:00 en el Centro de Salud Majadahonda.

La respuesta no incluye un campo `id`.

Evidencia: [Consulta de citas del usuario](documentacion/11_get_date_by_user.png).

### 6.8. Consulta de todas las citas

**Método:** `GET /dates`

Devuelve todas las citas no canceladas del sistema, ordenadas por fecha. He realizado la petición con el token JWT y sin body.

**Resultado obtenido:** 200 OK.

La respuesta contiene un array con la cita creada durante las pruebas y los mismos campos que la consulta anterior.

La diferencia respecto a `GET /date/getByUser` es que este endpoint consulta todas las citas activas y no solamente las del usuario autenticado.

Evidencia: [Consulta de todas las citas](documentacion/12_get_dates.png).

### 6.9. Consulta de citas por día

**Método:** `POST /date/getByDay`

Permite consultar las citas correspondientes a un día concreto. He realizado la petición con el token JWT.

Body utilizado:

```json
{
  "day": "18/12/2026"
}
```

**Resultado obtenido:** 200 OK.

La respuesta contiene un array con la cita correspondiente al día seleccionado.

Aunque es una operación de consulta, la API original utiliza POST y recibe la fecha mediante el body. En el frontend se respetará ese método.

Evidencia: [Consulta de citas por día](documentacion/13_post_date_get_by_day.png).

### 6.10. Cancelación de citas

**Método:** `POST /date/delete`

Permite cancelar una cita existente mediante el nombre del centro y la fecha de la cita. He realizado la petición con el token JWT.

Body utilizado:

```json
{
  "center": "Centro de Salud Majadahonda",
  "date": "18/12/2026 10:00:00"
}
```

**Resultado obtenido:** 200 OK.

```json
{
  "msg": "Cita cancelada correctamente"
}
```

Después de cancelar la cita he vuelto a ejecutar `GET /date/getByUser` para comprobar que la operación se había realizado correctamente.

**Resultado de la comprobación:** 200 OK.

```json
[]
```

Esto confirma que el usuario ya no tiene citas activas.

Evidencias:

- [Cancelación de cita](documentacion/14_post_date_delete.png).
- [Comprobación de la cancelación](documentacion/15_comprobacion_cancelacion.png).

## 7. Incidencias durante la exploración

### 7.1. Formato incorrecto de la hora

Al intentar crear una cita a las 10:30:00, la API ha devuelto un error 400 Bad Request indicando que el formato de fecha era incorrecto.

He solucionado el problema cambiando la hora a las 10:00:00 y he obtenido un código 201 Created.

Por este motivo, en el frontend se utilizarán horas en punto, con los minutos y segundos a cero.

### 7.2. Parámetro incorrecto en la consulta por día

Al realizar la petición `POST /date/getByDay` he utilizado inicialmente el campo `date`.

La API ha devuelto un error 400 Bad Request indicando que el parámetro `day` era requerido.

He solucionado el problema cambiando el nombre del campo de `date` a `day` y manteniendo el formato `DD/MM/YYYY`.

Tras el cambio he obtenido un código 200 OK.

## 8. Conclusión de la exploración

Se han probado correctamente los diez endpoints disponibles en la API, de los cuales cuatro utilizan GET y seis utilizan POST.

Se ha comprobado el funcionamiento del registro, inicio de sesión, autenticación JWT, consulta de usuarios, creación de centros y gestión de citas.

Durante las pruebas no ha sido necesario modificar el código original del backend.

La exploración ha permitido conocer los datos necesarios para cada petición y las respuestas que tendrá que gestionar la aplicación desarrollada en React.

## 9. Instalación y ejecución del frontend

Para ejecutar la aplicación es necesario tener Node.js, NPM y el backend Flask en funcionamiento.

Desde la carpeta principal del proyecto:

```bash
cd frontend
npm ci
npm run dev
```

La aplicación estará disponible en:

http://localhost:5173/

Es necesario mantener el backend y el frontend ejecutándose al mismo tiempo.

Para comprobar el código y generar la compilación:

```bash
npm run lint
npm run build
```

## 10. Tecnologías y librerías utilizadas

- HTML5: estructura de la aplicación.
- CSS3: diseño de las páginas y componentes.
- JavaScript: lógica de la aplicación.
- React: creación de componentes y gestión de estados.
- Vite: entorno de desarrollo y compilación.
- NPM: gestión de dependencias.
- Axios: realización de peticiones HTTP.
- React Router DOM: navegación y protección de rutas.
- React Hook Form: gestión y validación de formularios.
- React Toastify: notificaciones de éxito y error.
- Git y GitHub: control de versiones.

Las tres librerías externas utilizadas para cumplir el requisito obligatorio son React Router DOM, React Hook Form y React Toastify.

## 11. Arquitectura del frontend

El código está dividido en diferentes carpetas para separar las responsabilidades de la aplicación.

- layout: cabecera y pie de página.
- pages: páginas de la aplicación.
- components: componentes reutilizables.
- services: funciones que realizan las peticiones a la API.
- utils: funciones auxiliares para el formato de fechas.

El archivo App.jsx gestiona las rutas y el estado de autenticación.

El archivo api.js contiene la configuración de Axios.

Se utiliza un proxy de Vite para redirigir las peticiones desde /api hacia el servidor Flask, situado en el puerto 5001, durante el desarrollo local.

## 12. Autenticación

Al iniciar sesión, Flask devuelve un token JWT que se guarda en sessionStorage.

Este token se envía en la cabecera Authorization de las peticiones protegidas.

Cuando el usuario cierra sesión, el token se elimina de sessionStorage y la aplicación vuelve a la pantalla de inicio de sesión.

Las rutas protegidas requieren que exista un token. La validación del token se realiza en el backend.

## 13. Integración de los endpoints

| Método | Endpoint | Página |
| --- | --- | --- |
| POST | /register | Registro |
| POST | /login | Inicio de sesión |
| GET | /profile | Mi perfil |
| GET | /centers | Centros |
| POST | /centers | Centros |
| POST | /date/create | Mis citas |
| GET | /date/getByUser | Mis citas |
| GET | /dates | Todas las citas |
| POST | /date/getByDay | Todas las citas |
| POST | /date/delete | Mis citas |

Se han integrado los diez endpoints disponibles en la API original sin modificar el backend.

## 14. Funcionalidades de la aplicación

- Registro de usuarios.
- Inicio y cierre de sesión.
- Consulta del perfil.
- Listado de centros médicos.
- Creación de centros médicos.
- Reserva de citas.
- Consulta de citas propias.
- Consulta de todas las citas.
- Búsqueda de citas por fecha.
- Cancelación de citas.

Los datos se obtienen directamente de la API Flask y las operaciones se realizan sobre MongoDB, sin utilizar datos simulados en el frontend.