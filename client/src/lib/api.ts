import { NoteData } from './types';

const API_BASE_URL = 'http://localhost:5000/api';

export const api = {
    generateNote: async (data: NoteData, isAIEnhanced: boolean): Promise<string> => {
        try {
            const response = await fetch(`${API_BASE_URL}/generate-note`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ data, isAIEnhanced }),
            });

            if (!response.ok) {
                throw new Error('Failed to generate note');
            }

            const result = await response.json();
            return result.content;
        } catch (error) {
            console.error(error);
            throw error;
        }
    },

    exportPDF: async (data: NoteData, content: string): Promise<void> => {
        try {
            const response = await fetch(`${API_BASE_URL}/export/pdf`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ data, content }),
            });

            if (!response.ok) {
                throw new Error('Failed to export PDF');
            }

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Note_${data.date}.pdf`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (error) {
            console.error(error);
            throw error;
        }
    }
};
