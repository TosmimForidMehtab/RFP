import mongoose from 'mongoose';


const proposalSchema = new mongoose.Schema({
    rfp: { type: mongoose.Schema.Types.ObjectId, ref: 'RFP', required: true },
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', required: true },
    price: Number,
    aiStatus: {
        type: String,
        enum: ['completed', 'pending', 'failed'],
        default: 'pending'
    },
    deliveryTimeline: String,
    paymentTerms: String,
    warranty: String,
    rawResponse: String,
    score: Number
}, { timestamps: true });


export default mongoose.model('Proposal', proposalSchema);