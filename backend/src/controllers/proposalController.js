import { enqueueProcessing } from '../lib/enqueue.js';
import Proposal from '../models/Proposal.js';


export const receiveProposal = async (req, res) => {
    const { rfpId, vendorId, emailBody } = req.body;
    const proposal = await Proposal.create({
        rfp: rfpId,
        vendor: vendorId
    });
    await enqueueProcessing({ itemId: proposal._id.toString(), body: emailBody, itemType: 'proposal' })
    res.status(201).json({data: proposal._id});
};


export const compareProposals = async (req, res) => {
    const { rfpId } = req.params;

    const proposals = await Proposal.find({ rfp: rfpId })
        .populate('vendor', 'name email');

    // Filter out trash: AI not done, missing or zero score
    const validProposals = proposals.filter(p =>
        p.aiStatus === 'completed' &&
        typeof p.score === 'number' &&
        !isNaN(p.score)
    );

    if (!validProposals.length) {
        return res.status(400).json({
            message: "No valid proposals with completed AI evaluation"
        });
    }

    validProposals.sort((a, b) => b.score - a.score);
    const winner = validProposals[0];

    res.json({
        proposals: validProposals,
        winner
    });
};
