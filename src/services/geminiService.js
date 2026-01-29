// Gemini AI Service for Email Generation

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

/**
 * Generate an email based on the prompt and optional tone
 * @param {string} prompt - The user's email request
 * @param {string} tone - The desired tone (formal, casual, professional, friendly, persuasive)
 * @returns {Promise<string>} - The generated email content
 */
export async function generateEmail(prompt, tone = null) {
    if (!GEMINI_API_KEY) {
        throw new Error('Gemini API key is not configured. Please add VITE_GEMINI_API_KEY to your .env file.');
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
        contents: [
            {
                parts: [
                    { text: `${systemPrompt}\n\nUser request: ${prompt}` }
                ]
            }
        ],
        generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1024,
            topP: 0.95,
            topK: 40
        }
    };

    try {
        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'Failed to generate email');
        }

        const data = await response.json();

        if (!data.candidates || !data.candidates[0]?.content?.parts?.[0]?.text) {
            throw new Error('No content generated');
        }

        return data.candidates[0].content.parts[0].text.trim();
    } catch (error) {
        console.error('Gemini API Error:', error);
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
    if (!GEMINI_API_KEY) {
        throw new Error('Gemini API key is not configured. Please add VITE_GEMINI_API_KEY to your .env file.');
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
        contents: [
            {
                parts: [
                    { text: `${systemPrompt}\n\nOriginal email:\n${email}` }
                ]
            }
        ],
        generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1024,
            topP: 0.95,
            topK: 40
        }
    };

    try {
        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'Failed to modify email');
        }

        const data = await response.json();

        if (!data.candidates || !data.candidates[0]?.content?.parts?.[0]?.text) {
            throw new Error('No content generated');
        }

        return data.candidates[0].content.parts[0].text.trim();
    } catch (error) {
        console.error('Gemini API Error:', error);
        throw error;
    }
}
