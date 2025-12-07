import { Router } from 'express';
import { receiveProposal, compareProposals } from '../controllers/proposalController.js';


const router = Router();
router.post('/', receiveProposal);
router.get('/:rfpId/compare', compareProposals);
export default router;