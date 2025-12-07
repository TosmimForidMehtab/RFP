import mongoose from 'mongoose';


const requirementSchema = new mongoose.Schema({
    item: String,
    quantity: Number,
    specs: String
});


const rfpSchema = new mongoose.Schema({
    title: String,
    description: String,
    originalText: String,
    aiStatus: {
        type: String,
        enum: ['completed', 'pending', 'failed'],
        default: 'pending'
    },
    totalBudget: Number,
    deliveryTimeline: String,
    paymentTerms: String,
    warranty: String,
    requirements: [requirementSchema],
    vendors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Vendor' }]
}, { timestamps: true });


export default mongoose.model('RFP', rfpSchema);