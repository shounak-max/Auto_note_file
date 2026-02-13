import type { NoteData } from '../types.js';

export const generateNoteHTML = (data: NoteData, content: string): string => {
    const { headerFormat, instituteName, instituteAddress, signatures, date } = data;

    // Basic styles
    const styles = `
    <style>
      body { font-family: 'Times New Roman', serif; margin: 0; padding: 20px; color: #000; }
      .header { text-align: center; border-bottom: 3px solid #000; padding-bottom: 10px; margin-bottom: 20px; }
      .header h1 { font-size: 18px; font-weight: bold; text-transform: uppercase; margin: 5px 0; color: #003366; }
      .header p { font-size: 12px; margin: 2px 0; color: #333; }
      .custom-header { border-bottom: 2px solid #333; }
      .minimal-header { border-bottom: 1px solid #ccc; text-align: left; }
      
      .content { font-size: 14px; line-height: 1.6; text-align: justify; }
      .meta { display: flex; justify-content: space-between; font-weight: bold; margin-bottom: 15px; }
      .subject { font-weight: bold; margin-bottom: 20px; }
      
      .signatures { margin-top: 50px; display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
      .signature-block { min-width: 150px; }
      .signature-space { height: 60px; }
      .name { font-weight: bold; text-transform: uppercase; }
      .designation { font-size: 12px; font-style: italic; }
      
      .footer { margin-top: 50px; font-size: 10px; text-align: center; color: #999; border-top: 1px solid #eee; padding-top: 10px; }
    </style>
  `;

    let headerHTML = '';

    if (headerFormat === 'iiit') {
        headerHTML = `
      <div class="header">
        <h1>Indian Institute of Information Technology Sri City, Chittoor</h1>
        <p>(An Institute of National Importance under an Act of Parliament)</p>
        <p>630 Gnan Marg, Sri City, Chittoor District - 517 646, Andhra Pradesh, India</p>
        <p>Tel: +91-7306473364 | contact@iiits.in | www.iiits.ac.in</p>
      </div>
    `;
    } else if (headerFormat === 'custom') {
        headerHTML = `
      <div class="header custom-header">
        <h1>${instituteName || 'Institute Name'}</h1>
        <p>${instituteAddress || 'Address'}</p>
      </div>
    `;
    } else {
        headerHTML = `
      <div class="header minimal-header">
        <h1>NOTE</h1>
      </div>
    `;
    }

    const signaturesHTML = signatures.map((sig: any) => `
    <div class="signature-block">
      <div class="name">Proposed By:</div>
      <div class="signature-space"></div>
      <div class="name">${sig.name}</div>
      <div class="designation">${sig.designation}</div>
    </div>
  `).join('');

    return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      ${styles}
    </head>
    <body>
      ${headerHTML}
      
      <div class="content">
        <div class="meta">
          <span>Note Submitted to the ${data.to || 'Director'} :</span>
          <span>Date: ${new Date(date).toLocaleDateString('en-IN')}</span>
        </div>
        
        <div class="subject">Subject: ${data.subject}</div>
        
        <div class="body">
          ${content.replace(/\n/g, '<br>')}
        </div>
        
        <div class="signatures">
          ${signaturesHTML}
        </div>
      </div>
      
      <div class="footer">
        Generated via UDBHAV AI Note System
      </div>
    </body>
    </html>
  `;
};
