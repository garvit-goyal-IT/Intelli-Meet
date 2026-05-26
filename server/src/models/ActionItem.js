import mongoose from "mongoose";

const actionItemSchema= new mongoose.Schema({
    meetingId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'meeting'
    },
    ownedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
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
    }
},{
    timestamps: true
})

const actionItemModel= mongoose.model("actionItem", actionItemSchema)

export default actionItemModel