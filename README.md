# Plataforma de Eventos e Inscripciones (`proyecto-eventos`)

## Temática elegida
API REST modular y escalable orientada a una **Plataforma de Eventos e Inscripciones**, preparada para gestionar eventos, usuarios, sesiones, autenticación, cupos e inscripciones en entregas posteriores.

---

## Tecnologías
- **Node.js** (Módulos ESM `import`/`export`)
- **Express.js**
- **Mongoose** (modelos base)
- **Dotenv** (variables de entorno)

---

## Instalación

1. Clonar el repositorio e ingresar a la carpeta del proyecto:
```bash
git clone <url-del-repositorio>
cd proyecto-eventos
```

2. Instalar las dependencias:
```bash
npm install
```

---

## Configuración de variables de entorno

Crear un archivo `.env` en la raíz del proyecto tomando como base el archivo `.env.example`:

```env
PORT=8080
NODE_ENV=development
MONGO_URL=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/<base_de_datos>?retryWrites=true&w=majority
JWT_SECRET=tu_secreto_jwt_seguro
```

| Variable | Descripción |
| :--- | :--- |
| `PORT` | Puerto en el que escucha el servidor Express (por defecto `8080`). |
| `NODE_ENV` | Entorno de ejecución (`development`, `production`). |
| `MONGO_URL` | Cadena de conexión a MongoDB. |
| `JWT_SECRET` | Clave secreta para futura firma de tokens JWT. |

---

## Cómo ejecutar

- **Modo producción:**
```bash
npm start
```

- **Modo desarrollo (con recarga automática):**
```bash
npm run dev
```

---

## Estructura de carpetas

```text
proyecto-eventos/
├── src/
│   ├── app.js                     # Configura Express (NO levanta el servidor)
│   ├── server.js                  # Levanta el servidor HTTP en el puerto configurado
│   ├── config/
│   │   └── env.config.js          # Carga y exporta variables de entorno con dotenv
│   ├── routes/
│   │   ├── events.router.js       # Rutas del recurso events
│   │   └── sessions.router.js     # Rutas iniciales del recurso sessions
│   ├── controllers/
│   │   ├── events.controller.js   # Controlador de events
│   │   └── sessions.controller.js # Controlador inicial de sessions
│   ├── services/                  # Capa de lógica de negocio
│   ├── repositories/              # Capa de repositorios
│   ├── dao/                       # Capa de acceso a datos
│   ├── models/
│   │   ├── User.js                # Modelo base de usuario
│   │   └── Event.js               # Modelo base de evento
│   ├── middlewares/               # Middlewares personalizados
│   └── utils/                     # Utilidades compartidas
├── .env.example                   # Plantilla de variables de entorno
├── .gitignore                     # Excluye .env y node_modules
├── package.json                   # Dependencias y scripts ESM
└── README.md                      # Documentación del proyecto
```

---

## Rutas disponibles

| Método | Ruta | Descripción | Respuesta ejemplo |
| :---: | :--- | :--- | :--- |
| `GET` | `/api/health` | Verifica que el servidor está activo. | `{ "status": "ok", "message": "Servidor activo" }` |
| `GET` | `/api/events` | Estructura base de consulta de eventos. | `{ "status": "success", "payload": [] }` |
| `GET` | `/api/sessions` | Estructura inicial del recurso de sesiones. | `{ "status": "success", "message": "Estructura inicial de sesiones operativa" }` |
