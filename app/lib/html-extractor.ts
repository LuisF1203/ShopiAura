import { fixHtml, validateHtml } from './html-validator';
import { IconInfo, convertIconToLiquid, generateIconSnippet } from './icon-converter';

export interface ExtractedComponents {
  header: string;
  footer: string;
  productGrid: string;
  heroSection?: string;
  mainContent: string;
  sections: { [key: string]: string };
  icons: { [key: string]: IconInfo };
}

export function extractComponents(html: string, css?: string): ExtractedComponents {
  const components: ExtractedComponents = {
    header: '',
    footer: '',
    productGrid: '',
    mainContent: '',
    sections: {},
    icons: {}
  };

  // Extract header component
  components.header = extractByClass(html, 'header') || createDefaultHeader();

  // Extract footer component
  components.footer = extractByClass(html, 'footer') || createDefaultFooter();

  // Extract product grid component
  components.productGrid = extractByClass(html, 'product-grid') || createDefaultProductGrid();

  // Extract hero section if exists
  const heroSection = extractByClass(html, 'hero') || extractByClass(html, 'hero-section');
  if (heroSection) {
    components.heroSection = heroSection;
  }

  // Extract main content (everything that's not header/footer/product-grid)
  components.mainContent = extractMainContent(html);

  // Extract all other sections
  components.sections = extractAllSections(html);

  // Extract icons
  components.icons = extractIcons(html);

  // Add inline styles to each component
  if (css && css.trim()) {
    components.header = addInlineStyles(components.header, css);
    components.footer = addInlineStyles(components.footer, css);
    components.productGrid = addInlineStyles(components.productGrid, css);
    components.mainContent = addInlineStyles(components.mainContent, css);
    
    if (components.heroSection) {
      components.heroSection = addInlineStyles(components.heroSection, css);
    }
    
    Object.entries(components.sections).forEach(([key, content]) => {
      components.sections[key] = addInlineStyles(content, css);
    });
  }

  return components;
}

function extractByClass(html: string, className: string): string {
  // Try multiple patterns to find the component
  const patterns = [
    // Exact class match
    new RegExp(`<(?:header|footer|div|section)[^>]*class="[^"]*${className}[^"]*"[^>]*>([\\s\\S]*?)<\\/(?:header|footer|div|section)>`, 'i'),
    // Class contains the name
    new RegExp(`<(?:header|footer|div|section)[^>]*class="[^"]*\\b${className}\\b[^"]*"[^>]*>([\\s\\S]*?)<\\/(?:header|footer|div|section)>`, 'i'),
    // ID match as fallback
    new RegExp(`<(?:header|footer|div|section)[^>]*id="${className}"[^>]*>([\\s\\S]*?)<\\/(?:header|footer|div|section)>`, 'i')
  ];

  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match) {
      const content = match[0]; // Get the full match including opening and closing tags
      const cleaned = fixHtml(content);
      const validation = validateHtml(cleaned);
      
      if (validation.isValid) {
        return cleaned;
      } else {
        console.warn(`HTML validation failed for ${className}:`, validation.errors);
      }
    }
  }

  return '';
}

function extractMainContent(html: string): string {
  // Remove header, footer, and product-grid sections to get main content
  let mainContent = html;
  
  // Remove header
  mainContent = mainContent.replace(/<(?:header|div)[^>]*class="[^"]*header[^"]*"[^>]*>[\s\S]*?<\/(?:header|div)>/gi, '');
  
  // Remove footer
  mainContent = mainContent.replace(/<footer[^>]*class="[^"]*footer[^"]*"[^>]*>[\s\S]*?<\/footer>/gi, '');
  
  // Remove product grid
  mainContent = mainContent.replace(/<(?:div|section)[^>]*class="[^"]*product-grid[^"]*"[^>]*>[\s\S]*?<\/(?:div|section)>/gi, '');
  
  // Remove hero sections
  mainContent = mainContent.replace(/<(?:div|section)[^>]*class="[^"]*hero[^"]*"[^>]*>[\s\S]*?<\/(?:div|section)>/gi, '');
  
  // Clean up and return
  const cleaned = fixHtml(mainContent.trim());
  
  // If main content is empty or just whitespace, create a default
  if (!cleaned || cleaned.trim().length < 50) {
    return createDefaultMainContent();
  }
  
  return cleaned;
}

function extractAllSections(html: string): { [key: string]: string } {
  const sections: { [key: string]: string } = {};
  
  // Find all divs and sections with classes that might be sections
  const sectionPattern = /<(div|section)[^>]*class="[^"]*section[^"]*"[^>]*>[\s\S]*?<\/(div|section)>/gi;
  let match;
  let sectionIndex = 1;
  
  while ((match = sectionPattern.exec(html)) !== null) {
    const content = match[0];
    const cleaned = fixHtml(content);
    const validation = validateHtml(cleaned);
    
    if (validation.isValid && cleaned.length > 100) {
      const sectionName = `section-${sectionIndex}`;
      sections[sectionName] = cleaned;
      sectionIndex++;
    }
  }
  
  return sections;
}

function addInlineStyles(html: string, css: string): string {
  if (!html || !css) return html;
  
  // Clean CSS - remove comments and normalize whitespace
  const cleanCss = css
    .replace(/\/\*[\s\S]*?\*\//g, '') // Remove CSS comments
    .replace(/\s+/g, ' ') // Normalize whitespace
    .trim();
  
  // Create a style tag with the CSS
  const styleTag = `<style>\n${cleanCss}\n</style>`;
  
  // If the HTML already has a style tag, replace it
  if (html.includes('<style>')) {
    return html.replace(/<style>[\s\S]*?<\/style>/g, styleTag);
  }
  
  // Otherwise, add the style tag at the beginning
  return styleTag + '\n' + html;
}

// Default templates for missing components
function createDefaultHeader(): string {
  return `<header class="header">
  <div class="page-width">
    <div class="header__content">
      <div class="header__heading">
        <a href="/" class="header__heading-link">
          <h1>Your Store Name</h1>
        </a>
      </div>
      <nav class="header__inline-menu">
        <ul class="list-menu">
          <li><a href="/collections">Collections</a></li>
          <li><a href="/products">Products</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </nav>
      <div class="header__icons">
        <a href="/search" class="header__icon">Search</a>
        <a href="/account" class="header__icon">Account</a>
        <a href="/cart" class="header__icon">Cart (0)</a>
      </div>
    </div>
  </div>
</header>`;
}

function createDefaultFooter(): string {
  return `<footer class="footer">
  <div class="page-width">
    <div class="footer__content">
      <div class="footer-block">
        <h3>Quick Links</h3>
        <ul>
          <li><a href="/about">About Us</a></li>
          <li><a href="/contact">Contact</a></li>
          <li><a href="/shipping">Shipping</a></li>
          <li><a href="/returns">Returns</a></li>
        </ul>
      </div>
      <div class="footer-block">
        <h3>Customer Service</h3>
        <ul>
          <li><a href="/help">Help Center</a></li>
          <li><a href="/faq">FAQ</a></li>
          <li><a href="/size-guide">Size Guide</a></li>
          <li><a href="/track-order">Track Order</a></li>
        </ul>
      </div>
      <div class="footer-block">
        <h3>Newsletter</h3>
        <p>Subscribe to get updates on new products and offers.</p>
        <form class="newsletter-form">
          <input type="email" placeholder="Enter your email" required>
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </div>
    <div class="footer__bottom">
      <p>&copy; 2024 Your Store Name. All rights reserved.</p>
    </div>
  </div>
</footer>`;
}

function createDefaultProductGrid(): string {
  return `<div class="product-grid">
  <div class="page-width">
    <h2 class="section-title">Featured Products</h2>
    <div class="grid grid--4-col-desktop grid--3-col-tablet grid--2-col-mobile">
      <div class="grid__item">
        <div class="product-card">
          <div class="product-card__image">
            <div class="placeholder">Product Image</div>
          </div>
          <div class="product-card__content">
            <h3 class="product-card__title">Product Name</h3>
            <p class="product-card__vendor">Brand Name</p>
            <p class="product-card__price">$99.99</p>
            <button class="btn">Add to Cart</button>
          </div>
        </div>
      </div>
      <div class="grid__item">
        <div class="product-card">
          <div class="product-card__image">
            <div class="placeholder">Product Image</div>
          </div>
          <div class="product-card__content">
            <h3 class="product-card__title">Product Name</h3>
            <p class="product-card__vendor">Brand Name</p>
            <p class="product-card__price">$99.99</p>
            <button class="btn">Add to Cart</button>
          </div>
        </div>
      </div>
      <div class="grid__item">
        <div class="product-card">
          <div class="product-card__image">
            <div class="placeholder">Product Image</div>
          </div>
          <div class="product-card__content">
            <h3 class="product-card__title">Product Name</h3>
            <p class="product-card__vendor">Brand Name</p>
            <p class="product-card__price">$99.99</p>
            <button class="btn">Add to Cart</button>
          </div>
        </div>
      </div>
      <div class="grid__item">
        <div class="product-card">
          <div class="product-card__image">
            <div class="placeholder">Product Image</div>
          </div>
          <div class="product-card__content">
            <h3 class="product-card__title">Product Name</h3>
            <p class="product-card__vendor">Brand Name</p>
            <p class="product-card__price">$99.99</p>
            <button class="btn">Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`;
}

function createDefaultMainContent(): string {
  return `<div class="main-content">
  <div class="page-width">
    <div class="content-wrapper">
      <h1 class="page-title">Welcome to Our Store</h1>
      <div class="content-section">
        <p>This is your main content area. You can add any content here including text, images, videos, and more.</p>
        <p>Replace this placeholder content with your actual content.</p>
      </div>
    </div>
  </div>
</div>`;
}

function extractIcons(html: string): { [key: string]: IconInfo } {
  const icons: { [key: string]: IconInfo } = {};
  
  // Find all elements with data-icon-type="react-icon"
  const iconPattern = /<[^>]+data-icon-type="react-icon"[^>]*>/gi;
  let match;
  let iconIndex = 1;
  
  while ((match = iconPattern.exec(html)) !== null) {
    const element = match[0];
    
    // Extract icon attributes
    const categoryMatch = element.match(/data-icon-category="([^"]*)"/);
    const nameMatch = element.match(/data-icon-name="([^"]*)"/);
    const prefixMatch = element.match(/data-icon-prefix="([^"]*)"/);
    
    if (categoryMatch && nameMatch && prefixMatch) {
      const category = categoryMatch[1];
      const name = nameMatch[1];
      const prefix = prefixMatch[1];
      
      // Create a unique key for this icon
      const iconKey = `icon-${iconIndex}`;
      
      // Create IconInfo object
      icons[iconKey] = {
        category,
        name,
        component: null, // This will be resolved during export
        prefix
      };
      
      iconIndex++;
    }
  }
  
  return icons;
}

export function generateComponentReadme(): string {
  return `# Componentes HTML para Shopify

## Estructura del Proyecto

Este ZIP contiene todos los componentes HTML organizados por sección para facilitar la conversión a Liquid.

### Archivos Incluidos

- \`components/header.html\` - Componente del encabezado (con estilos inline)
- \`components/footer.html\` - Componente del pie de página (con estilos inline)
- \`components/product-grid.html\` - Grid de productos (con estilos inline)
- \`components/main-content.html\` - Contenido principal (con estilos inline)
- \`components/hero-section.html\` - Sección hero (si existe, con estilos inline)
- \`components/section-*.html\` - Otras secciones encontradas (con estilos inline)

**Nota**: Cada archivo HTML contiene sus propios estilos CSS inline en etiquetas \`<style>\`, haciendo que cada componente sea completamente autónomo.

## Conversión a Liquid

### Paso 1: Renombrar Archivos
1. Cambiar la extensión de \`.html\` a \`.liquid\`
2. Colocar los archivos en la carpeta \`sections/\` de tu tema Shopify

### Paso 2: Agregar Schema JSON
Al final de cada archivo .liquid, agregar:

\`\`\`json
{% schema %}
{
  "name": "Section Name",
  "class": "section-section-name",
  "settings": [
    {
      "type": "text",
      "id": "heading",
      "label": "Heading",
      "default": "Default Heading"
    }
  ]
}
{% endschema %}
\`\`\`

### Paso 3: Reemplazar Contenido Estático
Reemplazar texto estático con variables Liquid:

- \`"Your Store Name"\` → \`{{ shop.name }}\`
- \`"Product Name"\` → \`{{ product.title }}\`
- \`"$99.99"\` → \`{{ product.price | money }}\`
- \`"Brand Name"\` → \`{{ product.vendor }}\`
- \`href="/products"\` → \`href="{{ routes.all_products_collection_url }}"}\`
- \`href="/cart"\` → \`href="{{ routes.cart_url }}"}\`

### Paso 4: Agregar Loops y Condicionales
Para listas dinámicas, usar loops Liquid:

\`\`\`liquid
{% for product in collections.featured.products limit: 4 %}
  <div class="product-card">
    <h3>{{ product.title }}</h3>
    <p>{{ product.price | money }}</p>
  </div>
{% endfor %}
\`\`\`

### Paso 5: Configurar Layout Principal
En \`layout/theme.liquid\`, agregar las secciones:

\`\`\`liquid
{% section 'header' %}

<main id="MainContent">
  {{ content_for_layout }}
</main>

{% section 'footer' %}
\`\`\`

## Estilos CSS

Los estilos están incluidos **inline** dentro de cada archivo HTML como etiquetas \`<style>\`. Esto hace que cada componente sea autónomo y fácil de usar.

### Ventajas de Estilos Inline:
- ✅ **Componentes autónomos**: Cada archivo HTML contiene sus propios estilos
- ✅ **Fácil de usar**: No necesitas archivos CSS separados
- ✅ **Sin dependencias**: Cada componente funciona independientemente
- ✅ **Fácil de convertir**: Al convertir a Liquid, los estilos se mantienen inline

### Para usar en Shopify:
1. Los estilos ya están incluidos en cada archivo HTML
2. No necesitas archivos CSS separados
3. Al convertir a .liquid, los estilos se mantienen inline

## Variables CSS

El CSS usa variables CSS que se pueden personalizar:

\`\`\`css
:root {
  --color-primary: #121212;
  --color-secondary: #666666;
  --font-primary: 'Helvetica', sans-serif;
}
\`\`\`

## Recursos Adicionales

- [Documentación Liquid de Shopify](https://shopify.dev/docs/themes/liquid)
- [Estructura de Temas Shopify](https://shopify.dev/docs/themes/architecture)
- [Sistema de Secciones](https://shopify.dev/docs/themes/architecture/sections)

## Soporte

Si tienes preguntas sobre la conversión, consulta la documentación oficial de Shopify o contacta a nuestro equipo de soporte.
`;
}
