import RFP from "../models/RFP.js"
import Proposal from "../models/Proposal.js";

export const updateRfp = async(id, data) => {
    try {
        await RFP.findByIdAndUpdate(
            id, data
        );
    } catch (error) {
        console.log("Failed updating RFP", error);
        throw error;
    }
}

export const updateProposal = async(id, data) => {
    try {
        await Proposal.findByIdAndUpdate(
            id, data
        );
    } catch (error) {
        console.log("Failed updating Proposal", error);
        throw error;
    }
}