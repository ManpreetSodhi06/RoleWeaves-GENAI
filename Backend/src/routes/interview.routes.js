const express = require("express");

const authMiddleware = require("../middlewares/auth.middleware");
const interviewController = require("../controllers/interview.controller");
const upload = require("../middlewares/file.middleware");

const interviewRouter = express.Router();

// Debug controller exports
console.log("CONTROLLER EXPORTS:", Object.keys(interviewController));
console.log("AUTH:", typeof authMiddleware.authUser);
console.log("GENERATE:", typeof interviewController.generateInterviewReportController);
console.log("GET ALL:", typeof interviewController.getAllInterviewReportByController);
console.log("GET BY ID:", typeof interviewController.getInterviewReportController);
console.log("PDF:", typeof interviewController.generateResumePdfController);

// Generate Interview Report
interviewRouter.post(
    "/",
    authMiddleware.authUser,
    upload.single("resume"),
    interviewController.generateInterviewReportController
);

// Get All Interview Reports
interviewRouter.get(
    "/",
    authMiddleware.authUser,
    interviewController.getAllInterviewReportByController
);

// Get Interview Report By ID
interviewRouter.get(
    "/:interviewID",
    authMiddleware.authUser,
    interviewController.getInterviewReportController
);

// Generate Resume PDF
interviewRouter.post(
    "/resume/pdf/:interviewReportId",
    authMiddleware.authUser,
    interviewController.generateResumePdfController
);

module.exports = interviewRouter;
