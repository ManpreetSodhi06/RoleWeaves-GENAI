import React, { useEffect, useRef, useState } from "react";
import "../style/home.scss";
import { useNavigate } from "react-router-dom";
import { useInterview } from "../hooks/useInterview.js";

const MAX_JD_CHARS = 5000;

const Home = () => {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const {
        loading,
        generateReport,
        reports,
        getReports
    } = useInterview();

    const [jobDescription, setJobDescription] = useState("");
    const [selfDescription, setSelfDescription] = useState("");
    const [resumeFile, setResumeFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        getReports();
    }, []);

    const handleFileSelect = (file) => {
        if (!file) return;
        setResumeFile(file);
        setError("");
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = e.dataTransfer.files?.[0];
        if (droppedFile) {
            handleFileSelect(droppedFile);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!jobDescription.trim()) {
            setError("Please enter a job description.");
            return;
        }

        if (!resumeFile && !selfDescription.trim()) {
            setError("Please upload your resume or enter your self description.");
            return;
        }

        try {
            const data = await generateReport({
                jobDescription,
                selfDescription,
                resumeFile
            });

            if (data?._id) {
                navigate(`/interview/${data._id}`);
            } else {
                setError("Interview report was not generated.");
            }
        } catch (err) {
            console.error("GENERATE REPORT ERROR:", err);
            setError(
                err.response?.data?.message ||
                err.message ||
                "Failed to generate interview report."
            );
        }
    };

    const handleOpenReport = (id) => {
        navigate(`/interview/${id}`);
    };

    return (
        <div className="home-page">
            <div className="home-container">

                <header className="page-header">
                    <p className="page-eyebrow">AI POWERED CAREER PREPARATION</p>
                    <h1>
                        Create Your Custom <span>Interview Plan</span>
                    </h1>
                    <p className="page-subtitle">
                        Let our AI analyze the job requirements and your unique profile to
                        build a winning strategy.
                    </p>
                </header>

                <section className="interview-card">
                    <form className="interview-form" onSubmit={handleSubmit} noValidate>
                        <div className="card-columns">

                            {/* Left Column: Target Job Description */}
                            <div className="card-column card-column--left">
                                <div className="column-header">
                                    <span className="column-icon" aria-hidden="true">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="2" y="7" width="20" height="14" rx="2" />
                                            <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                                        </svg>
                                    </span>
                                    <h2>Target Job Description</h2>
                                    <span className="badge badge--required">Required</span>
                                </div>

                                <div className="form-group form-group--grow">
                                    <label htmlFor="jobDescription" className="sr-only">
                                        Job Description
                                    </label>
                                    <textarea
                                        id="jobDescription"
                                        className="jd-textarea"
                                        value={jobDescription}
                                        maxLength={MAX_JD_CHARS}
                                        onChange={(e) => setJobDescription(e.target.value)}
                                        placeholder={
                                            "Paste the full job description here...\n\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'"
                                        }
                                    />
                                    <span className="char-counter">
                                        {jobDescription.length} / {MAX_JD_CHARS} chars
                                    </span>
                                </div>
                            </div>

                            <div className="column-divider" />

                            {/* Right Column: Candidate Profile */}
                            <div className="card-column card-column--right">
                                <div className="column-header">
                                    <span className="column-icon" aria-hidden="true">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                            <circle cx="12" cy="7" r="4" />
                                        </svg>
                                    </span>
                                    <h2>Your Profile</h2>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="resume" className="field-label">
                                        <span>Upload Resume (PDF)</span>
                                        <span className="badge badge--best">Best Results</span>
                                    </label>

                                    <input
                                        ref={fileInputRef}
                                        id="resume"
                                        type="file"
                                        accept=".pdf,application/pdf"
                                        className="file-input-hidden"
                                        onChange={(e) =>
                                            handleFileSelect(e.target.files?.[0] || null)
                                        }
                                    />

                                    <div
                                        role="button"
                                        tabIndex={0}
                                        className={`upload-area ${isDragging ? "upload-area--dragging" : ""}`}
                                        onClick={() => fileInputRef.current?.click()}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter" || e.key === " ") {
                                                e.preventDefault();
                                                fileInputRef.current?.click();
                                            }
                                        }}
                                        onDragOver={(e) => {
                                            e.preventDefault();
                                            setIsDragging(true);
                                        }}
                                        onDragLeave={() => setIsDragging(false)}
                                        onDrop={handleDrop}
                                    >
                                        <span className="upload-icon" aria-hidden="true">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                                <polyline points="17 8 12 3 7 8" />
                                                <line x1="12" y1="3" x2="12" y2="15" />
                                            </svg>
                                        </span>
                                        <p className="upload-title">
                                            {resumeFile
                                                ? resumeFile.name
                                                : "Click to upload or drag & drop"}
                                        </p>
                                        <span className="upload-hint">
                                            PDF only (Max 5MB)
                                        </span>
                                    </div>
                                </div>

                                <div className="or-divider">
                                    <span>OR</span>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="selfDescription" className="field-label">
                                        Self Description
                                    </label>

                                    <textarea
                                        id="selfDescription"
                                        className="self-textarea"
                                        value={selfDescription}
                                        onChange={(e) => setSelfDescription(e.target.value)}
                                        placeholder="Describe your skills, experience and projects..."
                                        rows="4"
                                    />
                                </div>

                                <div className="info-box">
                                    <span className="info-box__icon" aria-hidden="true">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="12" cy="12" r="10" />
                                            <line x1="12" y1="16" x2="12" y2="12" />
                                            <line x1="12" y1="8" x2="12.01" y2="8" />
                                        </svg>
                                    </span>
                                 <p>
                                    Both a <strong>Resume</strong> and a{" "}
                                    <strong>Self Description</strong> are required to generate a
                                    personalized plan.
                                </p>
                                </div>
                            </div>

                        </div>

                        {error && (
                            <div className="error-message" role="alert">
                                {error}
                            </div>
                        )}

                        <div className="card-footer">
                            <span className="footer-note">
                                RoleWeaves GENAI &bull; Tailored interview prep
                            </span>

                            <button
                                type="submit"
                                className="generate-btn"
                                disabled={loading}
                            >
                                {loading
                                    ? "Generating Interview Plan..."
                                    : "Generate Interview Plan"}
                            </button>
                        </div>
                    </form>
                </section>

                <section className="recent-reports">
                    <div className="section-heading">
                        <div>
                            <h2>Recent Interview Plans</h2>
                            <p>Your previously generated interview reports.</p>
                        </div>

                        <span className="report-count">
                            {reports?.length || 0} Plans
                        </span>
                    </div>

                    <div className="reports-list">
                        {reports && reports.length > 0 ? (
                            reports.map((report) => (
                                <div
                                    className="report-card"
                                    key={report._id}
                                >
                                    <div className="report-info">
                                        <h3>
                                            {report.title || "Interview Plan"}
                                        </h3>

                                        <p>
                                            Match Score: {report.matchScore ?? 0}%
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        className="view-report-btn"
                                        onClick={() => handleOpenReport(report._id)}
                                    >
                                        View Plan
                                    </button>
                                </div>
                            ))
                        ) : (
                            <div className="empty-reports">
                                <p>No interview plans yet.</p>
                                <span>
                                    Generate your first interview plan above.
                                </span>
                            </div>
                        )}
                    </div>
                </section>

                <footer className="home-footer">
                    <p>RoleWeaves GENAI</p>
                    <span>Your AI-powered interview preparation assistant.</span>
                </footer>

            </div>
        </div>
    );
};

export default Home;