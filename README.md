# ShopiAura - AI-Powered Shopify Theme Builder

Create beautiful, professional Shopify themes visually with the power of AI. Design, customize, and export ready-to-use themes for your Shopify store.

## Features

- 🎨 **Visual Editor**: Drag-and-drop interface to design themes without coding
- 🤖 **AI-Powered Design**: Use AI to redesign components and get professional suggestions
- 📦 **Export Ready**: Download themes as ZIP files ready to upload to Shopify
- 🛍️ **Shopify Compatible**: Generates proper Liquid templates and Shopify structure
- ✅ **HTML Validation**: Ensures generated HTML is valid and Shopify-compatible
- ⚡ **Fast & Modern**: Built with Next.js 15 and React 19

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Anthropic API key (for AI features)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd shopi-aura
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Add your Anthropic API key to `.env.local`:
```
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Creating a Theme

1. **Start with Template**: Choose from professional Shopify theme templates
2. **Design & Customize**: Use the visual editor to customize your theme
3. **AI Redesign**: Select components and use AI to redesign them
4. **Export**: Download your theme as a ZIP file ready for Shopify

### AI Redesign

1. Select any component in the editor
2. Enter a description of how you want to redesign it
3. Click "Redesign" to let AI improve the component
4. The component will be updated with the new design

### Exporting Themes

#### Option 1: Export HTML Components (Recommended)
1. Click "Export HTML" in the editor
2. Download the ZIP file containing organized HTML components
3. Convert components manually to Liquid using the included README guide
4. More control over the final output and easier to customize

#### Option 2: Export Complete Shopify Theme
1. Click "Export to ZIP" in the editor
2. The system will generate a complete Shopify theme structure
3. Download the ZIP file
4. Upload directly to your Shopify store

## Project Structure

```
app/
├── api/
│   ├── redesign/          # AI redesign endpoint
│   └── export/            # Theme export endpoint
├── editor/                # Visual editor page
├── lib/
│   └── shopify-generator.ts  # Shopify theme generation utilities
├── templates/             # Base Shopify theme templates
│   ├── layout/
│   ├── sections/
│   ├── config/
│   ├── assets/
│   └── locales/
└── page.tsx              # Landing page
```

## API Endpoints

### POST /api/redesign

Redesign a component using AI.

**Request:**
```json
{
  "html": "<div>Component HTML</div>",
  "css": "component styles",
  "prompt": "Make it more modern"
}
```

**Response:**
```json
{
  "redesignedHtml": "<div>Redesigned HTML</div>",
  "success": true
}
```

### POST /api/export

Export theme as ZIP file.

**Request:**
```json
{
  "html": "Complete theme HTML",
  "css": "Theme CSS"
}
```

**Response:**
ZIP file download

## Technologies Used

- **Next.js 15**: React framework
- **React 19**: UI library
- **Tailwind CSS**: Styling
- **GrapesJS**: Visual editor
- **Anthropic Claude**: AI for redesign
- **JSZip**: ZIP file generation
- **TypeScript**: Type safety

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For support, email support@shopiaura.com or create an issue on GitHub.

## Recent Updates

### Major Refactoring - Complete Generator Overhaul
- ✅ **Fixed HTML malformation**: Implemented robust HTML validator that automatically closes unclosed tags
- ✅ **Eliminated duplicate sections**: Refactored section extraction to prevent header/footer duplication
- ✅ **Fixed color schemes**: Corrected settings_data.json structure to match Shopify requirements
- ✅ **Improved CSS loading**: Fixed theme.liquid to properly load theme.css
- ✅ **Enhanced CSS base**: Added comprehensive Shopify-compatible styles with CSS variables
- ✅ **Added theme validation**: Pre-export validation ensures all generated themes are valid
- ✅ **Better error handling**: Detailed logging and validation throughout the generation process

### Technical Improvements
- ✅ Robust HTML parser with automatic tag closing
- ✅ Improved regex patterns for section extraction
- ✅ Fallback templates for all sections (header, footer, product-grid)
- ✅ Shopify-compatible color scheme structure
- ✅ CSS variables integration with theme settings
- ✅ Responsive design with proper breakpoints
- ✅ Accessibility improvements (skip links, ARIA labels)

### New HTML Export Feature
- ✅ **Export HTML Components**: New button to export organized HTML components
- ✅ **Component Organization**: Automatic separation into header, footer, product-grid, etc.
- ✅ **Inline Styles**: CSS styles embedded directly in each HTML component
- ✅ **Autonomous Components**: Each HTML file is self-contained with its own styles
- ✅ **Conversion Guide**: Comprehensive README with Liquid conversion instructions
- ✅ **Clean HTML**: Valid HTML with proper tag structure
- ✅ **Flexible Workflow**: Choose between automatic Liquid conversion or manual control

## Roadmap

- [ ] Multiple theme templates
- [ ] Real-time Shopify preview
- [ ] Theme validation
- [ ] Component library
- [ ] Version control
- [ ] Team collaboration
- [ ] Advanced AI features