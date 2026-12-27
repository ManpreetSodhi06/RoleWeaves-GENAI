import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../style/interview.scss";
import { useInterview } from "../hooks/useInterview.js";

const QuestionCard = ({ item, index }) => {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="q-card">
            <div
                className="q-card__header"
                onClick={() => setExpanded(!expanded)}
            >
                <span className="q-card__index">
                    Q{index + 1}
                </span>

                <span className="q-card__question">
                    {item.question}
                </span>

                <span className="q-card__chevron">
                    {expanded ? "−" : "+"}
                </span>
            </div>

            {expanded && (
                <div className="q-card__body">
                    <div className="q-card__section">
                        <span className="q-card__tag q-card__tag--intention">
                            Intention
                        </span>
                        <p>{item.intention}</p>
                    </div>

                    <div className="q-card__section">
                        <span className="q-card__tag q-card__tag--answer">
                            Answer
                        </span>
                        <p>{item.answer}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

const Interview = () => {
    const { interviewID } = useParams();

    // Custom hook
    const { downloadResumePdf } = useInterview();

    // Local states
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [pdfLoading, setPdfLoading] = useState(false);
    const [activeNav, setActiveNav] = useState("technical");

    // Fetch Interview Report
    useEffect(() => {
        const fetchInterview = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `http://localhost:3000/api/interview/${interviewID}`,
                    {
                        method: "GET",
                        credentials: "include"
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Failed to fetch interview report"
                    );
                }

                if (!data.interviewReport) {
                    throw new Error("Interview report not found");
                }

                setReport(data.interviewReport);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchInterview();
    }, [interviewID]);

    // Download AI Generated Resume
    const handleDownloadResume = async () => {
        if (!report?._id) return;

        try {
            setPdfLoading(true);

            await downloadResumePdf(report._id);

        } catch (err) {
            console.error("PDF DOWNLOAD ERROR:", err);

            alert(
                err.response?.data?.message ||
                err.message ||
                "Failed to generate resume PDF."
            );
        } finally {
            setPdfLoading(false);
        }
    };

    // Loading screen
    if (loading) {
        return (
            <div className="loading-screen">
                Loading your interview plan...
            </div>
        );
    }

    // Error screen
    if (error) {
        return (
            <div className="loading-screen">
                {error}
            </div>
        );
    }

    if (!report) {
        return null;
    }

    const technicalQuestions = report.technicalQuestions || [];
    const behavioralQuestions = report.behavioralQuestions || [];
    const preparationPlan = report.preparationPlan || [];
    const skillGaps = report.skillGaps || [];

    return (
        <div className="interview-page">
            <div className="interview-layout">

                {/* LEFT NAVIGATION */}
                <nav className="interview-nav">
                    <p className="interview-nav__label">
                        Sections
                    </p>

                    <button
                        className={`interview-nav__item ${
                            activeNav === "technical"
                                ? "interview-nav__item--active"
                                : ""
                        }`}
                        onClick={() => setActiveNav("technical")}
                    >
                        Technical Questions
                    </button>

                    <button
                        className={`interview-nav__item ${
                            activeNav === "behavioral"
                                ? "interview-nav__item--active"
                                : ""
                        }`}
                        onClick={() => setActiveNav("behavioral")}
                    >
                        Behavioral Questions
                    </button>

                    <button
                        className={`interview-nav__item ${
                            activeNav === "roadmap"
                                ? "interview-nav__item--active"
                                : ""
                        }`}
                        onClick={() => setActiveNav("roadmap")}
                    >
                        Road Map
                    </button>

                    {/* DOWNLOAD BUTTON */}
                    <button
                        className="interview-nav__download"
                        onClick={handleDownloadResume}
                        disabled={pdfLoading || !report?._id}
                    >
                        {pdfLoading
                            ? "Generating Resume..."
                            : "✦  Download Resume"}
                    </button>
                </nav>

                {/* FIRST DIVIDER */}
                <div className="interview-divider"></div>

                {/* MAIN CONTENT */}
                <main className="interview-content">

                    {/* TECHNICAL QUESTIONS */}
                    {activeNav === "technical" && (
                        <>
                            <div className="content-header">
                                <h2>Technical Questions</h2>
                                <span>
                                    {technicalQuestions.length} questions
                                </span>
                            </div>

                            <div className="q-list">
                                {technicalQuestions.map((item, index) => (
                                    <QuestionCard
                                        key={index}
                                        item={item}
                                        index={index}
                                    />
                                ))}
                            </div>
                        </>
                    )}

                    {/* BEHAVIORAL QUESTIONS */}
                    {activeNav === "behavioral" && (
                        <>
                            <div className="content-header">
                                <h2>Behavioral Questions</h2>
                                <span>
                                    {behavioralQuestions.length} questions
                                </span>
                            </div>

                            <div className="q-list">
                                {behavioralQuestions.map((item, index) => (
                                    <QuestionCard
                                        key={index}
                                        item={item}
                                        index={index}
                                    />
                                ))}
                            </div>
                        </>
                    )}

                    {/* ROADMAP */}
                    {activeNav === "roadmap" && (
                        <>
                            <div className="content-header">
                                <h2>Preparation Road Map</h2>
                                <span>
                                    {preparationPlan.length} days
                                </span>
                            </div>

                            <div className="roadmap-list">
                                {preparationPlan.map((day, index) => (
                                    <div
                                        className="roadmap-day"
                                        key={index}
                                    >
                                        <span>
                                            Day {day.day}
                                        </span>

                                        <h3>{day.focus}</h3>

                                        <ul>
                                            {(day.tasks || []).map(
                                                (task, taskIndex) => (
                                                    <li key={taskIndex}>
                                                        {task}
                                                    </li>
                                                )
                                            )}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </main>

                {/* SECOND DIVIDER */}
                <div className="sidebar-divider"></div>

                {/* RIGHT SIDEBAR */}
                <aside className="interview-sidebar">
                    <div className="match-score">
                        <p className="match-score__label">
                            Match Score
                        </p>

                        <div className="match-score__ring">
                            <span className="match-score__value">
                                {report.matchScore ?? 0}
                            </span>

                            <span className="match-score__pct">
                                %
                            </span>
                        </div>
                    </div>

                    <div className="skill-gaps">
                        <p className="skill-gaps__label">
                            Skill Gaps
                        </p>

                        <div className="skill-gaps__list">
                            {skillGaps.map((gap, index) => (
                                <span
                                    className="skill-tag"
                                    key={index}
                                >
                                    {gap.skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </aside>

            </div>
        </div>
    );
};

export default Interview;
