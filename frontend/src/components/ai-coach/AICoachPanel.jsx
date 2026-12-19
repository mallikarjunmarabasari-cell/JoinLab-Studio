import { useState } from 'react'

import { requestAICoach } from '../../lib/aiCoachService.js'

import './AICoachPanel.css'

const MODES = [
    { value: 'explain', label: 'Explain SQL' },
    { value: 'review', label: 'Review Query' },
    { value: 'improve', label: 'Improve SQL' },
]

export default function AICoachPanel({
    sql,
    executionPlan = null,
    onUseSuggestedSql,
    showHeading = true,
}) {
    const [mode, setMode] = useState('explain')
    const [consent, setConsent] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [response, setResponse] = useState(null)
    const [error, setError] = useState('')

    async function handleAnalyze() {
        if (!sql.trim()) {
            setError('Enter a SQL query first.')
            return
        }

        if (!consent) {
            setError('Please acknowledge the AI data-sharing notice.')
            return
        }

        setIsLoading(true)
        setError('')
        setResponse(null)

        try {
            const result = await requestAICoach({
                sql,
                mode,
                executionPlan,
            })

            setResponse(result)
        } catch (requestError) {
            setError(
                requestError instanceof Error
                    ? requestError.message
                    : 'AI analysis failed. Please try again.'
            )
        } finally {
            setIsLoading(false)
        }
    }

    function handleModeChange(nextMode) {
        setMode(nextMode)
        setResponse(null)
        setError('')
    }

    return (
        <section className="ai-coach-panel">
            {showHeading && (
                <div className="ai-coach-heading">
                    <div>
                        <span className="ai-coach-eyebrow">GEMINI POWERED</span>
                        <h3>AI SQL Coach</h3>
                        <p>
                            Understand your SQL, review its execution plan,
                            and explore possible improvements.
                        </p>
                    </div>
                </div>
            )}

            <div
                className="ai-coach-modes"
                role="group"
                aria-label="AI analysis mode"
            >
                {MODES.map((item) => (
                    <button
                        key={item.value}
                        type="button"
                        className={mode === item.value ? 'active' : ''}
                        aria-pressed={mode === item.value}
                        onClick={() => handleModeChange(item.value)}
                        disabled={isLoading}
                    >
                        {item.label}
                    </button>
                ))}
            </div>

            <div className="ai-coach-context">
                <strong>Analysis context</strong>
                <p>
                    {executionPlan
                        ? 'Your current SQL query and its matching execution plan will be shared.'
                        : 'Your current SQL query will be shared. Run Analyze Query first to include actual execution metrics.'}
                </p>
            </div>

            <label className="ai-coach-consent">
                <input
                    type="checkbox"
                    checked={consent}
                    onChange={(event) => setConsent(event.target.checked)}
                    disabled={isLoading}
                />
                <span>
                    I agree to send this SQL query and any included execution
                    plan to Google's Gemini API. Query result rows and database
                    records are not sent. Google may use free-tier prompts and
                    responses to improve its products. I will not submit
                    confidential SQL, personal information, passwords, or secrets.
                </span>
            </label>

            <div className="ai-coach-actions">
                <button
                    type="button"
                    onClick={handleAnalyze}
                    disabled={!sql.trim() || !consent || isLoading}
                >
                    {isLoading ? 'Analyzing with Gemini...' : 'Ask AI Coach'}
                </button>
            </div>

            {error && (
                <p className="ai-coach-error" role="alert">
                    {error}
                </p>
            )}

            {isLoading && (
                <p className="ai-coach-loading" role="status">
                    Reviewing your SQL. This may take a few seconds.
                </p>
            )}

            {response && (
                <div className="ai-coach-response">
                    <section className="ai-coach-summary">
                        <h4>Summary</h4>
                        <p>{response.summary}</p>
                    </section>

                    {response.explanation.length > 0 && (
                        <section className="ai-coach-section">
                            <h4>Explanation</h4>
                            <ol>
                                {response.explanation.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ol>
                        </section>
                    )}

                    <section className="ai-coach-section">
                        <h4>Findings</h4>

                        {response.findings.length > 0 ? (
                            <div className="ai-coach-findings">
                                {response.findings.map((finding, index) => (
                                    <article
                                        className="ai-coach-finding"
                                        key={`${finding.title}-${index}`}
                                    >
                                        <div className="ai-coach-finding-heading">
                                            <strong>{finding.title}</strong>
                                            <span className={`ai-coach-severity ${finding.severity}`}>
                                                {finding.severity}
                                            </span>
                                        </div>
                                        <p>{finding.evidence}</p>
                                        <p>{finding.explanation}</p>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <p>No specific findings were reported.</p>
                        )}
                    </section>

                    {response.recommendations.length > 0 && (
                        <section className="ai-coach-section">
                            <h4>Recommendations</h4>
                            <ul>
                                {response.recommendations.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {response.suggested_sql?.trim() && (
                        <section className="ai-coach-section">
                            <div className="ai-coach-sql-heading">
                                <h4>Suggested SQL</h4>
                                <button
                                    type="button"
                                    onClick={() =>
                                        onUseSuggestedSql(response.suggested_sql)
                                    }
                                >
                                    Use in editor
                                </button>
                            </div>

                            <pre className="ai-coach-sql">
                                {response.suggested_sql}
                            </pre>

                            <p className="ai-coach-safety-note">
                                This suggestion has not been executed or tested.
                                Review it before running.
                            </p>
                        </section>
                    )}

                    {response.rewrite_notes?.length > 0 && (
                        <section className="ai-coach-section">
                            <h4>Rewrite notes</h4>
                            <ul>
                                {response.rewrite_notes.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </section>
                    )}

                    <p className="ai-coach-disclaimer">
                        AI-generated guidance can be incorrect. Verify suggestions
                        against your schema, data, and PostgreSQL behavior.
                    </p>
                </div>
            )}
        </section>
    )
}