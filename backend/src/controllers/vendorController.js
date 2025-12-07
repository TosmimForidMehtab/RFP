import Vendor from '../models/Vendor.js';
import RFP from '../models/RFP.js';
import { enqueueProcessing } from '../lib/enqueue.js';


export const createVendor = async (req, res) => {
    const {name, email, contactInfo = ''} = req.body;
    const vendor = await Vendor.create({
        name,
        email,
        contactInfo
    });
    res.status(201).json({data:vendor._id});
};

export const getAllVendors = async(req, res) => {
    const vendors = await Vendor.find({});
    res.status(200).json({data:vendors});
}


export const addVendorsToRfp = async (req, res) => {
    const { rfpId, vendorIds } = req.body;
    const rfp = await RFP.findByIdAndUpdate(
        rfpId,
        { vendors: vendorIds },
        { new: true }
    ).populate('vendors');


    for (const v of rfp.vendors) {
        await enqueueProcessing({
            sendEmail: true,
            to: v.email,
            body: rfp
        })
    }


    res.json({ message: 'RFP sent to vendors' });
};