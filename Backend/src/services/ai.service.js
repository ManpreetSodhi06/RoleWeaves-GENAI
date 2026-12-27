
const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const { zodToJsonSchema } = require("zod-to-json-schema");
const puppeteer = require("puppeteer");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});

// Interview Report Schema
const interviewReportSchema = z.object({
    matchScore: z.number(),

    technicalQuestions: z.array(z.object({
        question: z.string(),
        intention: z.string(),
        answer: z.string()
    })),

    behavioralQuestions: z.array(z.object({
        question: z.string(),
        intention: z.string(),
        answer: z.string()
    })),

    skillGaps: z.array(z.object({
        skill: z.string(),
        severity: z.enum(["low", "medium", "high"])
    })),

    preparationPlan: z.array(z.object({
        day: z.number(),
        focus: z.string(),
        tasks: z.array(z.string())
    })),

    title: z.string()
});

// Convert values to strings
function toText(value) {
    if (typeof value === "string") return value;
    if (value === undefined || value === null) return "";
    return JSON.stringify(value);
}

// Normalize Questions
function normalizeQuestions(items) {
    if (!Array.isArray(items)) return [];

    return items.map(item => {
        if (typeof item === "object" && item !== null) {
            return {
                question: toText(item.question),
                intention: toText(item.intention),
                answer: toText(item.answer)
            };
        }

        return {
            question: toText(item),
            intention: "Assess the candidate's understanding.",
            answer: "Explain the concept with a relevant example."
        };
    });
}

// Normalize Skill Gaps
function normalizeSkillGaps(items) {
    if (!Array.isArray(items)) return [];

    return items.map(item => {
        if (typeof item === "object" && item !== null) {
            const severity = ["low", "medium", "high"].includes(item.severity)
                ? item.severity
                : "medium";

            return {
                skill: toText(item.skill),
                severity
            };
        }

        return {
            skill: toText(item),
            severity: "medium"
        };
    });
}

// Normalize Preparation Plan
function normalizePreparationPlan(items) {
    if (!Array.isArray(items)) return [];

    const objects = items.filter(
        item =>
            typeof item === "object" &&
            item !== null &&
            !Array.isArray(item)
    );

    if (objects.length > 0) {
        return objects.map((item, index) => ({
            day: Number(item.day) || index + 1,
            focus: toText(item.focus),
            tasks: Array.isArray(item.tasks)
                ? item.tasks.map(toText)
                : [toText(item.tasks)]
        }));
    }

    const values = items.map(toText).filter(Boolean);

    const chunkSize = Math.ceil(values.length / 7);

    const chunks = Array.from({ length: 7 }, (_, index) =>
        values.slice(
            index * chunkSize,
            (index + 1) * chunkSize
        )
    );

    return chunks.map((tasks, index) => ({
        day: index + 1,
        focus: `Preparation Day ${index + 1}`,
        tasks: tasks.length
            ? tasks
            : ["Revise relevant concepts and practice interview questions."]
    }));
}

// Generate Interview Report
async function generateInterviewReport({
    resume,
    selfDescription,
    jobDescription
}) {
    const prompt = `
Generate a complete interview report.

Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}

Return JSON containing:
- matchScore: number from 0 to 100
- technicalQuestions: 4 question objects
- behavioralQuestions: 2 question objects
- skillGaps: 4 skill objects
- preparationPlan: 7 day objects
- title: job title

Question objects contain question, intention, answer.
Skill objects contain skill, severity.
Day objects contain day, focus, tasks (array of strings).
`;

    const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: prompt,
        config: {
            responseMimeType: "application/json"
        }
    });

    const report = JSON.parse(response.text);

    const normalizedReport = {
        matchScore: Number(report.matchScore) || 0,
        technicalQuestions: normalizeQuestions(report.technicalQuestions),
        behavioralQuestions: normalizeQuestions(report.behavioralQuestions),
        skillGaps: normalizeSkillGaps(report.skillGaps),
        preparationPlan: normalizePreparationPlan(report.preparationPlan),
        title: toText(report.title) || "Interview Preparation Report"
    };

    return interviewReportSchema.parse(normalizedReport);
}

// Generate PDF from HTML
async function generateResumePdfFromHtml({ html }) {
    const browser = await puppeteer.launch();

    try {
        const page = await browser.newPage();

        await page.setContent(html, {
            waitUntil: "networkidle0"
        });

        const pdfBuffer = await page.pdf({
            format: "A4",
            printBackground: true
        });

        return pdfBuffer;

    } finally {
        await browser.close();
    }
}

// Generate Resume PDF using Gemini
async function generateResumePdf({
    resume,
    selfDescription,
    jobDescription
}) {
    const resumePdfSchema = z.object({
        html: z.string()
    });

    const prompt = `
Generate a professional and ATS-friendly resume in HTML.

Candidate Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}

Create a clean, professional resume suitable for this job.

Return a JSON object with a single field:
"html"

The html field must contain the complete HTML document.
Include CSS styling inside the HTML.
`;

    const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: zodToJsonSchema(resumePdfSchema)
        }
    });

    const jsonContent = resumePdfSchema.parse(
        JSON.parse(response.text)
    );

    const pdfBuffer = await generateResumePdfFromHtml({
        html: jsonContent.html
    });

    return pdfBuffer;
}

// Export Functions
module.exports = {
    generateInterviewReport,
    generateResumePdf
};
