import prettier from 'prettier';
import { validateHtml, fixHtml } from './html-validator';
import { convertIconToLiquid, generateIconSnippet, getIconByKey } from './icon-converter';

export interface ShopifyThemeStructure {
  layout: {
    'theme.liquid': string;
  };
  templates: {
    [key: string]: string; // JSON templates
  };
  sections: {
    [key: string]: string; // Liquid sections
  };
  snippets: {
    [key: string]: string;
  };
  assets: {
    'theme.css': string;
    'theme.js': string;
  };
  config: {
    'settings_schema.json': string;
    'settings_data.json': string;
  };
  locales: {
    'en.default.json': string;
  };
}

export function htmlToLiquid(html: string): string {
  // Clean and validate HTML first
  let liquid = html.trim();
  
  // Ensure proper HTML structure
  if (!liquid.startsWith('<')) {
    liquid = `<div>${liquid}</div>`;
  }
  
  // Convert product placeholders to Liquid objects
  liquid = liquid.replace(/Product Title/g, '{{ product.title }}');
  liquid = liquid.replace(/\$99\.99/g, '{{ product.price | money }}');
  liquid = liquid.replace(/Product description goes here/g, '{{ product.description | truncate: 100 }}');
  liquid = liquid.replace(/Product Image/g, '{{ product.featured_image | img_url: \'400x400\' | img_tag: product.title }}');
  
  // Convert navigation placeholders
  liquid = liquid.replace(/href="\/collections"/g, 'href="{{ routes.collections_url }}"');
  liquid = liquid.replace(/href="\/products"/g, 'href="{{ routes.all_products_collection_url }}"');
  liquid = liquid.replace(/href="\/cart"/g, 'href="{{ routes.cart_url }}"');
  liquid = liquid.replace(/href="\/search"/g, 'href="{{ routes.search_url }}"');
  liquid = liquid.replace(/href="\/account"/g, 'href="{{ routes.account_url }}"');
  
  // Convert React icons to Liquid snippets
  liquid = convertIconsToLiquid(liquid);
  
  return liquid;
}

function convertIconsToLiquid(html: string): string {
  let liquid = html;
  
  // Find all icon elements with data-icon-type="react-icon"
  const iconPattern = /<div[^>]*data-icon-type="react-icon"[^>]*>[\s\S]*?<\/div>/gi;
  
  liquid = liquid.replace(iconPattern, (match) => {
    // Extract icon attributes
    const categoryMatch = match.match(/data-icon-category="([^"]*)"/);
    const nameMatch = match.match(/data-icon-name="([^"]*)"/);
    const prefixMatch = match.match(/data-icon-prefix="([^"]*)"/);
    
    if (categoryMatch && nameMatch && prefixMatch) {
      const category = categoryMatch[1];
      const name = nameMatch[1];
      const prefix = prefixMatch[1];
      
      // Get icon info
      const iconInfo = getIconByKey(category, name);
      
      if (iconInfo) {
        // Convert to Liquid snippet
        return convertIconToLiquid(iconInfo);
      }
    }
    
    // If we can't convert, return the original match
    return match;
  });
  
  return liquid;
}

export function extractSections(html: string): { [key: string]: string } {
  const sections: { [key: string]: string } = {};
  
  // Create default templates
  const defaultHeader = `<header class="header color-{{ section.settings.color_scheme }} gradient">
  <div class="page-width">
    <div class="header__content">
      <div class="header__heading">
        <a href="{{ routes.root_url }}" class="header__heading-link">
          <h1>{{ shop.name }}</h1>
        </a>
      </div>
      <nav class="header__inline-menu">
        <ul class="list-menu">
          <li><a href="{{ routes.collections_url }}">Collections</a></li>
          <li><a href="{{ routes.all_products_collection_url }}">Products</a></li>
        </ul>
      </nav>
      <div class="header__icons">
        <a href="{{ routes.cart_url }}" class="header__icon">Cart</a>
      </div>
    </div>
  </div>
</header>`;

  const defaultFooter = `<footer class="footer color-{{ section.settings.color_scheme }} gradient">
  <div class="page-width">
    <div class="footer__content">
      <div class="footer-block">
        <h3>Quick Links</h3>
        <ul>
          <li><a href="/about">About Us</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      <p>&copy; {{ 'now' | date: "%Y" }} {{ shop.name }}. All rights reserved.</p>
    </div>
  </div>
</footer>`;

  const defaultProductGrid = `<div class="product-grid color-{{ section.settings.color_scheme }} gradient">
  <div class="page-width">
    <div class="grid grid--1-col-desktop grid--2-col-tablet grid--3-col-mobile">
      {% for product in collections[section.settings.collection].products limit: section.settings.products_to_show %}
        <div class="grid__item">
          <div class="product-card">
            <div class="product-card__image">
              {% if product.featured_image %}
                {{ product.featured_image | img_url: '400x400' | img_tag: product.title }}
              {% else %}
                <div class="placeholder">{{ 'product-1' | placeholder_svg_tag }}</div>
              {% endif %}
            </div>
            <div class="product-card__content">
              <h3 class="product-card__title">
                <a href="{{ product.url }}">{{ product.title }}</a>
              </h3>
              {% if section.settings.show_vendor %}
                <p class="product-card__vendor">{{ product.vendor }}</p>
              {% endif %}
              <p class="product-card__price">
                {{ product.price | money }}
              </p>
            </div>
          </div>
        </div>
      {% endfor %}
    </div>
  </div>
</div>`;
  
  // Try to extract header section with improved regex
  const headerRegex = /<(?:header|div)[^>]*class="[^"]*header[^"]*"[^>]*>[\s\S]*?<\/(?:header|div)>/i;
  const headerMatch = html.match(headerRegex);
  
  if (headerMatch) {
    const headerContent = cleanHtml(headerMatch[0]);
    const validation = validateHtml(headerContent);
    if (validation.isValid) {
      sections['header.liquid'] = wrapSection(headerContent, 'header', {
        logo: 'image_picker',
        logo_width: 'range',
        menu: 'link_list',
        color_scheme: 'color_scheme'
      });
    } else {
      console.warn('Header HTML invalid, using default template');
      sections['header.liquid'] = wrapSection(defaultHeader, 'header', {
        logo: 'image_picker',
        logo_width: 'range',
        menu: 'link_list',
        color_scheme: 'color_scheme'
      });
    }
  } else {
    sections['header.liquid'] = wrapSection(defaultHeader, 'header', {
      logo: 'image_picker',
      logo_width: 'range',
      menu: 'link_list',
      color_scheme: 'color_scheme'
    });
  }
  
  // Try to extract footer section with improved regex
  const footerRegex = /<footer[^>]*class="[^"]*footer[^"]*"[^>]*>[\s\S]*?<\/footer>/i;
  const footerMatch = html.match(footerRegex);
  
  if (footerMatch) {
    const footerContent = cleanHtml(footerMatch[0]);
    const validation = validateHtml(footerContent);
    if (validation.isValid) {
      sections['footer.liquid'] = wrapSection(footerContent, 'footer', {
        color_scheme: 'color_scheme',
        newsletter_enable: 'checkbox',
        show_social: 'checkbox'
      });
    } else {
      console.warn('Footer HTML invalid, using default template');
      sections['footer.liquid'] = wrapSection(defaultFooter, 'footer', {
        color_scheme: 'color_scheme',
        newsletter_enable: 'checkbox',
        show_social: 'checkbox'
      });
    }
  } else {
    sections['footer.liquid'] = wrapSection(defaultFooter, 'footer', {
      color_scheme: 'color_scheme',
      newsletter_enable: 'checkbox',
      show_social: 'checkbox'
    });
  }
  
  // Try to extract product grid section
  const productGridRegex = /<(?:div|section)[^>]*class="[^"]*product-grid[^"]*"[^>]*>[\s\S]*?<\/(?:div|section)>/i;
  const productGridMatch = html.match(productGridRegex);
  
  if (productGridMatch) {
    const productGridContent = cleanHtml(productGridMatch[0]);
    const validation = validateHtml(productGridContent);
    if (validation.isValid) {
      sections['product-grid.liquid'] = wrapSection(productGridContent, 'product-grid', {
        collection: 'collection',
        products_to_show: 'range',
        columns_desktop: 'range',
        show_vendor: 'checkbox',
        show_rating: 'checkbox',
        color_scheme: 'color_scheme'
      });
    } else {
      console.warn('Product grid HTML invalid, using default template');
      sections['product-grid.liquid'] = wrapSection(defaultProductGrid, 'product-grid', {
        collection: 'collection',
        products_to_show: 'range',
        columns_desktop: 'range',
        show_vendor: 'checkbox',
        show_rating: 'checkbox',
        color_scheme: 'color_scheme'
      });
    }
  } else {
    sections['product-grid.liquid'] = wrapSection(defaultProductGrid, 'product-grid', {
      collection: 'collection',
      products_to_show: 'range',
      columns_desktop: 'range',
      show_vendor: 'checkbox',
      show_rating: 'checkbox',
      color_scheme: 'color_scheme'
    });
  }
  
  return sections;
}

function cleanHtml(html: string): string {
  // Use the HTML validator to fix common issues
  let cleaned = fixHtml(html);
  
  // Validate the HTML
  const validation = validateHtml(cleaned);
  if (!validation.isValid) {
    console.warn('HTML validation errors:', validation.errors);
  }
  
  return cleaned;
}

function wrapSection(content: string, sectionName: string, settings: { [key: string]: string }): string {
  const schema = generateSectionSchema(sectionName, settings);
  
  // Ensure content is properly formatted
  const cleanContent = content.trim();
  
  return `${cleanContent}

{% schema %}
${JSON.stringify(schema, null, 2)}
{% endschema %}`;
}

function generateSectionSchema(sectionName: string, settings: { [key: string]: string }): any {
  const schema: any = {
    name: sectionName,
    class: `section-${sectionName}`,
    settings: []
  };
  
  Object.entries(settings).forEach(([key, type]) => {
    const setting: any = {
      type,
      id: key,
      label: key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
    };
    
    // Add default values based on type
    switch (type) {
      case 'range':
        setting.min = 1;
        setting.max = 10;
        setting.step = 1;
        setting.default = 4;
        setting.unit = 'px';
        break;
      case 'checkbox':
        setting.default = true;
        break;
      case 'image_picker':
        // No default needed
        break;
      case 'link_list':
        setting.default = 'main-menu';
        break;
      case 'color_scheme':
        setting.default = 'background-1';
        break;
      case 'collection':
        // No default needed
        break;
    }
    
    schema.settings.push(setting);
  });
  
  return schema;
}

export function generateConfig(): string {
  // Use the Dawn theme schema directly
  const fs = require('fs');
  const path = require('path');
  
  try {
    const schemaPath = path.join(process.cwd(), 'app/templates/config/settings_schema.json');
    const schemaContent = fs.readFileSync(schemaPath, 'utf8');
    return schemaContent;
  } catch (error) {
    console.error('Error reading Dawn schema, falling back to basic schema:', error);
    
    // Fallback to basic schema if Dawn schema is not available
  const config = [
    {
      name: "theme_info",
      theme_name: "ShopiAura Theme",
      theme_version: "1.0.0",
      theme_author: "ShopiAura",
      theme_documentation_url: "https://shopiaura.com/docs",
      theme_support_url: "https://shopiaura.com/support"
      }
    ];
    
    return JSON.stringify(config, null, 2);
  }
}

export function generateSettingsData(): string {
  // Use the Dawn theme settings data directly
  const fs = require('fs');
  const path = require('path');
  
  try {
    const dataPath = path.join(process.cwd(), 'app/templates/config/settings_data.json');
    const dataContent = fs.readFileSync(dataPath, 'utf8');
    return dataContent;
  } catch (error) {
    console.error('Error reading Dawn settings data, falling back to basic data:', error);
    
    // Fallback to basic settings if Dawn data is not available
    const settingsData = {
      current: {
        "sections": {},
        "content_for_index": [],
        "color_scheme": "background-1"
      }
    };
    
    return JSON.stringify(settingsData, null, 2);
  }
}

export function generateJSONTemplate(
  customSections?: Array<{id: string, type: string, settings?: any}>
): string {
  if (!customSections || customSections.length === 0) {
    // Si no hay contenido en GrapesJS, crear index vacío básico
    return JSON.stringify({
      sections: {},
      order: []
    }, null, 2);
  }
  
  // Convertir las secciones de GrapesJS directamente a index.json
  const sections: any = {};
  const order: string[] = [];
  
  customSections.forEach((section, index) => {
    const sectionId = section.id || `section-${index}`;
    sections[sectionId] = {
      type: section.type,
      settings: section.settings || {}
    };
    order.push(sectionId);
  });
  
  return JSON.stringify({ sections, order }, null, 2);
}

export function generateMainContentSection(): string {
  return `<div class="main-content">
  <div class="page-width">
    {{ content_for_index }}
  </div>
</div>

{% schema %}
{
  "name": "Main Content",
  "settings": []
}
{% endschema %}`;
}

export function generateMainProductSection(): string {
  return `<div class="product-template">
  <div class="page-width">
    <div class="product__grid">
      <div class="product__media">
        {% if product.featured_media %}
          {{ product.featured_media | img_url: '600x600' | img_tag: product.title }}
        {% endif %}
      </div>
      <div class="product__info">
        <h1>{{ product.title }}</h1>
        <div class="product__price">{{ product.price | money }}</div>
        <div class="product__description">{{ product.description }}</div>
        {% form 'product', product %}
          <select name="id">
            {% for variant in product.variants %}
              <option value="{{ variant.id }}">{{ variant.title }} - {{ variant.price | money }}</option>
            {% endfor %}
          </select>
          <input type="number" name="quantity" value="1" min="1">
          <button type="submit">Add to Cart</button>
        {% endform %}
      </div>
    </div>
  </div>
</div>

{% schema %}
{
  "name": "Main Product",
  "settings": []
}
{% endschema %}`;
}

export function generateMainCollectionSection(): string {
  return `<div class="collection-template">
  <div class="page-width">
    <h1>{{ collection.title }}</h1>
    {% if collection.description != blank %}
      <div class="collection__description">{{ collection.description }}</div>
    {% endif %}
    <div class="collection__products">
      {% for product in collection.products %}
        <div class="product-card">
          <div class="product-card__image">
            {% if product.featured_image %}
              {{ product.featured_image | img_url: '400x400' | img_tag: product.title }}
            {% endif %}
          </div>
          <div class="product-card__content">
            <h3><a href="{{ product.url }}">{{ product.title }}</a></h3>
            <p>{{ product.price | money }}</p>
          </div>
        </div>
      {% endfor %}
    </div>
  </div>
</div>

{% schema %}
{
  "name": "Main Collection",
  "settings": []
}
{% endschema %}`;
}

export function generateMainCartSection(): string {
  return `<div class="cart-template">
  <div class="page-width">
    <h1>{{ 'cart.general.title' | t }}</h1>
    {% if cart.item_count > 0 %}
      <form action="/cart" method="post" novalidate class="cart">
        <div class="cart__items">
          {% for item in cart.items %}
            <div class="cart__item">
              <div class="cart__item-image">
                {{ item.image | img_url: '150x150' | img_tag: item.title }}
              </div>
              <div class="cart__item-details">
                <h3>{{ item.product.title }}</h3>
                <p>{{ item.variant.title }}</p>
                <p>{{ item.price | money }}</p>
                <input type="number" name="updates[{{ item.key }}]" value="{{ item.quantity }}" min="0">
                <a href="/cart/change?line={{ forloop.index }}&quantity=0">Remove</a>
              </div>
            </div>
          {% endfor %}
        </div>
        <div class="cart__total">
          <p>{{ 'cart.general.subtotal' | t }}: {{ cart.total_price | money }}</p>
          <button type="submit" name="update">{{ 'cart.general.update' | t }}</button>
          <button type="submit" name="checkout">{{ 'cart.general.checkout' | t }}</button>
        </div>
      </form>
    {% else %}
      <p>{{ 'cart.general.empty' | t }}</p>
    {% endif %}
  </div>
</div>

{% schema %}
{
  "name": "Main Cart",
  "settings": []
}
{% endschema %}`;
}

export function generateMainPageSection(): string {
  return `<div class="page-template">
  <div class="page-width">
    <h1>{{ page.title }}</h1>
    <div class="page__content">
      {{ page.content }}
    </div>
  </div>
</div>

{% schema %}
{
  "name": "Main Page",
  "settings": []
}
{% endschema %}`;
}

export function generateMain404Section(): string {
  return `<div class="404-template">
  <div class="page-width">
    <h1>{{ 'general.404.title' | t }}</h1>
    <p>{{ 'general.404.subtext' | t }}</p>
    <a href="{{ routes.root_url }}" class="btn">{{ 'general.404.link' | t }}</a>
  </div>
</div>

{% schema %}
{
  "name": "Main 404",
  "settings": []
}
{% endschema %}`;
}

export function generateMainBlogSection(): string {
  return `<div class="blog-template">
  <div class="page-width">
    <h1>{{ blog.title }}</h1>
    {% if blog.description != blank %}
      <div class="blog__description">{{ blog.description }}</div>
    {% endif %}
    <div class="blog__articles">
      {% for article in blog.articles %}
        <article class="article-card">
          <h2><a href="{{ article.url }}">{{ article.title }}</a></h2>
          <p>{{ article.excerpt | truncate: 150 }}</p>
          <time>{{ article.published_at | date: '%B %d, %Y' }}</time>
        </article>
      {% endfor %}
    </div>
  </div>
</div>

{% schema %}
{
  "name": "Main Blog",
  "settings": []
}
{% endschema %}`;
}

export function generateMainArticleSection(): string {
  return `<div class="article-template">
  <div class="page-width">
    <h1>{{ article.title }}</h1>
    <div class="article__meta">
      <time>{{ article.published_at | date: '%B %d, %Y' }}</time>
      {% if article.author != blank %}
        <span>{{ 'blogs.article.by_author' | t: author: article.author }}</span>
      {% endif %}
    </div>
    <div class="article__content">
      {{ article.content }}
    </div>
  </div>
</div>

{% schema %}
{
  "name": "Main Article",
  "settings": []
}
{% endschema %}`;
}

export function generateAssets(css: string): { css: string; js: string } {
  // Clean up and format CSS
  let formattedCss = css || '';
  
  // Add comprehensive base styles if CSS is empty
  if (!formattedCss.trim()) {
    formattedCss = `/* ShopiAura Theme Base Styles */
:root {
  --color-base-text: {{ settings.colors_text.red }}, {{ settings.colors_text.green }}, {{ settings.colors_text.blue }};
  --color-base-background-1: {{ settings.colors_background_1.red }}, {{ settings.colors_background_1.green }}, {{ settings.colors_background_1.blue }};
  --color-base-background-2: {{ settings.colors_background_2.red }}, {{ settings.colors_background_2.green }}, {{ settings.colors_background_2.blue }};
  --color-base-accent-1: {{ settings.colors_accent_1.red }}, {{ settings.colors_accent_1.green }}, {{ settings.colors_accent_1.blue }};
  --color-base-accent-2: {{ settings.colors_accent_2.red }}, {{ settings.colors_accent_2.green }}, {{ settings.colors_accent_2.blue }};
  --color-base-outline-button-labels: {{ settings.colors_outline_button_labels.red }}, {{ settings.colors_outline_button_labels.green }}, {{ settings.colors_outline_button_labels.blue }};
  --color-base-outline-button-borders: {{ settings.colors_outline_button_borders.red }}, {{ settings.colors_outline_button_borders.green }}, {{ settings.colors_outline_button_borders.blue }};
  --color-base-solid-button-labels: {{ settings.colors_solid_button_labels.red }}, {{ settings.colors_solid_button_labels.green }}, {{ settings.colors_solid_button_labels.blue }};
  --color-base-solid-button-background: {{ settings.colors_solid_button_background.red }}, {{ settings.colors_solid_button_background.green }}, {{ settings.colors_solid_button_background.blue }};
  --color-base-gradient: {{ settings.colors_gradient }};
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: var(--font-body-family);
  font-style: var(--font-body-style);
  font-weight: var(--font-body-weight);
  line-height: 1.6;
  color: rgb(var(--color-base-text));
  background-color: rgb(var(--color-base-background-1));
}

/* Shopify Utility Classes */
.page-width {
  max-width: 120rem;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.visually-hidden {
  position: absolute !important;
  overflow: hidden;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  border: 0;
  clip: rect(0 0 0 0);
  word-wrap: normal !important;
}


/* Color Scheme Classes */
.color-background-1 {
  background-color: rgb(var(--color-base-background-1));
}

.color-background-2 {
  background-color: rgb(var(--color-base-background-2));
}

.color-accent-1 {
  background-color: rgb(var(--color-base-accent-1));
}

.color-accent-2 {
  background-color: rgb(var(--color-base-accent-2));
}

.gradient {
  background: var(--color-base-gradient);
}

/* Header Styles */
.header {
  background-color: rgb(var(--color-base-background-1));
  border-bottom: 0.1rem solid rgba(var(--color-base-text), 0.08);
  padding: 2rem 0;
}

.header__content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 2rem;
}

.header__heading h1 {
  margin: 0;
  font-family: var(--font-heading-family);
  font-style: var(--font-heading-style);
  font-weight: var(--font-heading-weight);
  font-size: calc(var(--font-heading-scale) * 2.4rem);
  color: rgb(var(--color-base-text));
}

.header__heading-link {
  text-decoration: none;
  color: inherit;
}

.header__inline-menu ul {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 2rem;
  flex-wrap: wrap;
}

.header__inline-menu a {
  color: rgb(var(--color-base-text));
  text-decoration: none;
  font-weight: 500;
}

.header__inline-menu a:hover {
  color: rgb(var(--color-base-accent-1));
}

.header__icons {
  display: flex;
  gap: 1.5rem;
  align-items: center;
}

.header__icon {
  color: rgb(var(--color-base-text));
  text-decoration: none;
  font-weight: 500;
}

/* Footer Styles */
.footer {
  background-color: rgb(var(--color-base-background-2));
  padding: 4rem 0 2rem;
  margin-top: 6rem;
}

.footer__content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(25rem, 1fr));
  gap: 4rem;
  margin-bottom: 3rem;
}

.footer-block h3 {
  margin: 0 0 1.6rem 0;
  font-family: var(--font-heading-family);
  font-size: calc(var(--font-heading-scale) * 1.8rem);
  color: rgb(var(--color-base-text));
}

.footer-block ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.footer-block li {
  margin-bottom: 0.8rem;
}

.footer-block a {
  color: rgb(var(--color-base-text));
  text-decoration: none;
}

.footer-block a:hover {
  color: rgb(var(--color-base-accent-1));
}

.footer__bottom {
  border-top: 0.1rem solid rgba(var(--color-base-text), 0.08);
  padding-top: 2rem;
  text-align: center;
  color: rgba(var(--color-base-text), 0.7);
}

/* Product Grid Styles */
.product-grid {
  padding: 4rem 0;
}

.grid {
  display: grid;
  gap: 3rem;
}

.grid--1-col-desktop {
  grid-template-columns: 1fr;
}

.grid--2-col-tablet {
  grid-template-columns: repeat(2, 1fr);
}

.grid--3-col-mobile {
  grid-template-columns: repeat(3, 1fr);
}

@media screen and (max-width: 74.99em) {
  .grid--2-col-tablet {
    grid-template-columns: 1fr;
  }
}

@media screen and (max-width: 44.99em) {
  .grid--3-col-mobile {
    grid-template-columns: 1fr;
  }
}

.product-card {
  border: 0.1rem solid rgba(var(--color-base-text), 0.08);
  border-radius: 0.8rem;
  overflow: hidden;
  background-color: rgb(var(--color-base-background-1));
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.product-card:hover {
  transform: translateY(-0.2rem);
  box-shadow: 0 0.4rem 1.2rem rgba(var(--color-base-text), 0.15);
}

.product-card__image {
  height: 20rem;
  background-color: rgb(var(--color-base-background-2));
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.product-card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-card__content {
  padding: 2rem;
}

.product-card__title {
  margin: 0 0 1rem 0;
  font-family: var(--font-heading-family);
  font-size: calc(var(--font-heading-scale) * 1.6rem);
  color: rgb(var(--color-base-text));
}

.product-card__title a {
  color: inherit;
  text-decoration: none;
}

.product-card__vendor {
  margin: 0 0 1rem 0;
  color: rgba(var(--color-base-text), 0.7);
  font-size: 1.4rem;
}

.product-card__price {
  margin: 0 0 1.5rem 0;
  font-weight: 600;
  color: rgb(var(--color-base-text));
  font-size: 1.6rem;
}

/* Button Styles */
.btn {
  background-color: rgb(var(--color-base-solid-button-background));
  color: rgb(var(--color-base-solid-button-labels));
  border: 0.1rem solid transparent;
  padding: 1.2rem 2.4rem;
  border-radius: 0.4rem;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  font-family: inherit;
  font-size: 1.4rem;
  font-weight: 500;
  text-align: center;
  transition: all 0.3s ease;
}

.btn:hover {
  background-color: rgba(var(--color-base-solid-button-background), 0.8);
  transform: translateY(-0.1rem);
}

.btn--outline {
  background-color: transparent;
  color: rgb(var(--color-base-outline-button-labels));
  border-color: rgb(var(--color-base-outline-button-borders));
}

.btn--outline:hover {
  background-color: rgb(var(--color-base-outline-button-labels));
  color: rgb(var(--color-base-outline-button-borders));
}

/* Responsive Design */
@media screen and (max-width: 74.99em) {
  .page-width {
    padding: 0 1.2rem;
  }
  
  .header__content {
    flex-direction: column;
    text-align: center;
  }
  
  .header__inline-menu ul {
    justify-content: center;
  }
}

@media screen and (max-width: 44.99em) {
  .page-width {
    padding: 0 1rem;
  }
  
  .header__heading h1 {
    font-size: calc(var(--font-heading-scale) * 2rem);
  }
  
  .footer__content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .product-card__content {
    padding: 1.5rem;
  }
}`;
  }
  
  // Skip prettier formatting for now to avoid async issues
  // formattedCss is already properly formatted
  
  // Generate basic JavaScript for theme functionality
  const js = `// ShopiAura Theme JavaScript
document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu toggle
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  
  if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', function() {
      mobileMenu.classList.toggle('active');
    });
  }
  
  // Product quick add functionality
  const quickAddButtons = document.querySelectorAll('.quick-add-button');
  quickAddButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const productId = this.dataset.productId;
      if (productId) {
        addToCart(productId);
      }
    });
  });
  
  // Add to cart function
  function addToCart(productId) {
    fetch('/cart/add.js', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id: productId,
        quantity: 1
      })
    })
    .then(response => response.json())
    .then(data => {
      // Update cart count or show success message
      console.log('Product added to cart:', data);
    })
    .catch(error => {
      console.error('Error adding to cart:', error);
    });
  }
});`;

  return {
    css: formattedCss,
    js
  };
}

export function generateLayout(html: string): string {
  // Extract main content from HTML
  const mainContent = html.replace(/<div class="header"[^>]*>[\s\S]*?<\/div>/, '')
                         .replace(/<footer class="footer"[^>]*>[\s\S]*?<\/footer>/, '')
                         .trim();
  
  return `<!doctype html>
<html class="no-js" lang="{{ request.locale.iso_code }}">
  <head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="theme-color" content="">
    <link rel="canonical" href="{{ canonical_url }}">
    <link rel="preconnect" href="https://cdn.shopify.com" crossorigin>

    {%- if settings.favicon != blank -%}
      <link rel="icon" type="image/png" href="{{ settings.favicon | image_url: width: 32, height: 32 }}">
    {%- endif -%}

    <title>
      {{ page_title }}
      {%- if current_tags %} &ndash; {{ 'general.meta.tags' | t: tags: current_tags | join: ', ' }}{% endif -%}
      {%- if current_page != 1 %} &ndash; {{ 'general.meta.page' | t: page: current_page }}{% endif -%}
      {%- unless page_title contains shop.name %} &ndash; {{ shop.name }}{% endunless -%}
    </title>

    {% if page_description %}
      <meta name="description" content="{{ page_description | escape }}">
    {% endif %}

    <script src="{{ 'global.js' | asset_url }}" defer="defer"></script>
    {{ content_for_header }}

    {%- liquid
      assign body_font_bold = settings.type_body_font | font_modify: 'weight', 'bold'
      assign body_font_italic = settings.type_body_font | font_modify: 'style', 'italic'
      assign body_font_bold_italic = body_font_bold | font_modify: 'style', 'italic'
    %}

    {% style %}
      {{ settings.type_body_font | font_face: font_display: 'swap' }}
      {{ body_font_bold | font_face: font_display: 'swap' }}
      {{ body_font_italic | font_face: font_display: 'swap' }}
      {{ body_font_bold_italic | font_face: font_display: 'swap' }}
      {{ settings.type_header_font | font_face: font_display: 'swap' }}

      :root {
        --font-body-family: {{ settings.type_body_font.family }}, {{ settings.type_body_font.fallback_families }};
        --font-body-style: {{ settings.type_body_font.style }};
        --font-body-weight: {{ settings.type_body_font.weight }};
        --font-body-weight-bold: {{ settings.type_body_font.weight | plus: 300 | at_most: 1000 }};

        --font-heading-family: {{ settings.type_header_font.family }}, {{ settings.type_header_font.fallback_families }};
        --font-heading-style: {{ settings.type_header_font.style }};
        --font-heading-weight: {{ settings.type_header_font.weight }};

        --font-body-scale: {{ settings.body_scale | divided_by: 100.0 }};
        --font-heading-scale: {{ settings.heading_scale | times: 1.0 | divided_by: settings.body_scale }};

        --color-base-text: {{ settings.colors_text.red }}, {{ settings.colors_text.green }}, {{ settings.colors_text.blue }};
        --color-base-background-1: {{ settings.colors_background_1.red }}, {{ settings.colors_background_1.green }}, {{ settings.colors_background_1.blue }};
        --color-base-background-2: {{ settings.colors_background_2.red }}, {{ settings.colors_background_2.green }}, {{ settings.colors_background_2.blue }};
        --color-base-accent-1: {{ settings.colors_accent_1.red }}, {{ settings.colors_accent_1.green }}, {{ settings.colors_accent_1.blue }};
      }
    {% endstyle %}

    {{ 'theme.css' | asset_url | stylesheet_tag }}
  </head>

  <body class="gradient">

    {% section 'header' %}
    
    <main id="MainContent" class="content-for-layout focus-none" role="main" tabindex="-1">
      {{ content_for_layout }}
    </main>

    {% section 'footer' %}

    <script>
      window.shopUrl = '{{ request.origin }}';
      window.routes = {
        cart_add_url: '{{ routes.cart_add_url }}',
        cart_change_url: '{{ routes.cart_change_url }}',
        cart_update_url: '{{ routes.cart_update_url }}',
        cart_url: '{{ routes.cart_url }}',
        predictive_search_url: '{{ routes.predictive_search_url }}'
      };
    </script>

    {{ 'theme.js' | asset_url | script_tag }}
  </body>
</html>`;
}

export function generatePageTemplate(): string {
  return `{% comment %}
  The page template
{% endcomment %}

{% section 'header' %}

<div class="page-width">
  <div class="grid">
    <div class="grid__item">
      <h1 class="h2">{{ page.title }}</h1>
      {% if page.content != blank %}
        <div class="rte">
          {{ page.content }}
        </div>
      {% endif %}
    </div>
  </div>
</div>

{% section 'footer' %}`;
}

export function generate404Template(): string {
  return `{% comment %}
  The 404 template
{% endcomment %}

{% section 'header' %}

<div class="page-width">
  <div class="grid">
    <div class="grid__item">
      <h1 class="h2">{{ 'general.404.title' | t }}</h1>
      <p>{{ 'general.404.subtext' | t }}</p>
      <a href="/" class="btn">{{ 'general.404.link' | t }}</a>
    </div>
  </div>
</div>

{% section 'footer' %}`;
}

export function generateBlogTemplate(): string {
  return `{% comment %}
  The blog template
{% endcomment %}

{% section 'header' %}

<div class="page-width">
  <div class="grid">
    <div class="grid__item">
      <h1 class="h2">{{ blog.title }}</h1>
      {% if blog.description != blank %}
        <div class="rte">
          {{ blog.description }}
        </div>
      {% endif %}
    </div>
  </div>
</div>

<div class="page-width">
  <div class="grid">
    {% for article in blog.articles %}
      <div class="grid__item medium-up--one-third">
        <div class="article-card">
          {% if article.image %}
            <div class="article-card__image">
              {{ article.image | img_url: '400x400' | img_tag: article.title }}
            </div>
          {% endif %}
          <div class="article-card__content">
            <h3 class="article-card__title">
              <a href="{{ article.url }}">{{ article.title }}</a>
            </h3>
            <p class="article-card__excerpt">
              {{ article.excerpt | strip_html | truncate: 100 }}
            </p>
            <p class="article-card__date">
              {{ article.published_at | date: '%B %d, %Y' }}
            </p>
          </div>
        </div>
      </div>
    {% endfor %}
  </div>
</div>

{% section 'footer' %}`;
}

export function generateArticleTemplate(): string {
  return `{% comment %}
  The article template
{% endcomment %}

{% section 'header' %}

<div class="page-width">
  <div class="grid">
    <div class="grid__item">
      <h1 class="h2">{{ article.title }}</h1>
      <p class="article__date">{{ article.published_at | date: '%B %d, %Y' }}</p>
      {% if article.image %}
        <div class="article__image">
          {{ article.image | img_url: '800x600' | img_tag: article.title }}
        </div>
      {% endif %}
      <div class="rte">
        {{ article.content }}
      </div>
    </div>
  </div>
</div>

{% section 'footer' %}`;
}

export function generateLocales(): string {
  const locales = {
    "general": {
      "meta": {
        "tags": "Tagged \"{{ tags }}\"",
        "page": "Page {{ page }}"
      },
      "search": {
        "search": "Search"
      },
      "404": {
        "title": "Page not found",
        "subtext": "The page you were looking for does not exist.",
        "link": "Continue shopping"
      }
    },
    "accessibility": {
      "skip_to_text": "Skip to text",
      "refresh_page": "Choosing a selection results in a full page refresh."
    },
    "sections": {
      "header": {
        "menu": "Menu",
        "cart_count": "{{ count }} item in cart"
      },
      "footer": {
        "copyright": "© {{ date }} {{ shop.name }}. All rights reserved."
      }
    },
    "products": {
      "product": {
        "add_to_cart": "Add to cart",
        "sold_out": "Sold out",
        "unavailable": "Unavailable"
      }
    },
    "customer": {
      "account_fallback": "Account",
      "log_in": "Log in"
    }
  };
  
  return JSON.stringify(locales, null, 2);
}

export function generateComponentLiquid(html: string, componentName: string): { liquid: string; schema: string } {
  // Clean and validate HTML first
  let liquid = html.trim();
  
  // Remove any stray body/html tags that might have been included
  liquid = liquid.replace(/<\/?body[^>]*>/gi, '').replace(/<\/?html[^>]*>/gi, '');
  
  // Ensure proper HTML structure
  if (!liquid.startsWith('<')) {
    liquid = `<div>${liquid}</div>`;
  }

  // Convert common placeholders to Liquid objects
  liquid = convertToLiquid(liquid);
  
  // Generate schema based on content analysis
  const schema = generateComponentSchema(liquid, componentName);
  
  // For Shopify sections, we need to wrap the content properly
  const liquidWithSchema = `${liquid}

{% schema %}
${JSON.stringify(schema, null, 2)}
{% endschema %}`;

  return {
    liquid: liquidWithSchema,
    schema: JSON.stringify(schema, null, 2)
  };
}

function fixIncompleteHTML(html: string): string {
  // Count opening and closing tags to find missing closing tags
  const openTags: string[] = [];
  const tagStack: string[] = [];
  
  // Simple regex to find all tags
  const tagRegex = /<\/?([a-zA-Z][a-zA-Z0-9]*)[^>]*>/g;
  let match;
  
  while ((match = tagRegex.exec(html)) !== null) {
    const fullTag = match[0];
    const tagName = match[1];
    const isClosingTag = fullTag.startsWith('</');
    
    if (isClosingTag) {
      // Remove from stack
      const lastIndex = tagStack.lastIndexOf(tagName);
      if (lastIndex !== -1) {
        tagStack.splice(lastIndex, 1);
      }
    } else {
      // Add to stack (only if not self-closing)
      if (!fullTag.endsWith('/>')) {
        tagStack.push(tagName);
      }
    }
  }
  
  // Add missing closing tags
  let fixedHtml = html;
  for (let i = tagStack.length - 1; i >= 0; i--) {
    fixedHtml += `</${tagStack[i]}>`;
  }
  
  return fixedHtml;
}

// Helper function to extract inline styles and convert to CSS rules
function extractInlineStyles(html: string): string[] {
  const styles: string[] = [];
  const styleRegex = /style\s*=\s*["']([^"']+)["']/gi;
  let match;
  let ruleCounter = 0;
  
  console.log(`🔍 DEBUG: extractInlineStyles - HTML length: ${html.length}`);
  console.log(`🔍 DEBUG: HTML contains 'style=': ${html.includes('style=')}`);
  console.log(`🔍 DEBUG: HTML preview:`, html.substring(0, 300) + '...');
  
  while ((match = styleRegex.exec(html)) !== null) {
    const inlineStyle = match[1];
    const className = `section-${ruleCounter}`;
    
    console.log(`🔍 DEBUG: Found inline style ${ruleCounter}:`, inlineStyle.substring(0, 100) + '...');
    
    // Convert inline styles to CSS rule
    const cssRule = `.${className} {\n  ${inlineStyle.replace(/;/g, ';\n  ')}\n}`;
    styles.push(cssRule);
    
    ruleCounter++;
  }
  
  console.log(`🔍 DEBUG: Extracted ${styles.length} inline styles`);
  return styles;
}

// Helper function to remove inline styles and add classes
function removeInlineStyles(html: string): string {
  let cleanHtml = html;
  const styleRegex = /style\s*=\s*["']([^"']+)["']/gi;
  let match;
  let ruleCounter = 0;
  
  while ((match = styleRegex.exec(cleanHtml)) !== null) {
    const className = `section-${ruleCounter}`;
    
    // Replace style attribute with class
    cleanHtml = cleanHtml.replace(
      match[0], 
      `class="${className}"`
    );
    
    ruleCounter++;
  }
  
  return cleanHtml;
}

export function generateShopifySection(html: string, sectionName: string, css: string = ''): string {
  // Keep HTML EXACTLY as it is from GrapesJS - no modifications
  let liquid = html.trim();
  
  // Only remove stray body/html tags that shouldn't be in sections
  liquid = liquid.replace(/<\/?body[^>]*>/gi, '').replace(/<\/?html[^>]*>/gi, '');
  
  console.log(`🔍 DEBUG: generateShopifySection ${sectionName} - HTML length: ${liquid.length}, CSS length: ${css.length}`);
  console.log(`🔍 DEBUG: HTML contains 'style=': ${liquid.includes('style=')}`);
  console.log(`🔍 DEBUG: HTML preview:`, liquid.substring(0, 200) + '...');
  
  // Use the CSS from the editor for this component
  let cssBlock = '';
  if (css && css.trim()) {
    // Format CSS for better readability
    const formattedCSS = css
      .replace(/;/g, ';\n  ')
      .replace(/\{/g, ' {\n  ')
      .replace(/\}/g, '\n}\n')
      .replace(/,\s*/g, ',\n  ');
    
    cssBlock = `<style>
${formattedCSS}
</style>

`;
    console.log(`✅ ${sectionName} using CSS from editor, length: ${css.length}`);
  } else {
    console.log(`⚠️ ${sectionName} has no CSS from editor`);
  }
  
  // Generate minimal schema based on section type
  let schema: any;
  
  if (sectionName === 'header') {
    schema = {
      name: "Header",
      settings: [
        {
          type: "color_scheme",
          id: "color_scheme",
          label: "Color scheme",
          default: "background-1"
        }
      ],
      presets: [
        {
          name: "Header"
        }
      ]
    };
  } else if (sectionName === 'footer') {
    schema = {
      name: "Footer",
      settings: [
        {
          type: "color_scheme",
          id: "color_scheme",
          label: "Color scheme",
          default: "background-1"
        }
      ],
      presets: [
        {
          name: "Footer"
        }
      ]
    };
  } else if (sectionName === 'hero-section') {
    schema = {
      name: "Hero Section",
      settings: [
        {
          type: "text",
          id: "title",
          label: "Title",
          default: "Welcome to ShopiAura"
        },
        {
          type: "text",
          id: "subtitle",
          label: "Subtitle",
          default: "Discover amazing products with exceptional quality"
        },
        {
          type: "color_scheme",
          id: "color_scheme",
          label: "Color scheme",
          default: "background-1"
        }
      ],
      presets: [
        {
          name: "Hero Section"
        }
      ]
    };
  } else if (sectionName === 'products-section') {
    schema = {
      name: "Products Section",
      settings: [
        {
          type: "text",
          id: "title",
          label: "Section Title",
          default: "Featured Products"
        },
        {
          type: "text",
          id: "subtitle",
          label: "Section Subtitle",
          default: "Handpicked items just for you"
        },
        {
          type: "color_scheme",
          id: "color_scheme",
          label: "Color scheme",
          default: "background-1"
        }
      ],
      presets: [
        {
          name: "Products Section"
        }
      ]
    };
  } else {
    // Default schema for other sections
    schema = {
      name: sectionName.charAt(0).toUpperCase() + sectionName.slice(1).replace(/-/g, ' '),
      settings: [
        {
          type: "color_scheme",
          id: "color_scheme",
          label: "Color scheme",
          default: "background-1"
        }
      ],
      presets: [
        {
          name: sectionName.charAt(0).toUpperCase() + sectionName.slice(1).replace(/-/g, ' ')
        }
      ]
    };
  }
  
  // Create proper Shopify section format with CSS block
  return `${cssBlock}${liquid}

{% schema %}
${JSON.stringify(schema, null, 2)}
{% endschema %}`;
}

function convertToLiquid(html: string): string {
  let liquid = html;
  
  // Convert product placeholders to Liquid objects
  liquid = liquid.replace(/Product Title/g, '{{ product.title }}');
  liquid = liquid.replace(/\$99\.99/g, '{{ product.price | money }}');
  liquid = liquid.replace(/Product description goes here/g, '{{ product.description | truncate: 100 }}');
  liquid = liquid.replace(/Product Image/g, '{{ product.featured_image | img_url: \'400x400\' | img_tag: product.title }}');
  
  // Convert navigation placeholders
  liquid = liquid.replace(/href="\/collections"/g, 'href="{{ routes.collections_url }}"');
  liquid = liquid.replace(/href="\/products"/g, 'href="{{ routes.all_products_collection_url }}"');
  liquid = liquid.replace(/href="\/cart"/g, 'href="{{ routes.cart_url }}"');
  liquid = liquid.replace(/href="\/search"/g, 'href="{{ routes.search_url }}"');
  liquid = liquid.replace(/href="\/account"/g, 'href="{{ routes.account_url }}"');
  
  // Convert text content to settings where appropriate
  liquid = convertTextToSettings(liquid);
  
  // Convert images to settings where appropriate
  liquid = convertImagesToSettings(liquid);
  
  // Convert links to settings where appropriate
  liquid = convertLinksToSettings(liquid);
  
  return liquid;
}

function convertTextToSettings(html: string): string {
  // Find text content that could be made into settings
  const textPatterns = [
    { pattern: /<h[1-6][^>]*>([^<]+)<\/h[1-6]>/g, replacement: (match: string, text: string) => {
      // Skip if text already contains Liquid syntax
      if (text.includes('{{') || text.includes('}}')) {
        return match;
      }
      const settingId = text.toLowerCase().replace(/[^a-z0-9]/g, '_').replace(/_+/g, '_');
      return match.replace(text, `{{ section.settings.${settingId} | default: '${text}' }}`);
    }},
    { pattern: /<p[^>]*>([^<]+)<\/p>/g, replacement: (match: string, text: string) => {
      // Skip if text already contains Liquid syntax or is too short
      if (text.includes('{{') || text.includes('}}') || text.length <= 20) {
        return match;
      }
      const settingId = text.toLowerCase().replace(/[^a-z0-9]/g, '_').replace(/_+/g, '_').substring(0, 20);
      return match.replace(text, `{{ section.settings.${settingId} | default: '${text}' }}`);
    }}
  ];
  
  let result = html;
  textPatterns.forEach(({ pattern, replacement }) => {
    result = result.replace(pattern, replacement);
  });
  
  return result;
}

function convertImagesToSettings(html: string): string {
  // Convert img src to settings
  return html.replace(/<img([^>]*)\ssrc="([^"]+)"/g, (match, attrs, src) => {
    if (src.includes('{{')) return match; // Already converted
    
    const settingId = 'image_' + Math.random().toString(36).substr(2, 9);
    return `<img${attrs} src="{{ section.settings.${settingId} | default: '${src}' | img_url: '400x400' | img_tag: section.settings.${settingId}_alt | default: 'Image' }}"`;
  });
}

function convertLinksToSettings(html: string): string {
  // Convert href to settings for links that don't already have Liquid
  return html.replace(/<a([^>]*)\shref="([^"]+)"/g, (match, attrs, href) => {
    if (href.includes('{{') || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
      return match; // Already converted or special link
    }
    
    const settingId = 'url_' + Math.random().toString(36).substr(2, 9);
    return `<a${attrs} href="{{ section.settings.${settingId} | default: '${href}' }}"`;
  });
}

function generateComponentSchema(html: string, componentName: string): any {
  const schema: any = {
    name: componentName.charAt(0).toUpperCase() + componentName.slice(1),
    settings: [],
    presets: [
      {
        name: componentName.charAt(0).toUpperCase() + componentName.slice(1)
      }
    ]
  };

  // Extract settings from Liquid variables
  const settingMatches = html.matchAll(/\{\{\s*section\.settings\.(\w+)/g);
  const settings = new Set<string>();
  
  for (const match of settingMatches) {
    settings.add(match[1]);
  }

  // Generate schema entries for each setting
  settings.forEach(settingId => {
    const setting: any = {
      type: 'text',
      id: settingId,
      label: settingId.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
    };

    // Determine setting type based on ID patterns
    if (settingId.includes('image') || settingId.includes('logo')) {
      setting.type = 'image_picker';
    } else if (settingId.includes('url') || settingId.includes('link')) {
      setting.type = 'url';
    } else if (settingId.includes('color')) {
      setting.type = 'color';
    } else if (settingId.includes('width') || settingId.includes('height') || settingId.includes('size')) {
      setting.type = 'range';
      setting.min = 1;
      setting.max = 1000;
      setting.step = 1;
      setting.unit = 'px';
      setting.default = 100;
    } else if (settingId.includes('show') || settingId.includes('enable') || settingId.includes('display')) {
      setting.type = 'checkbox';
      setting.default = true;
    } else if (settingId.includes('text') || settingId.includes('title') || settingId.includes('description')) {
      setting.type = 'text';
    } else if (settingId.includes('richtext') || settingId.includes('content')) {
      setting.type = 'richtext';
    }

    // Add default value if not already set
    if (!setting.default && setting.type === 'text') {
      setting.default = '';
    }

    schema.settings.push(setting);
  });

  // Add common settings based on component type
  if (componentName.toLowerCase().includes('header')) {
    schema.settings.push({
      type: 'link_list',
      id: 'menu',
      label: 'Menu',
      default: 'main-menu'
    });
  }

  if (componentName.toLowerCase().includes('product')) {
    schema.settings.push({
      type: 'collection',
      id: 'collection',
      label: 'Collection'
    });
    schema.settings.push({
      type: 'range',
      id: 'products_to_show',
      label: 'Products to show',
      min: 1,
      max: 20,
      step: 1,
      default: 8
    });
  }

  // Always add color scheme option
  schema.settings.push({
    type: 'color_scheme',
    id: 'color_scheme',
    label: 'Color scheme',
    default: 'background-1'
  });

  return schema;
}

export function generateShopifyTheme(html: string, css: string, components: any[] = []): ShopifyThemeStructure {
  console.log('=== generateShopifyTheme START ===');
  
  const sections = extractSections(html);
  const assets = generateAssets(css);
  const layout = generateLayout(html);
  const config = generateConfig();
  const settingsData = generateSettingsData();
  const locales = generateLocales();
  
  const customSections = components
    .map((c, i) => ({
      id: c.name || `section-${i}`,
      type: c.name || `custom-section-${i}`
    }));
  
  console.log('=== generateShopifyTheme END ===\n');
  
  return {
    layout: {
      'theme.liquid': layout
    },
    templates: {
      'index.json': generateJSONTemplate(customSections)
    },
    sections,
    snippets: {},
    assets: {
      'theme.css': assets.css,
      'theme.js': assets.js
    },
    config: {
      'settings_schema.json': config,
      'settings_data.json': settingsData
    },
    locales: {
      'en.default.json': locales
    }
  };
}

export function generateIconSnippets(html: string): { [key: string]: string } {
  const snippets: { [key: string]: string } = {};
  
  // Find all icon elements with data-icon-type="react-icon"
  const iconPattern = /<div[^>]*data-icon-type="react-icon"[^>]*>[\s\S]*?<\/div>/gi;
  let match;
  const processedIcons = new Set<string>();
  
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
      
      // Create a unique snippet name with .liquid extension
      const snippetName = `icon-${prefix.toLowerCase()}-${name.toLowerCase().replace(/\s+/g, '-')}.liquid`;
      
      // Only generate snippet if we haven't processed this icon before
      if (!processedIcons.has(snippetName)) {
        const iconInfo = getIconByKey(category, name);
        if (iconInfo) {
          snippets[snippetName] = generateIconSnippet(iconInfo);
          processedIcons.add(snippetName);
        }
      }
    }
  }
  
  return snippets;
}
