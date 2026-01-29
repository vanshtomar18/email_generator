import { useState, useCallback } from 'react';
import './App.css';
import EmailGenerator from './components/EmailGenerator';
import EmailPreview from './components/EmailPreview';
import ToastContainer from './components/Toast';
import { generateEmail, modifyEmailTone } from './services/groqService';

import { HiOutlineSparkles } from 'react-icons/hi';
import { FiMail } from 'react-icons/fi';

function App() {
    const [generatedEmail, setGeneratedEmail] = useState('');
    const [selectedTone, setSelectedTone] = useState(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [isModifying, setIsModifying] = useState(false);

    const [toasts, setToasts] = useState([]);



    // Add toast notification
    const addToast = useCallback((message, type = 'success') => {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, message, type }]);
    }, []);

    // Remove toast notification
    const removeToast = useCallback((id) => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, []);

    // Handle email generation
    const handleGenerate = async (prompt) => {
        setIsGenerating(true);
        setSelectedTone(null);
        try {
            const email = await generateEmail(prompt);
            setGeneratedEmail(email);
            addToast('Email generated successfully!', 'success');
        } catch (error) {
            addToast(error.message || 'Failed to generate email', 'error');
        } finally {
            setIsGenerating(false);
        }
    };

    // Handle tone change
    const handleToneChange = async (newTone) => {
        if (newTone === selectedTone || !generatedEmail) return;

        setIsModifying(true);
        setSelectedTone(newTone);

        try {
            const modifiedEmail = await modifyEmailTone(generatedEmail, newTone);
            setGeneratedEmail(modifiedEmail);
            addToast(`Email tone changed to ${newTone}!`, 'success');
        } catch (error) {
            addToast(error.message || 'Failed to modify tone', 'error');
            setSelectedTone(null);
        } finally {
            setIsModifying(false);
        }
    };



    return (
        <div className="app">
            {/* Header */}
            <header className="header">
                <div className="header-content">
                    <div className="logo">
                        <div className="logo-icon">
                            <HiOutlineSparkles />
                        </div>
                        <span className="logo-text gradient-text">AI Email Generator</span>
                    </div>

                </div>
            </header>

            {/* Main Content */}
            <main className="main">
                <div className="main-grid">
                    {/* Left Column - Email Generator */}
                    <EmailGenerator
                        onGenerate={handleGenerate}
                        isLoading={isGenerating}
                    />

                    {/* Right Column - Email Preview */}
                    <div className="card">
                        {generatedEmail ? (
                            <EmailPreview
                                email={generatedEmail}
                                selectedTone={selectedTone}
                                onToneChange={handleToneChange}
                                isModifying={isModifying}
                            />
                        ) : (
                            <div className="empty-state">
                                <div className="empty-state-icon">
                                    <FiMail />
                                </div>
                                <h3 className="empty-state-title">No Email Generated Yet</h3>
                                <p className="empty-state-text">
                                    Enter a prompt on the left to generate your AI-powered email
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="footer">
                <p>
                    Built with ❤️ using React & Groq AI
                </p>
            </footer>

            {/* Toast Notifications */}
            <ToastContainer toasts={toasts} removeToast={removeToast} />
        </div>
    );
}

export default App;
