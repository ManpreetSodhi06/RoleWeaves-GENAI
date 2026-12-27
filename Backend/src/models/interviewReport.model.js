const mongoose = require("mongoose")

const interviewReportSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    resume: {
        type: String,
        required: true
    },

    selfDescription: {
        type: String,
        required: true
    },

    jobDescription: {
        type: String,
        required: true
    },

    matchScore: {
        type: Number
    },

    technicalQuestions: [
        {
            question: String,
            intention: String,
            answer: String
        }
    ],

    behavioralQuestions: [
        {
            question: String,
            intention: String,
            answer: String
        }
    ],

    skillGaps: [
        {
            skill: String,
            severity: {
                type: String,
                enum: ["low", "medium", "high"]
            }
        }
    ],

    preparationPlan: [
        {
            day: Number,
            focus: String,
            tasks: [String]
        }
    ],

    title: {
        type: String,
        required :[true , "Job title is required "]
    }

}, {
    timestamps: true
})

const interviewReportModel = mongoose.model(
    "InterviewReport",
    interviewReportSchema,
    "interviewreports"
)

module.exports = interviewReportModel
