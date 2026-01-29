// Groq AI Service for Email Generation

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

// You can change the model to any Groq-supported model:
// - llama-3.3-70b-versatile (recommended - best quality)
// - llama-3.1-8b-instant (faster, good for simple emails)
// - mixtral-8x7b-32768 (alternative option)
const MODEL = 'llama-3.3-70b-versatile';

/**
 * Generate an email based on the prompt and optional tone
 * @param {string} prompt - The user's email request
 * @param {string} tone - The desired tone (formal, casual, professional, friendly, persuasive)
 * @returns {Promise<string>} - The generated email content
 */
export async function generateEmail(prompt, tone = null) {
    if (!GROQ_API_KEY || GROQ_API_KEY === 'your_groq_api_key_here') {
        throw new Error('Groq API key is not configured. Please add VITE_GROQ_API_KEY to your .env file.');
    }

    const toneInstructions = {
        formal: 'Use formal language, proper salutations, and a professional structure. Avoid contractions and casual expressions.',
        casual: 'Use a relaxed, conversational tone. Contractions are okay. Be friendly but still clear.',
        professional: 'Maintain a business-appropriate tone. Be clear, concise, and respectful. Focus on facts and objectives.',
        friendly: 'Be warm and personable. Show enthusiasm and positivity while remaining appropriate.',
        persuasive: 'Use compelling language to convince the reader. Include clear benefits and a strong call to action.'
    };

    const toneGuide = tone && toneInstructions[tone]
        ? `\n\nTone requirement: ${toneInstructions[tone]}`
        : '';

    const systemPrompt = `You are an expert email writer. Generate a well-structured, clear, and effective email based on the user's request.${toneGuide}

Rules:
1. Include an appropriate subject line at the beginning (format: "Subject: ...")
2. Use proper email formatting with greeting, body paragraphs, and sign-off
3. Keep the email concise but complete
4. Use [Your Name] as the sender placeholder
5. Do not include any explanations or notes - just output the email itself`;

    const requestBody = {
        model: MODEL,
        messages: [
            {
                role: 'system',
                content: systemPrompt
            },
            {
                role: 'user',
                content: prompt
            }
        ],
        temperature: 0.7,
        max_tokens: 1024,
        top_p: 0.95
    };

    try {
        const response = await fetch(GROQ_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${GROQ_API_KEY}`
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'Failed to generate email');
        }

        const data = await response.json();

        if (!data.choices || !data.choices[0]?.message?.content) {
            throw new Error('No content generated');
        }

        return data.choices[0].message.content.trim();
    } catch (error) {
        console.error('Groq API Error:', error);
        throw error;
    }
}

/**
 * Modify an existing email with a new tone
 * @param {string} email - The existing email content
 * @param {string} newTone - The desired new tone
 * @returns {Promise<string>} - The rewritten email
 */
export async function modifyEmailTone(email, newTone) {
    if (!GROQ_API_KEY || GROQ_API_KEY === 'your_groq_api_key_here') {
        throw new Error('Groq API key is not configured. Please add VITE_GROQ_API_KEY to your .env file.');
    }

    const toneDescriptions = {
        formal: 'formal and professional with proper etiquette',
        casual: 'relaxed and conversational',
        professional: 'business-appropriate and polished',
        friendly: 'warm, personable, and enthusiastic',
        persuasive: 'compelling and convincing with clear benefits'
    };

    const toneDesc = toneDescriptions[newTone] || newTone;

    const systemPrompt = `Rewrite the following email to have a ${toneDesc} tone while keeping the core message intact.

Rules:
1. Maintain the subject line format
2. Keep the same overall structure
3. Preserve all important information
4. Only change the tone and word choice
5. Do not add explanations - just output the rewritten email`;

    const requestBody = {
        model: MODEL,
        messages: [
            {
                role: 'system',
                content: systemPrompt
            },
            {
                role: 'user',
                content: `Original email:\n${email}`
            }
        ],
        temperature: 0.7,
        max_tokens: 1024,
        top_p: 0.95
    };

    try {
        const response = await fetch(GROQ_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${GROQ_API_KEY}`
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'Failed to modify email');
        }

        const data = await response.json();

        if (!data.choices || !data.choices[0]?.message?.content) {
            throw new Error('No content generated');
        }

        return data.choices[0].message.content.trim();
    } catch (error) {
        console.error('Groq API Error:', error);
        throw error;
    }
}
