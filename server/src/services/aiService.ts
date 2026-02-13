import OpenAI from 'openai';
import type { NoteData } from '../types.js';
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export const generateNoteAI = async (data: NoteData): Promise<string> => {
    const prompt = `
    You are an official government institutional documentation writer.
    Write a formal note in Indian institute administrative style.
    Start with: 'Note Submitted to the Director : Date: [date]'
    Include Subject line.
    Maintain professional tone.
    Use third person narration.
    Mention participant count clearly.
    List meals date-wise if provided.
    Mention funding source.
    Keep it concise and formal.

    Details:
    To: ${data.to}
    Date: ${data.date}
    Subject: ${data.subject}
    Event Name: ${data.eventName}
    Event Dates: ${data.eventDates}
    Participants: ${data.participants}
    Purpose: ${data.purpose}
    Budget Source: ${data.budgetSource}
    Meals: ${[
            data.meals.breakfast && 'Breakfast',
            data.meals.lunch && 'Lunch',
            data.meals.dinner && 'Dinner',
        ].filter(Boolean).join(', ') || 'None'}
    Additional Description: ${data.description}

    Generate only the body of the note. Do not include signature placeholders as they are handled separately.
  `;

    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-4o', // or gpt-4-turbo
            messages: [{ role: 'system', content: prompt }],
            max_tokens: 1000,
        });

        return response.choices[0]?.message?.content || 'Failed to generate note.';
    } catch (error) {
        console.error('Error generating AI note:', error);
        throw new Error('AI generation failed');
    }
};
