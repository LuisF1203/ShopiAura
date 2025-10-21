// Test CSS export functionality
export function testCssExport() {
  console.log('🧪 Testing CSS Export Functionality...\n');
  
  // Test CSS data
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
  flex-wrap: wrap;
  gap: 20px;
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
  overflow: hidden;
  background: #fff;
  transition: transform 0.3s ease;
}

.product-card:hover {
  transform: translateY(-5px);
}

.footer {
  background: #f8f8f8;
  padding: 40px 0 20px;
  margin-top: 60px;
}

.btn {
  background: #000;
  color: #fff;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.btn:hover {
  background: #333;
}

@media (max-width: 768px) {
  .header__content {
    flex-direction: column;
    text-align: center;
  }
  
  .product-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
`;

  const testHtml = `
<div class="header">
  <div class="header__content">
    <h1>Test Header</h1>
  </div>
</div>
<div class="product-grid">
  <div class="product-card">
    <h3>Test Product</h3>
    <button class="btn">Test Button</button>
  </div>
</div>
<div class="footer">
  <p>Test Footer</p>
</div>
`;

  console.log('✅ Test Data Prepared:');
  console.log(`   HTML length: ${testHtml.length} characters`);
  console.log(`   CSS length: ${testCss.length} characters`);
  console.log(`   CSS contains header styles: ${testCss.includes('.header') ? '✅' : '❌'}`);
  console.log(`   CSS contains product-grid styles: ${testCss.includes('.product-grid') ? '✅' : '❌'}`);
  console.log(`   CSS contains responsive styles: ${testCss.includes('@media') ? '✅' : '❌'}`);
  
  return {
    html: testHtml,
    css: testCss,
    expectedCssLength: testCss.length
  };
}

// Simulate the API call structure
export async function simulateCssExport(html: string, css: string) {
  console.log('\n🔄 Simulating CSS Export API Call...');
  
  try {
    const response = await fetch('/api/export-html', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ html, css }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const blob = await response.blob();
    console.log(`✅ ZIP generated successfully, size: ${blob.size} bytes`);
    
    // Create a temporary URL to inspect the ZIP contents
    const url = URL.createObjectURL(blob);
    console.log(`📁 ZIP URL created: ${url}`);
    
    return {
      success: true,
      blob,
      url,
      size: blob.size
    };
    
  } catch (error) {
    console.error('❌ CSS export simulation failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

// Run test if called directly
if (typeof window !== 'undefined') {
  const testData = testCssExport();
  console.log('\n📋 Test data ready for manual testing:');
  console.log('   Use this data to test the Export HTML button in the editor');
}
