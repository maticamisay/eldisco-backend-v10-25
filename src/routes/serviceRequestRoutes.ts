import { Router } from 'express';
import { serviceRequestController } from '../controllers/serviceRequestController';

const router = Router();

router.get('/', serviceRequestController.getAll);
router.get('/:id', serviceRequestController.getById);
router.post('/', serviceRequestController.create);
router.put('/:id', serviceRequestController.update);
router.delete('/:id', serviceRequestController.delete);

export default router;
