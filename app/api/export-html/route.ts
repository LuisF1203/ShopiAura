import { NextRequest, NextResponse } from 'next/server';
import JSZip from 'jszip';
import { extractComponents, generateComponentReadme } from '@/app/lib/html-extractor';

export async function POST(request: NextRequest) {
  try {
    const { html, css } = await request.json();

    if (!html) {
      return NextResponse.json(
        { error: 'HTML content is required' },
        { status: 400 }
      );
    }

    console.log('Extracting HTML components with inline styles...');
    
    // Extract components from HTML with inline styles
    const components = extractComponents(html, css);
    
    console.log('Creating ZIP file...');
    
    // Create ZIP file
    const zip = new JSZip();
    
    // Add components folder
    const componentsFolder = zip.folder('components');
    
    // Add main components
    if (components.header) {
      componentsFolder?.file('header.html', components.header);
    }
    
    if (components.footer) {
      componentsFolder?.file('footer.html', components.footer);
    }
    
    if (components.productGrid) {
      componentsFolder?.file('product-grid.html', components.productGrid);
    }
    
    if (components.heroSection) {
      componentsFolder?.file('hero-section.html', components.heroSection);
    }
    
    if (components.mainContent) {
      componentsFolder?.file('main-content.html', components.mainContent);
    }
    
    // Add additional sections
    Object.entries(components.sections).forEach(([sectionName, content]) => {
      componentsFolder?.file(`${sectionName}.html`, content);
    });
    
    console.log('CSS processed and added inline to components');
    
    // Add README file
    zip.file('README.md', generateComponentReadme());
    
    // Generate ZIP file
    const zipBuffer = await zip.generateAsync({ type: 'nodebuffer' });
    
    console.log('ZIP file generated successfully');
    
    // Return ZIP file as response
    return new NextResponse(zipBuffer, {
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': 'attachment; filename="shopify-components.zip"',
        'Content-Length': zipBuffer.length.toString(),
      },
    });

  } catch (error) {
    console.error('Error generating HTML export ZIP:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to generate HTML export ZIP',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}