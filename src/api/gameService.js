import axios from 'axios';

const GAS_URL = import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL;

// Mock data for development when URL is missing
const MOCK_QUESTIONS = [
    { id: 1, title: 'What is 1+1?', options: ['1', '2', '3', '4'], answer: 'B' },
    { id: 2, title: 'Pixel art is made of?', options: ['Vectors', 'Pixels', 'Polygons', 'Voxels'], answer: 'B' },
    { id: 3, title: 'React is a?', options: ['Library', 'Framework', 'Language', 'Database'], answer: 'A' },
];

export const fetchQuestions = async (count = 5) => {
    if (!GAS_URL) {
        console.warn('GAS_URL not set, using mock data');
        // Return random subset of mock data
        return MOCK_QUESTIONS.slice(0, count);
    }

    try {
        const response = await axios.get(`${GAS_URL}?action=getQuestions&count=${count}`);
        // Expecting response.data to be { success: true, daa: [...] } 
        // or just the array depending on GAS structure. 
        // Let's assume standardized format: { status: 'success', data: [...] }
        if (response.data && response.data.questions) {
            return response.data.questions;
        }
        return [];
    } catch (error) {
        console.error('Error fetching questions:', error);
        throw error;
    }
};

export const submitResult = async (resultData) => {
    if (!GAS_URL) {
        console.warn('GAS_URL not set, mocking submission', resultData);
        return { success: true };
    }

    // resultData expected: { id, score, passed, totalTime... }
    // GAS usually needs POST data as JSON strings or form data. 
    // We'll use simple JSON POST.
    // Note: GAS web app POST often requires 'Content-Type': 'text/plain;charset=utf-8' 
    // to avoid CORS preflight issues or special handling.
    try {
        const response = await axios.post(GAS_URL, JSON.stringify(resultData), {
            headers: {
                'Content-Type': 'text/plain;charset=utf-8',
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error submitting result:', error);
        throw error;
    }
};
