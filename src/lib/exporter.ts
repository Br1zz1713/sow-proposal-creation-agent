import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';
import { ProposalData } from './types';

export async function generateDocx(data: ProposalData): Promise<Buffer> {
  const doc = new Document({
    sections: [{
      properties: {},
      children: [
        new Paragraph({
          text: data.executiveSummary.proposedSolution,
          heading: HeadingLevel.TITLE,
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: "Proposal Document",
              bold: true,
              size: 24,
            }),
          ],
        }),
        new Paragraph({ text: "\n" }),
        new Paragraph({
          text: "Executive Summary",
          heading: HeadingLevel.HEADING_1,
        }),
        new Paragraph({ text: data.executiveSummary.proposedSolution }),
        new Paragraph({ text: "\n" }),
        new Paragraph({
          text: "Technical Approach",
          heading: HeadingLevel.HEADING_1,
        }),
        new Paragraph({ text: data.technicalApproach.architecture }),
      ],
    }],
  });

  return await Packer.toBuffer(doc);
}
