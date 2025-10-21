import { NextRequest, NextResponse } from 'next/server';
import JSZip from 'jszip';
import { 
  generateComponentLiquid, 
  generateShopifySection,
  generateShopifyTheme,
  generatePageTemplate,
  generate404Template,
  generateBlogTemplate,
  generateArticleTemplate,
  generateJSONTemplate,
  generateMainContentSection,
  generateMainProductSection,
  generateMainCollectionSection,
  generateMainCartSection,
  generateMainPageSection,
  generateMain404Section,
  generateMainBlogSection,
  generateMainArticleSection
} from '@/app/lib/shopify-generator';
import { validateHtml } from '@/app/lib/html-validator';

export async function POST(request: NextRequest) {
  try {
    const { pages } = await request.json();

    if (!pages || !Array.isArray(pages)) {
      return NextResponse.json(
        { error: 'Pages array is required' },
        { status: 400 }
      );
    }

    if (pages.length === 0) {
      return NextResponse.json(
        { error: 'At least one page is required' },
        { status: 400 }
      );
    }

    // Validate input pages
    console.log('Validating input pages...');
    const validationErrors: string[] = [];

    for (const page of pages) {
      if (!page.html) {
        validationErrors.push(`Page ${page.name || 'unnamed'} is missing HTML content`);
        continue;
      }

      // Clean HTML before validation
      const cleanHtml = page.html
        .replace(/<\/?body[^>]*>/gi, '')
        .replace(/<\/?html[^>]*>/gi, '')
        .trim();

      const htmlValidation = validateHtml(cleanHtml);
      if (!htmlValidation.isValid) {
        // Only fail on critical errors, not minor ones
        const criticalErrors = htmlValidation.errors.filter(error => 
          !error.includes('Mismatched closing tag') && 
          !error.includes('Unclosed tags') &&
          !error.includes('expected undefined')
        );
        
        if (criticalErrors.length > 0) {
          validationErrors.push(`Page ${page.name || 'unnamed'} has critical HTML errors: ${criticalErrors.join(', ')}`);
        }
      }

      // Validate components for this page
      if (page.components && Array.isArray(page.components)) {
        for (const component of page.components) {
          if (!component.html) {
            validationErrors.push(`Component ${component.name || 'unnamed'} in page ${page.name} is missing HTML content`);
            continue;
          }

          const componentHtml = component.html
            .replace(/<\/?body[^>]*>/gi, '')
            .replace(/<\/?html[^>]*>/gi, '')
            .trim();

          const componentValidation = validateHtml(componentHtml);
          if (!componentValidation.isValid) {
            const criticalErrors = componentValidation.errors.filter(error => 
              !error.includes('Mismatched closing tag') && 
              !error.includes('Unclosed tags') &&
              !error.includes('expected undefined')
            );
            
            if (criticalErrors.length > 0) {
              validationErrors.push(`Component ${component.name || 'unnamed'} in page ${page.name} has critical HTML errors: ${criticalErrors.join(', ')}`);
            }
          }
        }
      }
    }

    if (validationErrors.length > 0) {
      console.error('Page validation errors:', validationErrors);
      return NextResponse.json(
        { 
          error: 'Page validation failed',
          details: validationErrors
        },
        { status: 400 }
      );
    }

    console.log('Page validation passed, generating complete Shopify theme...');

    // Generate complete Shopify theme structure using the first page as base
    const firstPage = pages[0];
    
    console.log(`🔍 DEBUG: Exporting global CSS, length: ${firstPage.css?.length || 0}`);
    console.log(`🔍 DEBUG: CSS preview:`, firstPage.css?.substring(0, 300) + '...');
    
    // Convert HTML to Liquid before generating theme
    const { htmlToLiquid, generateIconSnippets } = await import('../../lib/shopify-generator');
    const liquidHtml = htmlToLiquid(firstPage.html);
    
    // Generate icon snippets from original HTML (before conversion)
    const iconSnippets = generateIconSnippets(firstPage.html);
    
    const themeStructure = generateShopifyTheme(liquidHtml, firstPage.css || '');
    
    // Add icon snippets to theme structure
    themeStructure.snippets = { ...themeStructure.snippets, ...iconSnippets };

    // Create ZIP file
    const zip = new JSZip();

    // Layout folder
    const layoutFolder = zip.folder('layout');
    if (layoutFolder) {
      Object.entries(themeStructure.layout).forEach(([filename, content]) => {
        layoutFolder.file(filename, content);
      });
    }

    // Templates folder - Generate JSON templates for each page
    const templatesFolder = zip.folder('templates');
    
    if (templatesFolder) {
      for (const page of pages) {
        console.log(`🔍 DEBUG: Processing page: ${page.name}`);
        
        // Filter out header and footer from page template since they're handled in layout
        const filteredComponents = page.components ? page.components.filter((component: any) => 
          component.name !== 'header' && component.name !== 'footer'
        ) : [];
        
        const extractedSections = filteredComponents
          .map((component: any, index: number) => ({
            id: component.name || `section-${index}`,
            type: component.name || `custom-section-${index}`,
            settings: {}
          }));

        console.log(`🔍 DEBUG: Extracted sections for ${page.name}:`, extractedSections);

        // Generate template JSON for this page
        const templateContent = generateJSONTemplate(extractedSections);
        const templateName = page.name === 'home' ? 'index.json' : `${page.name}.json`;
        
        console.log(`🔍 DEBUG: Generated ${templateName} content:`, templateContent);
        templatesFolder.file(templateName, templateContent);
        console.log(`✅ DEBUG: ${templateName} added to ZIP`);
      }
    } else {
      console.log('❌ DEBUG: Templates folder is null!');
    }

    // Sections folder - use extracted components
    const sectionsFolder = zip.folder('sections');
    
    if (sectionsFolder) {
      // Process ALL extracted components from all pages
      const allComponents = new Map(); // Use Map to avoid duplicates
      
      for (const page of pages) {
        if (page.components && Array.isArray(page.components)) {
          for (const component of page.components) {
            if (component.name && component.html) {
              allComponents.set(component.name, component);
            }
          }
        }
      }
      
      console.log('🔍 DEBUG: Extracted components:', Array.from(allComponents.keys()));
      
      // Generate sections using ONLY the extracted HTML from GrapesJS
      for (const [componentName, component] of allComponents) {
        try {
          console.log(`🔍 DEBUG: Processing component ${componentName} with HTML length: ${component.html.length}, CSS length: ${component.css?.length || 0}`);
          
          // Convert component HTML to Liquid (including icon conversion)
          const componentLiquidHtml = htmlToLiquid(component.html);
          
          const sectionLiquid = generateShopifySection(componentLiquidHtml, componentName, component.css || '');
          sectionsFolder.file(`${componentName}.liquid`, sectionLiquid);
          console.log(`✅ DEBUG: Generated ${componentName}.liquid`);
        } catch (error) {
          console.error(`Error processing component ${componentName}:`, error);
          validationErrors.push(`Failed to process component ${componentName}: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
      }
      
      // Add main sections for JSON templates (these are required by Shopify)
      sectionsFolder.file('main-content.liquid', generateMainContentSection());
      sectionsFolder.file('main-product.liquid', generateMainProductSection());
      sectionsFolder.file('main-collection.liquid', generateMainCollectionSection());
      sectionsFolder.file('main-cart.liquid', generateMainCartSection());
      sectionsFolder.file('main-page.liquid', generateMainPageSection());
      sectionsFolder.file('main-404.liquid', generateMain404Section());
      sectionsFolder.file('main-blog.liquid', generateMainBlogSection());
      sectionsFolder.file('main-article.liquid', generateMainArticleSection());
    }

    // Snippets folder - Add icon snippets
    const snippetsFolder = zip.folder('snippets');
    if (snippetsFolder) {
      Object.entries(themeStructure.snippets).forEach(([filename, content]) => {
        // Ensure the filename has .liquid extension
        const liquidFilename = filename.endsWith('.liquid') ? filename : `${filename}.liquid`;
        snippetsFolder.file(liquidFilename, content);
      });
    }

    // Assets folder
    const assetsFolder = zip.folder('assets');
    if (assetsFolder) {
      Object.entries(themeStructure.assets).forEach(([filename, content]) => {
        assetsFolder.file(filename, content);
      });
    }

    // Config folder
    const configFolder = zip.folder('config');
    if (configFolder) {
      Object.entries(themeStructure.config).forEach(([filename, content]) => {
        configFolder.file(filename, content);
      });
    }

    // Locales folder
    const localesFolder = zip.folder('locales');
    if (localesFolder) {
      Object.entries(themeStructure.locales).forEach(([filename, content]) => {
        localesFolder.file(filename, content);
      });
    }

    if (validationErrors.length > 0) {
      return NextResponse.json(
        { 
          error: 'Some components failed to process',
          details: validationErrors
        },
        { status: 400 }
      );
    }

    // Generate ZIP file
    console.log('🔍 DEBUG: Generating ZIP file...');
    const zipBuffer = await zip.generateAsync({ type: 'nodebuffer' });
    console.log('✅ DEBUG: ZIP generated, size:', zipBuffer.length, 'bytes');

    // Debug: Verificar contenido del ZIP
    const debugZip = new JSZip();
    debugZip.loadAsync(zipBuffer).then(zip => {
      console.log('📋 DEBUG: ZIP Contents:');
      Object.keys(zip.files).forEach(filename => {
        console.log(`  - ${filename}`);
      });
    });

    // Return ZIP file as response
    return new NextResponse(zipBuffer as BodyInit, {
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': 'attachment; filename="shopify-theme.zip"',
        'Content-Length': zipBuffer.length.toString(),
      },
    });

  } catch (error) {
    console.error('Error generating Liquid ZIP file:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to generate Liquid ZIP',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
