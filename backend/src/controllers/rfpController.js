import { enqueueProcessing } from '../lib/enqueue.js';
import RFP from '../models/RFP.js';


export const createRfp = async (req, res) => {
    try {
        const rfp = await RFP.create({originalText:req.body.text});

        await enqueueProcessing({itemId: rfp._id.toString(), body:req.body.text});
        res.status(201).json({data: rfp._id});
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


export const getRfps = async (req, res) => {
    const rfps = await RFP.find().populate('vendors', 'name email contactInfo');
    res.json({data:rfps});
};