import { extractComponents } from './html-extractor';

// Test HTML and CSS
const testHtml = `
<div class="header">
  <div class="header__content">
    <h1>Test Header</h1>
  </div>
</div>
<div class="product-grid">
  <div class="product-card">
    <h3>Test Product</h3>
  </div>
</div>
`;

const testCss = `
.header {
  background-color: #fff;
  border-bottom: 1px solid #eee;
  padding: 20px 0;
}

.header__content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  padding: 40px 0;
}

.product-card {
  border: 1px solid #eee;
  border-radius: 8px;
  background: #fff;
}
`;

// Test inline styles functionality
export function testInlineStyles() {
  console.log('🧪 Testing Inline Styles Functionality...\n');
  
  try {
    // Extract components with inline styles
    const components = extractComponents(testHtml, testCss);
    
    console.log('✅ Component Extraction Results:');
    console.log(`   Header extracted: ${components.header ? '✅' : '❌'}`);
    console.log(`   Product Grid extracted: ${components.productGrid ? '✅' : '❌'}`);
    
    // Check if styles are included inline
    console.log('\n🎨 Inline Styles Check:');
    
    const headerHasStyles = components.header.includes('<style>');
    const productGridHasStyles = components.productGrid.includes('<style>');
    
    console.log(`   Header has inline styles: ${headerHasStyles ? '✅' : '❌'}`);
    console.log(`   Product Grid has inline styles: ${productGridHasStyles ? '✅' : '❌'}`);
    
    // Check if specific CSS rules are included
    const headerHasBackground = components.header.includes('background-color: #fff');
    const productGridHasGrid = components.productGrid.includes('grid-template-columns');
    
    console.log(`   Header includes background style: ${headerHasBackground ? '✅' : '❌'}`);
    console.log(`   Product Grid includes grid style: ${productGridHasGrid ? '✅' : '❌'}`);
    
    // Show component previews
    console.log('\n📄 Component Previews:');
    
    console.log('\n--- Header Component ---');
    console.log(components.header.substring(0, 300) + '...');
    
    console.log('\n--- Product Grid Component ---');
    console.log(components.productGrid.substring(0, 300) + '...');
    
    // Overall success
    const overallSuccess = headerHasStyles && productGridHasStyles && 
                          headerHasBackground && productGridHasGrid;
    
    console.log('\n📊 Final Results:');
    console.log(`   Overall Success: ${overallSuccess ? '✅' : '❌'}`);
    
    if (overallSuccess) {
      console.log('\n🎉 Inline styles test passed! All components have their styles embedded.');
    } else {
      console.log('\n⚠️  Some issues found. Check the output above for details.');
    }
    
    return {
      success: overallSuccess,
      components,
      hasInlineStyles: {
        header: headerHasStyles,
        productGrid: productGridHasStyles
      }
    };
    
  } catch (error) {
    console.error('❌ Inline styles test failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

// Run test if called directly
if (typeof window === 'undefined') {
  testInlineStyles();
}
