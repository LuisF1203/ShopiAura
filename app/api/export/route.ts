import { NextRequest, NextResponse } from 'next/server';
import JSZip from 'jszip';
import { generateShopifyTheme } from '@/app/lib/shopify-generator';
import { validateHtml } from '@/app/lib/html-validator';

export async function POST(request: NextRequest) {
  try {
    const { html, css } = await request.json();

    if (!html) {
      return NextResponse.json(
        { error: 'HTML content is required' },
        { status: 400 }
      );
    }

    // Validate input HTML
    console.log('Validating input HTML...');
    const htmlValidation = validateHtml(html);
    if (!htmlValidation.isValid) {
      console.warn('Input HTML validation errors:', htmlValidation.errors);
    }

    // Generate Shopify theme structure
    console.log('Generating Shopify theme structure...');
    const themeStructure = generateShopifyTheme(html, css || '');

    // Validate generated theme structure
    console.log('Validating generated theme...');
    const validationErrors: string[] = [];

    // Check required files
    if (!themeStructure.layout['theme.liquid']) {
      validationErrors.push('Missing theme.liquid layout file');
    }

    if (!themeStructure.sections['header.liquid']) {
      validationErrors.push('Missing header.liquid section');
    }

    if (!themeStructure.sections['footer.liquid']) {
      validationErrors.push('Missing footer.liquid section');
    }

    if (!themeStructure.config['settings_schema.json']) {
      validationErrors.push('Missing settings_schema.json');
    }

    if (!themeStructure.config['settings_data.json']) {
      validationErrors.push('Missing settings_data.json');
    }

    if (!themeStructure.assets['theme.css']) {
      validationErrors.push('Missing theme.css');
    }

    // Validate section HTML
    Object.entries(themeStructure.sections).forEach(([filename, content]) => {
      const sectionValidation = validateHtml(content);
      if (!sectionValidation.isValid) {
        validationErrors.push(`Invalid HTML in ${filename}: ${sectionValidation.errors.join(', ')}`);
      }
    });

    if (validationErrors.length > 0) {
      console.error('Theme validation errors:', validationErrors);
      return NextResponse.json(
        { 
          error: 'Theme validation failed',
          details: validationErrors
        },
        { status: 400 }
      );
    }

    console.log('Theme validation passed, generating ZIP...');

    // Create ZIP file
    const zip = new JSZip();

    // Add layout files
    Object.entries(themeStructure.layout).forEach(([filename, content]) => {
      zip.file(`layout/${filename}`, content);
    });

    // Add section files
    Object.entries(themeStructure.sections).forEach(([filename, content]) => {
      zip.file(`sections/${filename}`, content);
    });

    // Add snippet files
    Object.entries(themeStructure.snippets).forEach(([filename, content]) => {
      zip.file(`snippets/${filename}`, content);
    });

    // Add asset files
    Object.entries(themeStructure.assets).forEach(([filename, content]) => {
      zip.file(`assets/${filename}`, content);
    });

    // Add config files
    Object.entries(themeStructure.config).forEach(([filename, content]) => {
      zip.file(`config/${filename}`, content);
    });

    // Add locale files
    Object.entries(themeStructure.locales).forEach(([filename, content]) => {
      zip.file(`locales/${filename}`, content);
    });

    // Add additional required files
    zip.file('templates/index.liquid', `{% comment %}
  The home page template
{% endcomment %}

{% section 'header' %}

<div class="page-width">
  <div class="grid">
    <div class="grid__item">
      <h1 class="h2">{{ page_title | default: shop.name }}</h1>
      {% if page.content != blank %}
        <div class="rte">
          {{ page.content }}
        </div>
      {% endif %}
    </div>
  </div>
</div>

{% section 'product-grid' %}
{% section 'footer' %}`);

    zip.file('templates/collection.liquid', `{% comment %}
  The collection template
{% endcomment %}

{% section 'header' %}

<div class="page-width">
  <div class="grid">
    <div class="grid__item">
      <h1 class="h2">{{ collection.title }}</h1>
      {% if collection.description != blank %}
        <div class="rte">
          {{ collection.description }}
        </div>
      {% endif %}
    </div>
  </div>
</div>

{% section 'product-grid' %}
{% section 'footer' %}`);

    zip.file('templates/product.liquid', `{% comment %}
  The product template
{% endcomment %}

{% section 'header' %}

<div class="page-width">
  <div class="grid">
    <div class="grid__item medium-up--one-half">
      {% if product.featured_media %}
        <div class="product__media">
          {{ product.featured_media | img_url: '600x600' | img_tag: product.title }}
        </div>
      {% endif %}
    </div>
    <div class="grid__item medium-up--one-half">
      <h1 class="h2">{{ product.title }}</h1>
      
      {% if product.price %}
        <div class="product__price">
          {{ product.price | money }}
        </div>
      {% endif %}
      
      {% if product.description != blank %}
        <div class="rte">
          {{ product.description }}
        </div>
      {% endif %}
      
      <form action="/cart/add" method="post" enctype="multipart/form-data">
        <select name="id">
          {% for variant in product.variants %}
            <option value="{{ variant.id }}">{{ variant.title }} - {{ variant.price | money }}</option>
          {% endfor %}
        </select>
        <input type="number" name="quantity" value="1" min="1">
        <button type="submit" class="btn">Add to Cart</button>
      </form>
    </div>
  </div>
</div>

{% section 'footer' %}`);

    zip.file('templates/cart.liquid', `{% comment %}
  The cart template
{% endcomment %}

{% section 'header' %}

<div class="page-width">
  <div class="grid">
    <div class="grid__item">
      <h1 class="h2">{{ 'cart.general.title' | t }}</h1>
      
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
          
          <div class="cart__footer">
            <div class="cart__subtotal">
              <h3>{{ 'cart.general.subtotal' | t }}</h3>
              <p>{{ cart.total_price | money }}</p>
            </div>
            
            <button type="submit" name="update" class="btn">{{ 'cart.general.update' | t }}</button>
            <button type="submit" name="add" class="btn">{{ 'cart.general.checkout' | t }}</button>
          </div>
        </form>
      {% else %}
        <p>{{ 'cart.general.empty' | t }}</p>
        <a href="/collections/all" class="btn">{{ 'cart.general.continue_shopping' | t }}</a>
      {% endif %}
    </div>
  </div>
</div>

{% section 'footer' %}`);

    // Generate ZIP file
    const zipBuffer = await zip.generateAsync({ type: 'nodebuffer' });

    // Return ZIP file as response
    return new NextResponse(zipBuffer, {
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': 'attachment; filename="shopify-theme.zip"',
        'Content-Length': zipBuffer.length.toString(),
      },
    });

  } catch (error) {
    console.error('Error generating ZIP file:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to generate theme ZIP',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
