import mongoose from 'mongoose'


const assumptionSchema= new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    assumptionText: {
        type: String,
        required: true
    },
    
    decision: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'decision',
        required: true
    },
    madeBy: {
        type: String,
        required: true
    },
    verificationStatus: {
        type: String,
        enum: ["unverified", "contradicted", "confirmed"],
        default: "unverified"
    },
    verifiedInMeeting: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'meeting',
    }
},{
    timestamps: true
})


const assumptionModel=mongoose.model('assumption',assumptionSchema)

export default assumptionModel