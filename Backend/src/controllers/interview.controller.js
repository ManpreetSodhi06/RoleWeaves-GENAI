const mongoose = require("mongoose");
const { PDFParse } = require("pdf-parse");

const {
    generateInterviewReport,
    generateResumePdf
} = require("../services/ai.service");

const interviewReportModel = require("../models/interviewReport.model");

// Generate Interview Report
async function generateInterviewReportController(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a resume PDF."
            });
        }

        const parser = new PDFParse({
            data: req.file.buffer
        });

        const result = await parser.getText();
        const resumeContent = result.text;

        await parser.destroy();

        const { selfDescription, jobDescription } = req.body;

        const report = await generateInterviewReport({
            resume: resumeContent,
            selfDescription,
            jobDescription
        });

        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeContent,
            selfDescription,
            jobDescription,
            matchScore: report.matchScore,
            technicalQuestions: report.technicalQuestions,
            behavioralQuestions: report.behavioralQuestions,
            skillGaps: report.skillGaps,
            preparationPlan: report.preparationPlan,
            title: report.title
        });

        console.log("REPORT SAVED:", interviewReport._id);
        console.log("REPORT OWNER:", interviewReport.user);

        return res.status(201).json({
            message: "Interview report generated successfully",
            interviewReport
        });

    } catch (error) {
        console.error("INTERVIEW REPORT ERROR:", error);

        return res.status(500).json({
            message: error.message
        });
    }
}

// Get Interview Report By ID
async function getInterviewReportController(req, res) {
    try {
        const { interviewID } = req.params;

        if (!mongoose.Types.ObjectId.isValid(interviewID)) {
            return res.status(400).json({
                message: "Invalid interview report ID."
            });
        }

        const interviewReport = await interviewReportModel.findOne({
            _id: interviewID,
            user: req.user.id
        });

        if (!interviewReport) {
            return res.status(404).json({
                message: "Interview report not found"
            });
        }

        return res.status(200).json({
            message: "Interview report fetched successfully",
            interviewReport
        });

    } catch (error) {
        console.error("GET REPORT ERROR:", error);

        return res.status(500).json({
            message: error.message
        });
    }
}

// Get All Interview Reports
async function getAllInterviewReportByController(req, res) {
    try {
        const interviewReports = await interviewReportModel
            .find({ user: req.user.id })
            .sort({ createdAt: -1 })
            .select(
                "-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan"
            );

        return res.status(200).json({
            message: "Interview reports fetched successfully",
            interviewReports
        });

    } catch (error) {
        console.error("GET ALL REPORTS ERROR:", error);

        return res.status(500).json({
            message: error.message
        });
    }
}

// Generate Resume PDF
async function generateResumePdfController(req, res) {
    try {
        const { interviewReportId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(interviewReportId)) {
            return res.status(400).json({
                message: "Invalid interview report ID."
            });
        }

        // Find report using ID only for debugging
        const reportById = await interviewReportModel.findById(
            interviewReportId
        );

        console.log("--------------------------------");
        console.log("REQUESTED REPORT ID:", interviewReportId);
        console.log("AUTHENTICATED USER ID:", req.user.id);
        console.log("REPORT FOUND:", !!reportById);
        console.log(
            "REPORT OWNER ID:",
            reportById?.user?.toString()
        );
        console.log("--------------------------------");

        // Verify report belongs to authenticated user
        const interviewReport = await interviewReportModel.findOne({
            _id: interviewReportId,
            user: req.user.id
        });

        if (!interviewReport) {
            return res.status(404).json({
                message: "Interview report not found or does not belong to this user."
            });
        }

        const pdfBuffer = await generateResumePdf({
            resume: interviewReport.resume,
            selfDescription: interviewReport.selfDescription,
            jobDescription: interviewReport.jobDescription
        });

        res.setHeader("Content-Type", "application/pdf");

        res.setHeader(
            "Content-Disposition",
            "attachment; filename=resume.pdf"
        );

        return res.send(pdfBuffer);

    } catch (error) {
        console.error("GENERATE RESUME PDF ERROR:", error);

        return res.status(500).json({
            message: error.message
        });
    }
}

// Export Controllers
module.exports = {
    generateInterviewReportController,
    getInterviewReportController,
    getAllInterviewReportByController,
    generateResumePdfController
};
