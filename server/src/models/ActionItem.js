import mongoose from "mongoose";

const actionItemSchema= new mongoose.Schema({
    meetingId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'meeting'
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    taskDescription: {
        type: String,
        required: true
    },
    deadline: {
        type: Date,
    },
    status: {
        type: String,
        enum: ["pending","completed","overdue"],
        default: "pending"
    },
    completedAt: {
        type: String
    }
},{
    timestamps: true
})

const actionItemModel= mongoose.model("actionItem", actionItemSchema)

export default actionItemModel