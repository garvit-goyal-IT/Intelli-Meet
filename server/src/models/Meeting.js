import mongoose from "mongoose";

const meetingSchema= new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    membersAttended:[ {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    }],

    speakers: [{
        label: String,        // "Speaker A" or "Alice"
        segments: [String]    // what they said
    }],

    dateTime: {
        type: Date,
        required: true
    },
    audioFileUrl: {
        type: String,
        default: ""
    },
    transcript: {
        type: String,
        default: ""
    },
    summary: {
        type: String
    },
    status:{
        type: String,
        enum: ["pending","uploaded", "transcribing", "processing", "done"],
        default: "pending"
    }
},{
    timestamps: true 
})

const meetingModel= mongoose.model("meeting", meetingSchema)

export default meetingModel