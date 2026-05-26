import mongoose from "mongoose";

const decisionSchema= new mongoose.Schema({
    meetingId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "meeting"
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
    embeddings: [{
        type: Number,
    }]
},{
    timestamps: true
})

const decisionModel= mongoose.model("decision", decisionSchema)

export default decisionModel