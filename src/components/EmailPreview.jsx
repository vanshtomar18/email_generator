import { useState } from 'react';
import { FiMail, FiCopy, FiCheck } from 'react-icons/fi';
import ToneSelector from './ToneSelector';

function EmailPreview({
    email,
    selectedTone,
    onToneChange,
    isModifying
}) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    return (
        <div className="email-preview">
            <div className="card-header">
                <div className="card-icon">
                    <FiMail />
                </div>
                <h2 className="card-title">Generated Email</h2>
            </div>

            <div className="email-content">
                {email}
            </div>

            <div className="email-actions">
                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleCopy}
                >
                    {copied ? (
                        <>
                            <FiCheck className="btn-icon" />
                            Copied!
                        </>
                    ) : (
                        <>
                            <FiCopy className="btn-icon" />
                            Copy
                        </>
                    )}
                </button>
            </div>

            <ToneSelector
                selectedTone={selectedTone}
                onToneChange={onToneChange}
                isModifying={isModifying}
            />
        </div>
    );
}

export default EmailPreview;
