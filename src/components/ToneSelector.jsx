import { FiSliders } from 'react-icons/fi';

const tones = [
    { id: 'formal', label: 'Formal', emoji: '🎩' },
    { id: 'casual', label: 'Casual', emoji: '😊' },
    { id: 'professional', label: 'Professional', emoji: '💼' },
    { id: 'friendly', label: 'Friendly', emoji: '🤝' },
    { id: 'persuasive', label: 'Persuasive', emoji: '✨' }
];

function ToneSelector({ selectedTone, onToneChange, disabled, isModifying }) {
    return (
        <div className="tone-selector animate-fadeIn">
            <div className="tone-label">
                <FiSliders />
                <span>Adjust Tone</span>
                {isModifying && (
                    <span style={{
                        marginLeft: 'auto',
                        color: 'var(--accent-primary)',
                        fontSize: 'var(--font-size-xs)'
                    }}>
                        Modifying...
                    </span>
                )}
            </div>
            <div className="tone-options">
                {tones.map((tone) => (
                    <button
                        key={tone.id}
                        type="button"
                        className={`tone-btn ${selectedTone === tone.id ? 'active' : ''}`}
                        onClick={() => onToneChange(tone.id)}
                        disabled={disabled || isModifying}
                    >
                        <span>{tone.emoji}</span>
                        <span>{tone.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default ToneSelector;
