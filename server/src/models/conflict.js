import mongoose from 'mongoose'

const conflictSchema=  new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    decisionA: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'decision',
        required: true
    },
    decisionB: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'decision',
        required: true
    },
    conflictType: {
        type: String,
        enum: ["direct","partial","assumption_mismatch"],
        default: "direct"
    },
    explanation: {
        type: String,
        default : ""
    },
    severity: {
        type: String,
        enum : ["low","medium","high"],
        default: "low"
    },
    resolved: {
        type: Boolean,
        default: false
    }
},{
    timestamps: true
})

const conflictModel= mongoose.model("conflict", conflictSchema)

export default conflictModel