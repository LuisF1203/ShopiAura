import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { html, css, prompt } = await request.json();

    if (!html || !prompt) {
      return NextResponse.json(
        { error: 'HTML and prompt are required' },
        { status: 400 }
      );
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: 'Anthropic API key not configured' },
        { status: 500 }
      );
    }

    const systemPrompt = `You are an expert Shopify theme designer. Your task is to redesign HTML components for Shopify themes.

IMPORTANT RULES:
1. Generate clean, semantic HTML with inline CSS only
2. Use Shopify-compatible structure and classes
3. Ensure the design is modern, professional, and e-commerce focused
4. Maintain accessibility standards
5. Use responsive design principles
6. Keep the output minimal and focused
7. Use proper Shopify Liquid-compatible class names
8. Ensure the design works well for e-commerce (product cards, headers, footers, etc.)
9. You can use React Icons if you want to, but only if they are available in the React Icons library.
10. Do not include emojis, include them only if the user asks for it.

CRITICAL: Return ONLY the HTML code wrapped in markdown code blocks. Do not include any explanations, descriptions, or additional text. Just the HTML.`;

    const userPrompt = `Please redesign this HTML component for a Shopify theme:

HTML:
${html}

${css ? `CSS:
${css}` : ''}

User Instructions: ${prompt}

Provide ONLY the redesigned HTML code wrapped in markdown code blocks. No explanations or additional text.`;

    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 4000,
      temperature: 0.7,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: userPrompt,
        },
      ],
    });

    const fullResponse = response.content[0].type === 'text' 
      ? response.content[0].text 
      : '';

    if (!fullResponse) {
      throw new Error('No response from Claude API');
    }

    // Extract only the HTML content from the response
    let redesignedHtml = fullResponse;
    
    // Try to extract HTML from markdown code blocks
    const htmlMatch = fullResponse.match(/```html\s*([\s\S]*?)\s*```/);
    if (htmlMatch) {
      redesignedHtml = htmlMatch[1].trim();
    } else {
      // If no markdown code blocks, try to extract HTML tags directly
      const htmlTagMatch = fullResponse.match(/<div[\s\S]*?<\/div>/);
      if (htmlTagMatch) {
        redesignedHtml = htmlTagMatch[0];
      }
    }

    console.log('Full response:', fullResponse);
    console.log('Extracted HTML:', redesignedHtml);

    return NextResponse.json({
      redesignedHtml,
      success: true,
    });

  } catch (error) {
    console.error('Error in redesign API:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to redesign component',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
