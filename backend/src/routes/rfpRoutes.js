import { Router } from 'express';
import { createRfp, getRfps } from '../controllers/rfpController.js';


const router = Router();
router.post('/', createRfp);
router.get('/', getRfps);
export default router;