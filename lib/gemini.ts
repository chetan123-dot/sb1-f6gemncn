export async function generateEbookContent(
  documentText: string,
  style: string = 'professional',
  tone: string = 'informative'
): Promise<string> {
  try {
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': process.env.GEMINI_API_KEY || '',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `You are an expert e-book designer and content curator. Transform the following document content into a beautifully structured e-book format.

Style: ${style}
Tone: ${tone}

Document Content:
${documentText}

Generate a well-structured e-book with:
1. An engaging introduction
2. Clear chapter divisions with titles
3. Formatted sections with proper hierarchy
4. Call-to-action elements where appropriate
5. A compelling conclusion

Format the output as valid HTML with semantic tags. Include inline styling for visual hierarchy.`,
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      return 'Unable to generate e-book content at this time.';
    }

    const data = await response.json() as any;
    return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
  } catch {
    return 'Error generating e-book content';
  }
}

export async function extractAndEnhanceContent(text: string): Promise<{
  summary: string;
  keyPoints: string[];
  enhancedContent: string;
}> {
  try {
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': process.env.GEMINI_API_KEY || '',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `Analyze the following content and provide:
1. A brief summary (2-3 sentences)
2. 3-5 key points
3. Enhanced version with better structure and formatting

Content:
${text}

Return as JSON with keys: summary, keyPoints (array), enhancedContent`,
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      return {
        summary: 'Content processed',
        keyPoints: [],
        enhancedContent: text,
      };
    }

    const data = await response.json() as any;
    const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    try {
      return JSON.parse(responseText);
    } catch {
      return {
        summary: 'Content processed',
        keyPoints: [],
        enhancedContent: text,
      };
    }
  } catch {
    return {
      summary: 'Content processed',
      keyPoints: [],
      enhancedContent: text,
    };
  }
}

export async function generateMetadata(
  title: string,
  content: string
): Promise<{
  description: string;
  keywords: string[];
  category: string;
}> {
  try {
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': process.env.GEMINI_API_KEY || '',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `Generate metadata for an e-book with the following details:
Title: ${title}
Content preview: ${content.substring(0, 500)}...

Return as JSON with keys: description (2 sentences), keywords (array of 5-7), category (one word)`,
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      return {
        description: title,
        keywords: ['ebook', 'content'],
        category: 'General',
      };
    }

    const data = await response.json() as any;
    const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    try {
      return JSON.parse(responseText);
    } catch {
      return {
        description: title,
        keywords: ['ebook', 'content'],
        category: 'General',
      };
    }
  } catch {
    return {
      description: title,
      keywords: ['ebook', 'content'],
      category: 'General',
    };
  }
}
