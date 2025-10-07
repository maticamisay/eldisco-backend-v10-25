import { Request, Response } from 'express';
import { ServiceRequest } from '../models/ServiceRequest';

export const serviceRequestController = {
  async getAll(req: Request, res: Response) {
    try {
      const serviceRequests = await ServiceRequest.find();
      res.json(serviceRequests);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener solicitudes de servicio' });
    }
  },

  async getById(req: Request, res: Response) {
    try {
      const serviceRequest = await ServiceRequest.findById(req.params.id);
      if (!serviceRequest) return res.status(404).json({ error: 'Solicitud no encontrada' });
      res.json(serviceRequest);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener solicitud' });
    }
  },

  async create(req: Request, res: Response) {
    try {
      const serviceRequest = new ServiceRequest(req.body);
      await serviceRequest.save();
      res.status(201).json(serviceRequest);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const serviceRequest = await ServiceRequest.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!serviceRequest) return res.status(404).json({ error: 'Solicitud no encontrada' });
      res.json(serviceRequest);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  async delete(req: Request, res: Response) {
    try {
      const serviceRequest = await ServiceRequest.findByIdAndDelete(req.params.id);
      if (!serviceRequest) return res.status(404).json({ error: 'Solicitud no encontrada' });
      res.json({ message: 'Solicitud eliminada' });
    } catch (error) {
      res.status(500).json({ error: 'Error al eliminar solicitud' });
    }
  }
};
