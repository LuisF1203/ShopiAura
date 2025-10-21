import { extractComponents } from './html-extractor';

// Test HTML content similar to what GrapesJS would generate
const testHtml = `
<div class="header" style="background-color: #fff; padding: 20px 0; border-bottom: 1px solid #eee;">
  <div class="page-width" style="max-width: 1200px; margin: 0 auto; padding: 0 20px;">
    <div class="header__content" style="display: flex; justify-content: space-between; align-items: center;">
      <div class="header__heading">
        <a href="/" style="text-decoration: none; color: #000;">
          <h1 style="margin: 0; font-size: 24px; font-weight: bold;">ShopiAura</h1>
        </a>
      </div>
      <nav class="header__inline-menu" style="display: flex; gap: 20px;">
        <a href="/collections" style="text-decoration: none; color: #000;">Collections</a>
        <a href="/products" style="text-decoration: none; color: #000;">Products</a>
        <a href="/about" style="text-decoration: none; color: #000;">About</a>
      </nav>
      <div class="header__icons" style="display: flex; gap: 15px;">
        <a href="/search" style="text-decoration: none; color: #000;">🔍</a>
        <a href="/account" style="text-decoration: none; color: #000;">👤</a>
        <a href="/cart" style="text-decoration: none; color: #000;">🛒</a>
      </div>
    </div>
  </div>
</div>

<main class="main-content" style="min-height: 60vh; padding: 40px 0;">
  <div class="page-width" style="max-width: 1200px; margin: 0 auto; padding: 0 20px;">
    <div class="hero-section" style="text-align: center; padding: 60px 0; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white;">
      <h2 style="font-size: 3rem; margin-bottom: 20px;">Welcome to Our Store</h2>
      <p style="font-size: 1.2rem; margin-bottom: 30px;">Discover amazing products at great prices</p>
      <button style="background: white; color: #667eea; border: none; padding: 15px 30px; border-radius: 5px; font-size: 1.1rem; cursor: pointer;">Shop Now</button>
    </div>
    
    <div class="product-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px; margin-top: 40px;">
      <div class="product-card" style="border: 1px solid #eee; border-radius: 8px; overflow: hidden; background: #fff;">
        <div class="product-card__image" style="height: 200px; background: #f5f5f5; display: flex; align-items: center; justify-content: center;">
          <span style="color: #999;">Product Image</span>
        </div>
        <div class="product-card__content" style="padding: 20px;">
          <h3 style="margin: 0 0 10px 0; font-size: 18px;">Product Title</h3>
          <p style="margin: 0 0 15px 0; color: #666;">Product description goes here</p>
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-weight: bold; font-size: 16px;">$99.99</span>
            <button style="background: #000; color: #fff; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">Add to Cart</button>
          </div>
        </div>
      </div>
      <div class="product-card" style="border: 1px solid #eee; border-radius: 8px; overflow: hidden; background: #fff;">
        <div class="product-card__image" style="height: 200px; background: #f5f5f5; display: flex; align-items: center; justify-content: center;">
          <span style="color: #999;">Product Image</span>
        </div>
        <div class="product-card__content" style="padding: 20px;">
          <h3 style="margin: 0 0 10px 0; font-size: 18px;">Product Title</h3>
          <p style="margin: 0 0 15px 0; color: #666;">Product description goes here</p>
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-weight: bold; font-size: 16px;">$99.99</span>
            <button style="background: #000; color: #fff; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</main>

<footer class="footer" style="background: #f8f8f8; padding: 40px 0 20px; margin-top: 60px;">
  <div class="page-width" style="max-width: 1200px; margin: 0 auto; padding: 0 20px;">
    <div class="footer__content" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 40px; margin-bottom: 30px;">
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
    <div class="footer__bottom" style="border-top: 1px solid #ddd; padding-top: 20px; text-align: center; color: #666;">
      <p>&copy; 2024 ShopiAura. All rights reserved.</p>
    </div>
  </div>
</footer>
`;

const testCss = `
.header {
  background-color: #fff;
  border-bottom: 1px solid #eee;
  padding: 20px 0;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  padding: 40px 0;
}

.footer {
  background: #f8f8f8;
  padding: 40px 0 20px;
  margin-top: 60px;
}
`;

// Test the HTML extraction
export function testHtmlExtraction() {
  console.log('🧪 Testing HTML Component Extraction...\n');
  
  try {
    // Test component extraction
    const components = extractComponents(testHtml);
    
    console.log('✅ Component Extraction Results:');
    console.log(`   Header found: ${components.header ? '✅' : '❌'}`);
    console.log(`   Footer found: ${components.footer ? '✅' : '❌'}`);
    console.log(`   Product Grid found: ${components.productGrid ? '✅' : '❌'}`);
    console.log(`   Hero Section found: ${components.heroSection ? '✅' : '❌'}`);
    console.log(`   Main Content found: ${components.mainContent ? '✅' : '❌'}`);
    console.log(`   Additional sections: ${Object.keys(components.sections).length}`);
    
    // Test HTML validation
    console.log('\n🔍 HTML Validation:');
    const { validateHtml } = require('./html-validator');
    
    const headerValid = validateHtml(components.header);
    const footerValid = validateHtml(components.footer);
    const productGridValid = validateHtml(components.productGrid);
    
    console.log(`   Header HTML valid: ${headerValid.isValid ? '✅' : '❌'}`);
    if (!headerValid.isValid) console.log(`     Errors: ${headerValid.errors.join(', ')}`);
    
    console.log(`   Footer HTML valid: ${footerValid.isValid ? '✅' : '❌'}`);
    if (!footerValid.isValid) console.log(`     Errors: ${footerValid.errors.join(', ')}`);
    
    console.log(`   Product Grid HTML valid: ${productGridValid.isValid ? '✅' : '❌'}`);
    if (!productGridValid.isValid) console.log(`     Errors: ${productGridValid.errors.join(', ')}`);
    
    // Show component previews
    console.log('\n📄 Component Previews:');
    console.log('\n--- Header Preview ---');
    console.log(components.header.substring(0, 200) + '...');
    
    console.log('\n--- Footer Preview ---');
    console.log(components.footer.substring(0, 200) + '...');
    
    console.log('\n--- Product Grid Preview ---');
    console.log(components.productGrid.substring(0, 200) + '...');
    
    if (components.heroSection) {
      console.log('\n--- Hero Section Preview ---');
      console.log(components.heroSection.substring(0, 200) + '...');
    }
    
    // Overall success
    const overallSuccess = components.header && components.footer && components.productGrid && 
                          headerValid.isValid && footerValid.isValid && productGridValid.isValid;
    
    console.log('\n📊 Final Results:');
    console.log(`   Overall Success: ${overallSuccess ? '✅' : '❌'}`);
    
    if (overallSuccess) {
      console.log('\n🎉 HTML extraction test passed! All components are valid and ready for export.');
    } else {
      console.log('\n⚠️  Some issues found. Check the output above for details.');
    }
    
    return {
      success: overallSuccess,
      components,
      validation: {
        header: headerValid,
        footer: footerValid,
        productGrid: productGridValid
      }
    };
    
  } catch (error) {
    console.error('❌ HTML extraction test failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

// Run test if called directly
if (typeof window === 'undefined') {
  testHtmlExtraction();
}
