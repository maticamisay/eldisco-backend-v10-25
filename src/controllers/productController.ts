import { Request, Response } from 'express';
import { Product } from '../models/Product';

export const productController = {
  // Obtener todos los productos
  async getAll(req: Request, res: Response) {
    try {
      const products = await Product.find();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener productos' });
    }
  },

  // Obtener producto por ID
  async getById(req: Request, res: Response) {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener producto' });
    }
  },

  // Obtener producto por código interno
  async getByCodigoInterno(req: Request, res: Response) {
    try {
      const product = await Product.findOne({ codigoInterno: req.params.codigo });
      if (!product) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener producto' });
    }
  },

  // Obtener productos activos para ecommerce
  async getActiveForEcommerce(req: Request, res: Response) {
    try {
      const products = await Product.find({ activoEcommerce: true });
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener productos' });
    }
  },

  // Crear producto
  async create(req: Request, res: Response) {
    try {
      const product = new Product(req.body);
      await product.save();
      res.status(201).json(product);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  // Actualizar producto
  async update(req: Request, res: Response) {
    try {
      const product = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );
      if (!product) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }
      res.json(product);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  // Eliminar producto
  async delete(req: Request, res: Response) {
    try {
      const product = await Product.findByIdAndDelete(req.params.id);
      if (!product) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }
      res.json({ message: 'Producto eliminado' });
    } catch (error) {
      res.status(500).json({ error: 'Error al eliminar producto' });
    }
  },

  // Buscar productos
  async search(req: Request, res: Response) {
    try {
      const { query } = req.query;
      if (!query) {
        return res.status(400).json({ error: 'Query requerido' });
      }

      const products = await Product.find({
        $or: [
          { nombre: { $regex: query, $options: 'i' } },
          { codigoInterno: { $regex: query, $options: 'i' } },
          { codigosBarras: { $in: [query] } }
        ]
      });

      res.json(products);
    } catch (error) {
      res.status(500).json({ error: 'Error al buscar productos' });
    }
  }
};
