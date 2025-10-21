import { generateShopifyTheme } from './shopify-generator';
import { validateHtml, fixHtml } from './html-validator';

// Test HTML with unclosed tags (common GrapesJS issue)
const testHtmlWithUnclosedTags = `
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
`;

const testCss = `
.header {
  background: #fff;
  border-bottom: 1px solid #eee;
  padding: 20px 0;
}
`;

// Test the refactored generator
export function testRefactoredGenerator() {
  console.log('🧪 Testing Refactored Shopify Generator...\n');
  
  try {
    // Test 1: HTML Validator
    console.log('1. Testing HTML Validator...');
    const validation = validateHtml(testHtmlWithUnclosedTags);
    console.log(`   HTML Valid: ${validation.isValid ? '✅' : '❌'}`);
    if (!validation.isValid) {
      console.log(`   Errors: ${validation.errors.join(', ')}`);
    }
    
    // Test 2: HTML Fixer
    console.log('\n2. Testing HTML Fixer...');
    const fixedHtml = fixHtml(testHtmlWithUnclosedTags);
    const fixedValidation = validateHtml(fixedHtml);
    console.log(`   Fixed HTML Valid: ${fixedValidation.isValid ? '✅' : '❌'}`);
    if (!fixedValidation.isValid) {
      console.log(`   Remaining Errors: ${fixedValidation.errors.join(', ')}`);
    }
    
    // Test 3: Theme Generation
    console.log('\n3. Testing Theme Generation...');
    const theme = generateShopifyTheme(testHtmlWithUnclosedTags, testCss);
    
    // Check structure
    console.log(`   Layout files: ${Object.keys(theme.layout).length} ✅`);
    console.log(`   Section files: ${Object.keys(theme.sections).length} ✅`);
    console.log(`   Asset files: ${Object.keys(theme.assets).length} ✅`);
    console.log(`   Config files: ${Object.keys(theme.config).length} ✅`);
    console.log(`   Locale files: ${Object.keys(theme.locales).length} ✅`);
    
    // Check specific files
    const hasThemeLiquid = theme.layout['theme.liquid'] ? '✅' : '❌';
    const hasHeaderSection = theme.sections['header.liquid'] ? '✅' : '❌';
    const hasFooterSection = theme.sections['footer.liquid'] ? '✅' : '❌';
    const hasProductGridSection = theme.sections['product-grid.liquid'] ? '✅' : '❌';
    const hasSettingsSchema = theme.config['settings_schema.json'] ? '✅' : '❌';
    const hasSettingsData = theme.config['settings_data.json'] ? '✅' : '❌';
    const hasThemeCss = theme.assets['theme.css'] ? '✅' : '❌';
    
    console.log(`   theme.liquid: ${hasThemeLiquid}`);
    console.log(`   header.liquid: ${hasHeaderSection}`);
    console.log(`   footer.liquid: ${hasFooterSection}`);
    console.log(`   product-grid.liquid: ${hasProductGridSection}`);
    console.log(`   settings_schema.json: ${hasSettingsSchema}`);
    console.log(`   settings_data.json: ${hasSettingsData}`);
    console.log(`   theme.css: ${hasThemeCss}`);
    
    // Test 4: Validate generated sections
    console.log('\n4. Testing Generated Sections...');
    let allSectionsValid = true;
    
    Object.entries(theme.sections).forEach(([filename, content]) => {
      const sectionValidation = validateHtml(content);
      const isValid = sectionValidation.isValid ? '✅' : '❌';
      console.log(`   ${filename}: ${isValid}`);
      if (!sectionValidation.isValid) {
        console.log(`     Errors: ${sectionValidation.errors.join(', ')}`);
        allSectionsValid = false;
      }
    });
    
    // Test 5: Check settings_data.json structure
    console.log('\n5. Testing Settings Data Structure...');
    const settingsData = JSON.parse(theme.config['settings_data.json']);
    const hasCurrent = settingsData.current ? '✅' : '❌';
    const hasSections = settingsData.current?.sections !== undefined ? '✅' : '❌';
    const hasContentForIndex = settingsData.current?.content_for_index !== undefined ? '✅' : '❌';
    const hasColorScheme = settingsData.current?.color_scheme ? '✅' : '❌';
    
    console.log(`   Has current object: ${hasCurrent}`);
    console.log(`   Has sections: ${hasSections}`);
    console.log(`   Has content_for_index: ${hasContentForIndex}`);
    console.log(`   Has color_scheme: ${hasColorScheme}`);
    
    // Test 6: Check CSS loading in theme.liquid
    console.log('\n6. Testing CSS Loading...');
    const themeLiquid = theme.layout['theme.liquid'];
    const hasThemeCssTag = themeLiquid.includes("{{ 'theme.css' | asset_url | stylesheet_tag }}") ? '✅' : '❌';
    console.log(`   CSS loading tag: ${hasThemeCssTag}`);
    
    // Final result
    console.log('\n📊 Final Results:');
    const overallSuccess = validation.isValid && fixedValidation.isValid && allSectionsValid && 
                          hasThemeLiquid === '✅' && hasHeaderSection === '✅' && hasFooterSection === '✅' &&
                          hasSettingsSchema === '✅' && hasSettingsData === '✅' && hasThemeCss === '✅';
    
    console.log(`   Overall Success: ${overallSuccess ? '✅' : '❌'}`);
    
    if (overallSuccess) {
      console.log('\n🎉 All tests passed! The refactored generator is working correctly.');
    } else {
      console.log('\n⚠️  Some tests failed. Check the output above for details.');
    }
    
    return {
      success: overallSuccess,
      theme,
      validation,
      fixedValidation
    };
    
  } catch (error) {
    console.error('❌ Test failed with error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

// Run test if called directly
if (typeof window === 'undefined') {
  testRefactoredGenerator();
}
