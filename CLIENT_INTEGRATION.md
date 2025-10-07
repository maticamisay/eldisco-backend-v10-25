# Guía de Integración para Proyectos Cliente

Esta guía explica cómo integrar el servidor API con los proyectos `eldisco-ecommerce` y `eldisco-management`.

## 📦 Instalación en proyecto cliente

### 1. Instalar Axios (si no está instalado)

```bash
npm install axios
```

## 🔌 Configuración

### Crear servicio API (ejemplo para React/Next.js)

Crea un archivo `src/services/api.ts` (o `lib/api.ts` en Next.js):

```typescript
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejar errores globalmente
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;
```

### Variables de entorno

Crea o actualiza tu archivo `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## 📚 Servicios específicos por recurso

### Servicio de Productos

```typescript
// src/services/productService.ts
import api from './api';

export const productService = {
  // Obtener todos los productos
  getAll: async () => {
    const response = await api.get('/products');
    return response.data;
  },

  // Obtener productos activos para ecommerce
  getActiveForEcommerce: async () => {
    const response = await api.get('/products/ecommerce/active');
    return response.data;
  },

  // Obtener producto por ID
  getById: async (id: string) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  // Obtener por código interno
  getByCodigoInterno: async (codigo: string) => {
    const response = await api.get(`/products/codigo/${codigo}`);
    return response.data;
  },

  // Buscar productos
  search: async (query: string) => {
    const response = await api.get('/products/search', {
      params: { query }
    });
    return response.data;
  },

  // Crear producto
  create: async (productData: any) => {
    const response = await api.post('/products', productData);
    return response.data;
  },

  // Actualizar producto
  update: async (id: string, productData: any) => {
    const response = await api.put(`/products/${id}`, productData);
    return response.data;
  },

  // Eliminar producto
  delete: async (id: string) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },
};
```

### Servicio de Categorías

```typescript
// src/services/categoryService.ts
import api from './api';

export const categoryService = {
  getAll: async () => {
    const response = await api.get('/categories');
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get(`/categories/${id}`);
    return response.data;
  },

  create: async (data: any) => {
    const response = await api.post('/categories', data);
    return response.data;
  },

  update: async (id: string, data: any) => {
    const response = await api.put(`/categories/${id}`, data);
    return response.data;
  },

  delete: async (id: string) => {
    const response = await api.delete(`/categories/${id}`);
    return response.data;
  },
};
```

### Servicio de Clientes

```typescript
// src/services/customerService.ts
import api from './api';

export const customerService = {
  getAll: async () => {
    const response = await api.get('/customers');
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get(`/customers/${id}`);
    return response.data;
  },

  create: async (data: any) => {
    const response = await api.post('/customers', data);
    return response.data;
  },

  update: async (id: string, data: any) => {
    const response = await api.put(`/customers/${id}`, data);
    return response.data;
  },

  delete: async (id: string) => {
    const response = await api.delete(`/customers/${id}`);
    return response.data;
  },
};
```

## 🎯 Ejemplos de uso en componentes

### Ejemplo con React Hook

```typescript
// components/ProductList.tsx
import { useEffect, useState } from 'react';
import { productService } from '@/services/productService';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getAll();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Cargando...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {products.map((product) => (
        <div key={product._id}>
          <h3>{product.nombre}</h3>
          <p>Precio: ${product.precio}</p>
        </div>
      ))}
    </div>
  );
}
```

### Ejemplo con Server Component (Next.js 13+)

```typescript
// app/products/page.tsx
import { productService } from '@/services/productService';

export default async function ProductsPage() {
  const products = await productService.getActiveForEcommerce();

  return (
    <div>
      <h1>Productos</h1>
      {products.map((product) => (
        <div key={product._id}>
          <h3>{product.nombre}</h3>
          <p>Precio: ${product.precio}</p>
        </div>
      ))}
    </div>
  );
}
```

### Búsqueda de productos

```typescript
// components/ProductSearch.tsx
import { useState } from 'react';
import { productService } from '@/services/productService';

export default function ProductSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    if (!query.trim()) return;

    try {
      const data = await productService.search(query);
      setResults(data);
    } catch (error) {
      console.error('Error en búsqueda:', error);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar productos..."
      />
      <button onClick={handleSearch}>Buscar</button>

      <div>
        {results.map((product) => (
          <div key={product._id}>{product.nombre}</div>
        ))}
      </div>
    </div>
  );
}
```

## 🔄 Manejo de estados con React Query (Opcional)

Si quieres un manejo más robusto de cache y estados:

```bash
npm install @tanstack/react-query
```

```typescript
// hooks/useProducts.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productService } from '@/services/productService';

export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: productService.getAll,
  });
};

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productService.getById(id),
    enabled: !!id,
  });
};

export const useCreateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: productService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
};
```

## 🚦 Consideraciones importantes

1. **CORS**: Asegúrate de que el servidor API tenga CORS configurado correctamente
2. **Variables de entorno**: No expongas URLs de producción en el código
3. **Manejo de errores**: Implementa manejo de errores robusto
4. **Loading states**: Siempre muestra estados de carga
5. **Validación**: Valida datos antes de enviarlos al servidor

## 🔐 Autenticación (para implementación futura)

Si agregas autenticación JWT al servidor:

```typescript
// src/services/api.ts
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
});

// Interceptor para agregar token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);
```

## 📱 Ejemplo completo de arquitectura recomendada

```
src/
├── services/
│   ├── api.ts                 # Cliente base de Axios
│   ├── productService.ts
│   ├── categoryService.ts
│   ├── customerService.ts
│   └── ...
├── hooks/                     # (Opcional con React Query)
│   ├── useProducts.ts
│   ├── useCategories.ts
│   └── ...
├── types/
│   └── api.ts                 # Tipos para las respuestas de la API
└── components/
    └── ...
```
