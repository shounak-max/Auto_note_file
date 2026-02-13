import puppeteer from 'puppeteer';
import type { NoteData } from '../types.js';
import { generateNoteHTML } from './htmlGenerator.js';

export const generatePDF = async (data: NoteData, content: string): Promise<Buffer> => {
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    const page = await browser.newPage();

    const html = generateNoteHTML(data, content);

    await page.setContent(html, { waitUntil: 'networkidle0' });

    const pdfBuffer = await page.pdf({
        format: 'A4',
        printBackground: true,
        margin: {
            top: '10mm',
            bottom: '10mm',
            left: '10mm',
            right: '10mm',
        },
    });

    await browser.close();
    return Buffer.from(pdfBuffer);
};
