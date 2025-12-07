import { Router } from 'express';
import { createVendor, addVendorsToRfp, getAllVendors } from '../controllers/vendorController.js';


const router = Router();
router.post('/', createVendor);
router.get('/', getAllVendors);
router.post('/assign', addVendorsToRfp);
export default router;