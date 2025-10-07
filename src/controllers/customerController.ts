import { Request, Response } from 'express';
import { Customer } from '../models/Customer';

export const customerController = {
  async getAll(req: Request, res: Response) {
    try {
      const customers = await Customer.find();
      res.json(customers);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener clientes' });
    }
  },

  async getById(req: Request, res: Response) {
    try {
      const customer = await Customer.findById(req.params.id);
      if (!customer) return res.status(404).json({ error: 'Cliente no encontrado' });
      res.json(customer);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener cliente' });
    }
  },

  async create(req: Request, res: Response) {
    try {
      const customer = new Customer(req.body);
      await customer.save();
      res.status(201).json(customer);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!customer) return res.status(404).json({ error: 'Cliente no encontrado' });
      res.json(customer);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  async delete(req: Request, res: Response) {
    try {
      const customer = await Customer.findByIdAndDelete(req.params.id);
      if (!customer) return res.status(404).json({ error: 'Cliente no encontrado' });
      res.json({ message: 'Cliente eliminado' });
    } catch (error) {
      res.status(500).json({ error: 'Error al eliminar cliente' });
    }
  }
};
