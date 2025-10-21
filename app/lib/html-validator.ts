export function validateHtml(html: string): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  // Check for basic HTML structure
  if (!html.trim()) {
    errors.push('HTML is empty');
    return { isValid: false, errors };
  }
  
  // Check for unclosed tags
  const openTags: string[] = [];
  const selfClosingTags = ['br', 'hr', 'img', 'input', 'meta', 'link', 'area', 'base', 'col', 'embed', 'source', 'track', 'wbr'];
  
  const tagRegex = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)[^>]*>/g;
  let match;
  
  while ((match = tagRegex.exec(html)) !== null) {
    const isClosing = match[1] === '/';
    const tagName = match[2].toLowerCase();
    
    if (isClosing) {
      const lastOpenTag = openTags.pop();
      if (lastOpenTag !== tagName) {
        errors.push(`Mismatched closing tag: expected ${lastOpenTag}, found ${tagName}`);
      }
    } else if (!selfClosingTags.includes(tagName)) {
      openTags.push(tagName);
    }
  }
  
  // Check for remaining open tags
  if (openTags.length > 0) {
    errors.push(`Unclosed tags: ${openTags.join(', ')}`);
  }
  
  // Check for common issues
  if (html.includes('<script')) {
    errors.push('Script tags are not allowed in Shopify sections');
  }
  
  if (html.includes('<style')) {
    errors.push('Style tags should be in assets, not sections');
  }
  
  // Check for proper Liquid syntax
  const liquidTags = html.match(/\{\%[^%]*\%\}/g) || [];
  for (const tag of liquidTags) {
    if (!tag.includes('end')) {
      const tagName = tag.match(/\{\%\s*(\w+)/)?.[1];
      if (tagName && ['if', 'for', 'unless', 'case', 'capture'].includes(tagName)) {
        const closingTag = `{% end${tagName} %}`;
        if (!html.includes(closingTag)) {
          errors.push(`Missing closing tag for ${tagName}: ${closingTag}`);
        }
      }
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

export function fixHtml(html: string): string {
  let fixed = html.trim();
  
  // Remove script and style tags
  fixed = fixed.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
  fixed = fixed.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
  
  // Fix self-closing tags
  fixed = fixed.replace(/<br\s*\/?>/gi, '<br>');
  fixed = fixed.replace(/<hr\s*\/?>/gi, '<hr>');
  fixed = fixed.replace(/<img([^>]*?)\s*\/?>/gi, '<img$1>');
  
  // Track all open tags and close them properly
  const stack: string[] = [];
  const selfClosingTags = ['br', 'hr', 'img', 'input', 'meta', 'link', 'area', 'base', 'col', 'embed', 'source', 'track', 'wbr'];
  
  // Process each tag and maintain the stack
  fixed = fixed.replace(/<(\/?)([a-zA-Z][a-zA-Z0-9]*)[^>]*>/g, (match, isClosing, tagName) => {
    const lowerTagName = tagName.toLowerCase();
    
    if (isClosing) {
      // Closing tag - find and remove from stack
      const stackIndex = stack.lastIndexOf(lowerTagName);
      if (stackIndex !== -1) {
        stack.splice(stackIndex, 1);
      }
      return match;
    } else if (selfClosingTags.includes(lowerTagName)) {
      // Self-closing tag - don't add to stack
      return match;
    } else {
      // Opening tag - add to stack
      stack.push(lowerTagName);
      return match;
    }
  });
  
  // Close any remaining open tags in reverse order
  while (stack.length > 0) {
    const tag = stack.pop();
    if (tag) {
      fixed += `</${tag}>`;
    }
  }
  
  // Ensure proper structure
  if (!fixed.match(/^<[^>]+>/)) {
    fixed = `<div>${fixed}</div>`;
  }
  
  return fixed;
}
