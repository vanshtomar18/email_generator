// EmailJS Service for Sending Emails
import emailjs from '@emailjs/browser';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

/**
 * Initialize EmailJS with the public key
 */
export function initEmailJS() {
    if (PUBLIC_KEY) {
        emailjs.init(PUBLIC_KEY);
    }
}

/**
 * Check if EmailJS is configured
 * @returns {boolean}
 */
export function isEmailJSConfigured() {
    return Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);
}

/**
 * Extract subject and body from email content
 * @param {string} emailContent - The full email content
 * @returns {{ subject: string, body: string }}
 */
function parseEmailContent(emailContent) {
    const lines = emailContent.split('\n');
    let subject = 'No Subject';
    let bodyStartIndex = 0;

    // Look for subject line
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line.toLowerCase().startsWith('subject:')) {
            subject = line.substring(8).trim();
            bodyStartIndex = i + 1;
            break;
        }
    }

    // Skip empty lines after subject
    while (bodyStartIndex < lines.length && lines[bodyStartIndex].trim() === '') {
        bodyStartIndex++;
    }

    const body = lines.slice(bodyStartIndex).join('\n').trim();

    return { subject, body };
}

/**
 * Send an email using EmailJS
 * @param {string} recipientEmail - The recipient's email address
 * @param {string} emailContent - The full email content (with subject line)
 * @returns {Promise<{ success: boolean, message: string }>}
 */
export async function sendEmail(recipientEmail, emailContent) {
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(recipientEmail)) {
        throw new Error('Please enter a valid email address');
    }

    if (!isEmailJSConfigured()) {
        throw new Error(
            'EmailJS is not configured. Please add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY to your .env file.'
        );
    }

    const { subject, body } = parseEmailContent(emailContent);

    const templateParams = {
        to_email: recipientEmail,
        subject: subject,
        message: body,
        from_name: 'AI Email Generator'
    };

    try {
        const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);

        if (response.status === 200) {
            return {
                success: true,
                message: `Email sent successfully to ${recipientEmail}!`
            };
        } else {
            throw new Error('Failed to send email');
        }
    } catch (error) {
        console.error('EmailJS Error:', error);
        throw new Error(error.text || 'Failed to send email. Please try again.');
    }
}
