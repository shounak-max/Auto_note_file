import { Router } from 'express';
import { generateNoteAI } from './services/aiService.js';
import { generatePDF } from './services/pdfService.js';
import type { NoteData } from './types.js';

const router = Router();

router.post('/generate-note', async (req, res) => {
    try {
        const { data, isAIEnhanced } = req.body;

        if (isAIEnhanced) {
            const content = await generateNoteAI(data);
            res.json({ content });
        } else {
            // Simple fallback if invoked without AI, though frontend usually handles template logic.
            // We can just return success or echo content.
            res.json({ content: 'Template generation should be handled by client or separate logic.' });
        }
    } catch (error) {
        console.error('Error generating note:', error);
        res.status(500).json({ error: 'Failed to generate note' });
    }
});

router.post('/export/pdf', async (req, res) => {
    try {
        const { data, content } = req.body; // Expect full data and final content string
        if (!data || !content) {
            return res.status(400).json({ error: 'Missing data or content' });
        }

        const pdfBuffer = await generatePDF(data, content);

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=note.pdf');
        res.send(pdfBuffer);
    } catch (error) {
        console.error('Error generating PDF:', error);
        res.status(500).json({ error: 'Failed to generate PDF' });
    }
});

export default router;
