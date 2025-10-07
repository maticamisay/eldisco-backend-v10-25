import { Request, Response } from 'express';
import { Brand } from '../models/Brand';

export const brandController = {
  async getAll(req: Request, res: Response) {
    try {
      const brands = await Brand.find();
      res.json(brands);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener marcas' });
    }
  },

  async getById(req: Request, res: Response) {
    try {
      const brand = await Brand.findById(req.params.id);
      if (!brand) {
        return res.status(404).json({ error: 'Marca no encontrada' });
      }
      res.json(brand);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener marca' });
    }
  },

  async create(req: Request, res: Response) {
    try {
      const brand = new Brand(req.body);
      await brand.save();
      res.status(201).json(brand);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const brand = await Brand.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );
      if (!brand) {
        return res.status(404).json({ error: 'Marca no encontrada' });
      }
      res.json(brand);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  async delete(req: Request, res: Response) {
    try {
      const brand = await Brand.findByIdAndDelete(req.params.id);
      if (!brand) {
        return res.status(404).json({ error: 'Marca no encontrada' });
      }
      res.json({ message: 'Marca eliminada' });
    } catch (error) {
      res.status(500).json({ error: 'Error al eliminar marca' });
    }
  }
};
