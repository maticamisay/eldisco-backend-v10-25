import { Request, Response } from 'express';
import { Category } from '../models/Category';

export const categoryController = {
  async getAll(req: Request, res: Response) {
    try {
      const categories = await Category.find();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener categorías' });
    }
  },

  async getById(req: Request, res: Response) {
    try {
      const category = await Category.findById(req.params.id);
      if (!category) {
        return res.status(404).json({ error: 'Categoría no encontrada' });
      }
      res.json(category);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener categoría' });
    }
  },

  async create(req: Request, res: Response) {
    try {
      const category = new Category(req.body);
      await category.save();
      res.status(201).json(category);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const category = await Category.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );
      if (!category) {
        return res.status(404).json({ error: 'Categoría no encontrada' });
      }
      res.json(category);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  async delete(req: Request, res: Response) {
    try {
      const category = await Category.findByIdAndDelete(req.params.id);
      if (!category) {
        return res.status(404).json({ error: 'Categoría no encontrada' });
      }
      res.json({ message: 'Categoría eliminada' });
    } catch (error) {
      res.status(500).json({ error: 'Error al eliminar categoría' });
    }
  }
};
