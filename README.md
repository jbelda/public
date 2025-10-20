# NestJS API Proxy

Esta aplicación NestJS actúa como un proxy para una API PHP, proporcionando endpoints de autenticación y gestión de usuarios.

## 🚀 Configuración

### Requisitos previos

- Node.js (versión 18 o superior)
- npm o yarn
- API PHP funcionando en `http://localhost:8000`

### Instalación

1. **Instalar dependencias:**
```bash
npm install
```

2. **Configurar variables de entorno:**
Crear un archivo `.env` en la raíz del proyecto con la siguiente configuración:

```env
API_REMOTE=http://localhost:8000/api
```

### Variables de entorno

| Variable | Descripción | Valor por defecto |
|----------|-------------|-------------------|
| `API_REMOTE` | URL base de la API PHP | `http://localhost:8000/api` |

**Importante:** 
- El archivo `.env` debe estar en la raíz del proyecto
- La variable `API_REMOTE` debe apuntar a la URL base de tu API PHP
- No incluir `/api` al final si tu API PHP ya lo incluye en sus rutas

### Ejecutar la aplicación

```bash
# Desarrollo
npm run start:dev

# Producción
npm run start:prod
```

La aplicación estará disponible en `http://localhost:3000`

## 📋 Endpoints disponibles

### Autenticación (`/auth`)

- `POST /auth/login` - Iniciar sesión
- `POST /auth/logout` - Cerrar sesión
- `GET /auth/verify` - Verificar token
- `POST /auth/refresh` - Renovar token

### Usuarios (`/usuarios`)

- `GET /usuarios` - Listar usuarios
- `GET /usuarios/saldo` - Obtener saldo del usuario
- `GET /usuarios/:id` - Obtener usuario por ID
- `POST /usuarios` - Crear usuario
- `PUT /usuarios/:id` - Actualizar usuario
- `DELETE /usuarios/:id` - Eliminar usuario
- `POST /usuarios/recargar` - Recargar saldo
- `POST /usuarios/pagar` - Realizar pago
- `POST /usuarios/confirmar-pago` - Confirmar pago

## 🔧 Configuración CORS

La aplicación está configurada para permitir requests desde cualquier origen localhost. Si necesitas configurar orígenes específicos, modifica el archivo `src/main.ts`:

```typescript
app.enableCors({
  origin: true, // Permite todos los orígenes de localhost
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
});
```

## 📁 Estructura del proyecto

```
src/
├── app.module.ts          # Módulo principal
├── main.ts               # Punto de entrada
├── controllers/          # Controladores
│   ├── auth.controller.ts
│   └── user.controller.ts
├── services/            # Servicios
│   ├── auth.service.ts
│   └── user.service.ts
└── models/              # Modelos/DTOs
    ├── usuario.model.ts
    ├── wallet.model.ts
    ├── recarga.model.ts
    └── login.model.ts
```

## 🔐 Autenticación

Todos los endpoints que requieren autenticación deben incluir el token en el header `Authorization`:

```
Authorization: Bearer tu-token-jwt
```

## 🐛 Solución de problemas

### Error "Token not provided"
- Verificar que el token se esté enviando en el header `Authorization`
- Asegurarse de que el token tenga el formato `Bearer token`

### Error 503 "Error de conexión con el servidor"
- Verificar que la API PHP esté funcionando en `http://localhost:8000`
- Comprobar la configuración de `API_REMOTE` en el archivo `.env`

### Error CORS
- Verificar que el origen del frontend esté permitido en la configuración CORS
- Para desarrollo local, la configuración actual permite todos los orígenes localhost

## 📝 Notas importantes

- Esta aplicación actúa como un proxy, todas las operaciones se realizan en la API PHP
- Los tokens JWT son manejados por la API PHP
- La aplicación no almacena datos, solo redirige las peticiones