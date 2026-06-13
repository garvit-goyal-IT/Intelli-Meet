import mongoose from "mongoose";

const decisionSchema= new mongoose.Schema({
    meetingId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "meeting"
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },

    decisionText: {
        type: String,
        required: true
    },
    decisionReason: {
        type: String,
        required : true
    },
    saidBy: {
        type: String
    },
    transcriptExcerpt: {
        type: String,
        required: true
    },
    rejectedAlternatives: [{
       option: {type: String},
       reason: {type: String}
    }],
    pineconeId: {
        type: String,
        default: ""
    }
},{
    timestamps: true
})

const decisionModel= mongoose.model("decision", decisionSchema)

export default decisionModel