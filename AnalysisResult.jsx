import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "./AnalysisResult.css";

const AnalysisResult = ({ Result }) => {

    if (!Result) return null;

    return (
        <div className="analysis-card mt-4">

            <div className="analysis-header">

                <div className="d-flex align-items-center">

                    <div className="ai-logo">
                        🤖
                    </div>

                    <div className="ms-3">

                        <h4 className="mb-1">
                            AI Analysis Report
                        </h4>

                        <small>
                            Generated successfully
                        </small>

                    </div>

                </div>

                <button
                    className="btn btn-outline-info btn-sm"
                    onClick={() => navigator.clipboard.writeText(Result)}
                >
                    <i className="bi bi-clipboard me-2"></i>
                    Copy
                </button>

            </div>

            <div className="analysis-body">

                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {Result}
                </ReactMarkdown>

            </div>

        </div>
    );
};

export default AnalysisResult;