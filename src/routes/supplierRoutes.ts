import { Router } from 'express';
import { supplierController } from '../controllers/supplierController';

const router = Router();

router.get('/', supplierController.getAll);
router.get('/:id', supplierController.getById);
router.post('/', supplierController.create);
router.put('/:id', supplierController.update);
router.delete('/:id', supplierController.delete);

export default router;
