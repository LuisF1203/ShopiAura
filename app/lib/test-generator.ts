import { generateShopifyTheme } from './shopify-generator';

// Test HTML content
const testHtml = `
<div class="header">
  <div class="page-width">
    <div class="header__content">
      <div class="header__heading">
        <a href="/" class="header__heading-link">
          <h1>My Store</h1>
        </a>
      </div>
      <nav class="header__inline-menu">
        <ul class="list-menu">
          <li><a href="/collections">Collections</a></li>
          <li><a href="/products">Products</a></li>
        </ul>
      </nav>
      <div class="header__icons">
        <a href="/cart" class="header__icon">Cart</a>
      </div>
    </div>
  </div>
</div>

<div class="product-grid">
  <div class="product-card">
    <div class="product-card__image">
      Product Image
    </div>
    <div class="product-card__content">
      <h3>Product Title</h3>
      <p>Product description goes here</p>
      <span class="price">$99.99</span>
      <button class="btn">Add to Cart</button>
    </div>
  </div>
</div>

<footer class="footer">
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
      <p>&copy; 2024 My Store. All rights reserved.</p>
    </div>
  </div>
</footer>
`;

const testCss = `
.header {
  background: #fff;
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

// Test the generator
export function testGenerator() {
  try {
    const theme = generateShopifyTheme(testHtml, testCss);
    
    console.log('✅ Theme generated successfully');
    console.log('Layout files:', Object.keys(theme.layout));
    console.log('Section files:', Object.keys(theme.sections));
    console.log('Asset files:', Object.keys(theme.assets));
    console.log('Config files:', Object.keys(theme.config));
    console.log('Locale files:', Object.keys(theme.locales));
    
    // Validate header section
    const headerContent = theme.sections['header.liquid'];
    if (headerContent && headerContent.includes('{% schema %}')) {
      console.log('✅ Header section has proper schema');
    } else {
      console.log('❌ Header section missing schema');
    }
    
    // Validate footer section
    const footerContent = theme.sections['footer.liquid'];
    if (footerContent && footerContent.includes('{% schema %}')) {
      console.log('✅ Footer section has proper schema');
    } else {
      console.log('❌ Footer section missing schema');
    }
    
    return theme;
  } catch (error) {
    console.error('❌ Generator test failed:', error);
    return null;
  }
}
