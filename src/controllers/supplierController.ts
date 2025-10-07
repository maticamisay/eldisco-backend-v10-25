import { Request, Response } from 'express';
import { Supplier } from '../models/Supplier';

export const supplierController = {
  async getAll(req: Request, res: Response) {
    try {
      const suppliers = await Supplier.find();
      res.json(suppliers);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener proveedores' });
    }
  },

  async getById(req: Request, res: Response) {
    try {
      const supplier = await Supplier.findById(req.params.id);
      if (!supplier) return res.status(404).json({ error: 'Proveedor no encontrado' });
      res.json(supplier);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener proveedor' });
    }
  },

  async create(req: Request, res: Response) {
    try {
      const supplier = new Supplier(req.body);
      await supplier.save();
      res.status(201).json(supplier);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const supplier = await Supplier.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!supplier) return res.status(404).json({ error: 'Proveedor no encontrado' });
      res.json(supplier);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  async delete(req: Request, res: Response) {
    try {
      const supplier = await Supplier.findByIdAndDelete(req.params.id);
      if (!supplier) return res.status(404).json({ error: 'Proveedor no encontrado' });
      res.json({ message: 'Proveedor eliminado' });
    } catch (error) {
      res.status(500).json({ error: 'Error al eliminar proveedor' });
    }
  }
};
