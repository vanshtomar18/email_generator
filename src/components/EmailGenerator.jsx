import { useState } from 'react';
import { FiSend, FiEdit3 } from 'react-icons/fi';
import { HiOutlineSparkles } from 'react-icons/hi';

function EmailGenerator({ onGenerate, isLoading }) {
    const [prompt, setPrompt] = useState('');
    const maxChars = 500;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (prompt.trim() && !isLoading) {
            onGenerate(prompt.trim());
        }
    };

    const examplePrompts = [
        "Request a meeting with my manager about a raise",
        "Follow up on a job application",
        "Thank someone for their help on a project",
        "Apologize for missing a deadline"
    ];

    return (
        <div className="card animate-fadeIn">
            <div className="card-header">
                <div className="card-icon">
                    <FiEdit3 />
                </div>
                <h2 className="card-title">Compose Email</h2>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label className="input-label" htmlFor="email-prompt">
                        What kind of email would you like to write?
                    </label>
                    <textarea
                        id="email-prompt"
                        className="textarea"
                        placeholder="E.g., Write an email to request time off next Friday for a doctor's appointment..."
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value.slice(0, maxChars))}
                        disabled={isLoading}
                    />
                    <div className="char-counter">
                        {prompt.length} / {maxChars}
                    </div>
                </div>

                <button
                    type="submit"
                    className="btn btn-primary btn-full"
                    disabled={!prompt.trim() || isLoading}
                >
                    {isLoading ? (
                        <>
                            <span className="spinner"></span>
                            Generating...
                        </>
                    ) : (
                        <>
                            <HiOutlineSparkles className="btn-icon" />
                            Generate Email
                        </>
                    )}
                </button>
            </form>

            {!prompt && (
                <div className="example-prompts" style={{ marginTop: '1.5rem' }}>
                    <p style={{
                        fontSize: 'var(--font-size-sm)',
                        color: 'var(--text-muted)',
                        marginBottom: '0.75rem'
                    }}>
                        Try one of these examples:
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {examplePrompts.map((example, index) => (
                            <button
                                key={index}
                                type="button"
                                className="tone-btn"
                                onClick={() => setPrompt(example)}
                                style={{ fontSize: 'var(--font-size-xs)' }}
                            >
                                {example}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default EmailGenerator;
