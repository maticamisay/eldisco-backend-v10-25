# El Disco API Server

Servidor API REST para la gestión de productos, clientes, proveedores, marcas, categorías y solicitudes de servicio de El Disco.

## 🚀 Características

- API RESTful completa para todos los recursos
- Modelos MongoDB con Mongoose
- TypeScript para type safety
- CORS habilitado para integración con múltiples frontends
- Validaciones en modelos
- Búsqueda de productos por nombre, código interno y código de barras

## 📋 Requisitos previos

- Node.js >= 16.0.0
- MongoDB instalado y corriendo
- npm o yarn

## 🔧 Instalación

1. Clonar o ubicarse en el directorio del proyecto:
```bash
cd eldisco-api-server
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno:
```bash
cp .env.example .env
```

Editar el archivo `.env` con tus configuraciones:
```env
MONGODB_URI=mongodb://localhost:27017/eldisco
PORT=3001
NODE_ENV=development
```

## 🏃 Ejecución

### Modo desarrollo (con hot-reload):
```bash
npm run dev
```

### Compilar TypeScript:
```bash
npm run build
```

### Modo producción:
```bash
npm run build
npm start
```

## 📚 Endpoints de la API

### Health Check
```
GET /health
```
Respuesta: `{ "status": "ok", "message": "El Disco API Server" }`

### Productos
```
GET    /api/products                    - Obtener todos los productos
GET    /api/products/:id                - Obtener producto por ID
GET    /api/products/codigo/:codigo     - Obtener producto por código interno
GET    /api/products/search?query=...   - Buscar productos
GET    /api/products/ecommerce/active   - Obtener productos activos para ecommerce
POST   /api/products                    - Crear producto
PUT    /api/products/:id                - Actualizar producto
DELETE /api/products/:id                - Eliminar producto
```

### Categorías
```
GET    /api/categories       - Obtener todas las categorías
GET    /api/categories/:id   - Obtener categoría por ID
POST   /api/categories       - Crear categoría
PUT    /api/categories/:id   - Actualizar categoría
DELETE /api/categories/:id   - Eliminar categoría
```

### Marcas
```
GET    /api/brands       - Obtener todas las marcas
GET    /api/brands/:id   - Obtener marca por ID
POST   /api/brands       - Crear marca
PUT    /api/brands/:id   - Actualizar marca
DELETE /api/brands/:id   - Eliminar marca
```

### Clientes
```
GET    /api/customers       - Obtener todos los clientes
GET    /api/customers/:id   - Obtener cliente por ID
POST   /api/customers       - Crear cliente
PUT    /api/customers/:id   - Actualizar cliente
DELETE /api/customers/:id   - Eliminar cliente
```

### Proveedores
```
GET    /api/suppliers       - Obtener todos los proveedores
GET    /api/suppliers/:id   - Obtener proveedor por ID
POST   /api/suppliers       - Crear proveedor
PUT    /api/suppliers/:id   - Actualizar proveedor
DELETE /api/suppliers/:id   - Eliminar proveedor
```

### Solicitudes de Servicio
```
GET    /api/service-requests       - Obtener todas las solicitudes
GET    /api/service-requests/:id   - Obtener solicitud por ID
POST   /api/service-requests       - Crear solicitud
PUT    /api/service-requests/:id   - Actualizar solicitud
DELETE /api/service-requests/:id   - Eliminar solicitud
```

## 🔌 Integración con otros proyectos

### Ejemplo de uso desde eldisco-ecommerce o eldisco-management

```typescript
// Configuración de Axios
import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Obtener productos activos para ecommerce
const getActiveProducts = async () => {
  const response = await api.get('/products/ecommerce/active');
  return response.data;
};

// Crear un nuevo producto
const createProduct = async (productData) => {
  const response = await api.post('/products', productData);
  return response.data;
};

// Buscar productos
const searchProducts = async (query) => {
  const response = await api.get(`/products/search?query=${query}`);
  return response.data;
};
```

## 🗂️ Estructura del proyecto

```
eldisco-api-server/
├── src/
│   ├── config/
│   │   └── database.ts       # Configuración de MongoDB
│   ├── controllers/
│   │   ├── productController.ts
│   │   ├── categoryController.ts
│   │   ├── brandController.ts
│   │   ├── customerController.ts
│   │   ├── supplierController.ts
│   │   └── serviceRequestController.ts
│   ├── models/               # Modelos de Mongoose
│   │   ├── Product.ts
│   │   ├── Category.ts
│   │   ├── Brand.ts
│   │   ├── Customer.ts
│   │   ├── Supplier.ts
│   │   └── ServiceRequest.ts
│   ├── routes/               # Rutas de la API
│   │   ├── productRoutes.ts
│   │   ├── categoryRoutes.ts
│   │   ├── brandRoutes.ts
│   │   ├── customerRoutes.ts
│   │   ├── supplierRoutes.ts
│   │   └── serviceRequestRoutes.ts
│   ├── types/
│   │   └── index.ts          # Tipos TypeScript
│   └── app.ts                # Aplicación principal
├── .env.example              # Ejemplo de variables de entorno
├── .gitignore
├── tsconfig.json
├── nodemon.json
├── package.json
└── README.md
```

## 🛠️ Modelos de datos principales

### Product (Producto)
- nombre
- codigoInterno (generado automáticamente)
- codigosBarras (array)
- marcaId
- precio
- iva
- proveedorId
- categoriaId
- subcategoriaIds
- especificaciones
- imagenes
- stock
- umbralStockBajo
- activoEcommerce

### Customer (Cliente)
- razonSocial
- tipoDocumento
- numeroDocumento
- direccion
- condicionIva
- telefono

### ServiceRequest (Solicitud de servicio)
- ticketId
- customerName
- customerPhone
- issueDescription
- priority
- status
- services
- payments
- comments

## 📝 Notas

- Todos los endpoints devuelven respuestas en formato JSON
- Los errores incluyen mensajes descriptivos
- Los modelos incluyen timestamps automáticos (createdAt, updatedAt)
- Las validaciones se ejecutan en el nivel de modelo de Mongoose

## 🔐 Seguridad

Para producción, considera implementar:
- Autenticación JWT
- Rate limiting
- Validación de entrada más estricta
- HTTPS
- Variables de entorno seguras

## 📄 Licencia

MIT
