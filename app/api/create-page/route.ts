import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Helper function to extract CSS from inline styles and convert to CSS rules
function extractCSSFromHTML(html: string): string {
  const cssRules: string[] = [];
  let classCounter = 0;
  
  // Find all elements with inline styles
  const styleRegex = /<([^>]+?)\s+style\s*=\s*["']([^"']+)["']([^>]*?)>/g;
  let match;
  
  while ((match = styleRegex.exec(html)) !== null) {
    const [fullMatch, tagName, inlineStyles, attributes] = match;
    const className = `generated-class-${classCounter++}`;
    
    // Extract tag name without attributes
    const tagMatch = tagName.match(/^([a-zA-Z][a-zA-Z0-9]*)/);
    const element = tagMatch ? tagMatch[1] : 'div';
    
    // Create CSS rule
    const cssRule = `.${className} { ${inlineStyles} }`;
    cssRules.push(cssRule);
  }
  
  return cssRules.join('\n');
}

// Helper function to remove inline styles and add classes
function removeInlineStyles(html: string): string {
  let classCounter = 0;
  
  // Replace inline styles with classes
  const styleRegex = /<([^>]+?)\s+style\s*=\s*["']([^"']+)["']([^>]*?)>/g;
  
  return html.replace(styleRegex, (fullMatch, tagName, inlineStyles, attributes) => {
    const className = `generated-class-${classCounter++}`;
    
    // Remove the style attribute and add class
    const newAttributes = attributes.trim();
    const classAttribute = newAttributes ? `class="${className}" ${newAttributes}` : `class="${className}"`;
    
    return `<${tagName} ${classAttribute}>`;
  });
}

export async function POST(request: NextRequest) {
  try {
    const { pageType, pageName } = await request.json();

    if (!pageType) {
      return NextResponse.json(
        { error: 'Page type is required' },
        { status: 400 }
      );
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: 'Anthropic API key not configured' },
        { status: 500 }
      );
    }

    const pageTypePrompts = {
      index: 'Create a modern, professional home page for a Shopify e-commerce store. Include a hero section, featured products grid, newsletter signup, and footer. Use clean, minimalistic design with proper spacing and modern typography.',
      product: 'Create a comprehensive product page for a Shopify store. Include product image gallery, product details, price, add to cart button, product description, reviews section, and related products. Use professional e-commerce layout.',
      collection: 'Create a product collection page for a Shopify store. Include collection banner, filter options, product grid with pagination, sorting options, and collection description. Use grid layout with product cards.',
      cart: 'Create a shopping cart page for a Shopify store. Include cart items list, quantity controls, price calculations, discount codes, checkout button, and shipping information. Use clean, functional design.',
      search: 'Create a search results page for a Shopify store. Include search bar, filter options, search results grid, pagination, and "no results" state. Focus on usability and clear results display.',
      '404': 'Create a 404 error page for a Shopify store. Include friendly error message, search bar, popular links, and return to home button. Use helpful, non-intimidating design.',
      blog: 'Create a blog listing page for a Shopify store. Include blog posts grid, categories filter, search functionality, and pagination. Use magazine-style layout with featured posts.',
      article: 'Create a blog article page for a Shopify store. Include article title, author info, publish date, article content, social sharing, comments section, and related articles. Use readable typography.',
      page: 'Create a static content page for a Shopify store (like About, Contact, or Privacy Policy). Include page title, content sections, and call-to-action buttons. Use clean, professional layout.',
      'list-collections': 'Create a collections listing page for a Shopify store. Include all collections in a grid layout with collection images, names, descriptions, and product counts. Use visual, appealing design.'
    };

    const systemPrompt = `You are an expert HTML/CSS developer. Your task is to create complete HTML pages with inline CSS only.

CRITICAL REQUIREMENTS:
1. Generate ONLY pure HTML with inline CSS - NO Liquid syntax whatsoever
2. Do not use any Shopify Liquid tags like {{ }}, {% %}, or | filters
3. Use static HTML content with placeholder text and data
4. Use inline CSS for ALL styling - no external stylesheets
5. Ensure the design is modern, professional, and e-commerce focused
6. Maintain accessibility standards
7. Use responsive design principles
8. Create a complete, functional page layout
9. Use modern, minimalistic design aesthetic similar to Shopify, Stripe, or Spline
10. Avoid rounded corners and use serious color palette
11. Do not include emojis, include them only if the user asks for it
12. Use semantic HTML5 elements

FORBIDDEN: 
- No {{ }} Liquid expressions
- No {% %} Liquid tags
- No Liquid filters like | money, | date, etc.
- No Shopify Liquid variables

ALLOWED:
- Pure HTML elements (div, section, header, main, etc.)
- Inline CSS styles
- Static text content
- Placeholder data like "Product Name", "$99.99", etc.

CRITICAL: Return ONLY pure HTML code wrapped in markdown code blocks. No explanations, descriptions, or additional text. Just the HTML.`;

    const pageSpecificPrompt = pageTypePrompts[pageType as keyof typeof pageTypePrompts] || 'Create a modern, professional page for a Shopify store.';
    
    const userPrompt = `${pageSpecificPrompt}

Page Type: ${pageType}
${pageName ? `Page Name: ${pageName}` : ''}

Requirements:
- Create a complete, functional page layout using ONLY pure HTML
- Use inline CSS for all styling
- Ensure responsive design
- Use modern, minimalistic design aesthetic
- Include all necessary sections for this page type
- Use static placeholder content (no dynamic data)
- NO Liquid syntax - only pure HTML

IMPORTANT: Generate only static HTML with placeholder content like "Product Name", "$99.99", "Sample Product Description", etc. Do not use any Liquid variables or expressions.

Provide ONLY the complete HTML code wrapped in markdown code blocks. No explanations or additional text.`;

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
    let generatedHtml = fullResponse;
    
    // Try to extract HTML from markdown code blocks
    const htmlMatch = fullResponse.match(/```html\s*([\s\S]*?)\s*```/);
    if (htmlMatch) {
      generatedHtml = htmlMatch[1].trim();
    } else {
      // If no markdown code blocks, try to extract HTML tags directly
      const htmlTagMatch = fullResponse.match(/<div[\s\S]*?<\/div>/);
      if (htmlTagMatch) {
        generatedHtml = htmlTagMatch[0];
      }
    }

    // Extract inline CSS and convert to separate CSS rules
    const extractedCSS = extractCSSFromHTML(generatedHtml);
    const cleanedHTML = removeInlineStyles(generatedHtml);

    console.log('Full response:', fullResponse);
    console.log('Extracted HTML:', cleanedHTML);
    console.log('Extracted CSS:', extractedCSS);

    return NextResponse.json({
      html: cleanedHTML,
      css: extractedCSS,
      success: true,
    });

  } catch (error) {
    console.error('Error in create page API:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to create page with AI',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
