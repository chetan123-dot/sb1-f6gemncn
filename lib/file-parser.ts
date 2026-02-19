export interface ParsedDocument {
  text: string;
  pageCount?: number;
  metadata?: Record<string, any>;
}

export async function parsePdf(fileBuffer: Buffer): Promise<ParsedDocument> {
  return {
    text: '[PDF content]',
    pageCount: 0,
    metadata: {},
  };
}

export async function parseDocx(fileBuffer: Buffer): Promise<ParsedDocument> {
  return {
    text: '[DOCX content]',
    metadata: {},
  };
}

export async function parseText(fileBuffer: Buffer): Promise<ParsedDocument> {
  const text = fileBuffer.toString('utf-8');
  return {
    text,
    metadata: {},
  };
}

export async function parseDocument(
  file: Buffer,
  mimeType: string
): Promise<ParsedDocument> {
  switch (mimeType) {
    case 'application/pdf':
      return parsePdf(file);
    case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
      return parseDocx(file);
    case 'text/plain':
      return parseText(file);
    default:
      throw new Error(`Unsupported file type: ${mimeType}`);
  }
}

export function sanitizeText(text: string): string {
  return text
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 50000);
}

export function extractMetadata(
  text: string
): {
  wordCount: number;
  estimatedReadTime: number;
  language: string;
} {
  const words = text.split(/\s+/).length;
  const readTime = Math.ceil(words / 200);

  return {
    wordCount: words,
    estimatedReadTime: readTime,
    language: 'en',
  };
}
