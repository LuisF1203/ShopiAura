import { generateConfig, generateSettingsData } from './shopify-generator';

// Test color scheme generation
export function testColorSchemes() {
  try {
    console.log('🧪 Testing Color Scheme Generation...\n');
    
    // Test settings_schema.json
    const schemaConfig = generateConfig();
    const schema = JSON.parse(schemaConfig);
    
    console.log('✅ Settings Schema Generated:');
    console.log('- Theme info:', schema[0]?.name === 'theme_info' ? '✅' : '❌');
    console.log('- Color schemes section:', schema[1]?.name === 'Color schemes' ? '✅' : '❌');
    console.log('- Color scheme setting:', schema[1]?.settings?.[0]?.type === 'color_scheme' ? '✅' : '❌');
    console.log('- Colors section:', schema[2]?.name === 'Colors' ? '✅' : '❌');
    console.log('- Typography section:', schema[3]?.name === 'Typography' ? '✅' : '❌');
    
    // Test settings_data.json
    const settingsDataConfig = generateSettingsData();
    const settingsData = JSON.parse(settingsDataConfig);
    
    console.log('\n✅ Settings Data Generated:');
    console.log('- Current settings:', settingsData.current ? '✅' : '❌');
    console.log('- Color schemes presets:', settingsData.presets ? '✅' : '❌');
    console.log('- Background-1 preset:', settingsData.presets?.['background-1'] ? '✅' : '❌');
    console.log('- Background-2 preset:', settingsData.presets?.['background-2'] ? '✅' : '❌');
    
    // Verify required color properties
    const requiredColors = [
      'colors_accent_1',
      'colors_accent_2', 
      'colors_background_1',
      'colors_background_2',
      'colors_outline_button_labels',
      'colors_outline_button_borders',
      'colors_solid_button_labels',
      'colors_solid_button_background',
      'colors_text',
      'colors_gradient'
    ];
    
    console.log('\n🎨 Color Properties Check:');
    requiredColors.forEach(color => {
      const hasColor = settingsData.current?.[color] !== undefined;
      console.log(`- ${color}:`, hasColor ? '✅' : '❌');
    });
    
    console.log('\n📄 Generated Files Preview:');
    console.log('\n--- settings_schema.json ---');
    console.log(schemaConfig);
    console.log('\n--- settings_data.json ---');
    console.log(settingsDataConfig);
    
    return {
      schema: schemaConfig,
      settingsData: settingsDataConfig,
      isValid: true
    };
    
  } catch (error) {
    console.error('❌ Color scheme test failed:', error);
    return {
      isValid: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

// Run test if called directly
if (typeof window === 'undefined') {
  testColorSchemes();
}
