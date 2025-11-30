# PDF Page Extractor

A minimal, single-purpose web tool for extracting specific pages from PDF files. All processing happens client-side for complete privacy.

## Features

- 🎯 Single purpose: Extract pages from PDF
- 🔒 100% client-side processing (no server uploads)
- 📱 Mobile-friendly responsive design
- ♿ Keyboard accessible
- 🎨 Clean, modern UI with Inter font
- ⚡ Fast processing with pdf-lib

## Usage

1. Open `index.html` in a web browser
2. Upload a PDF file (drag & drop or click to browse)
3. Enter page ranges (e.g., "1-3, 5, 8-10")
4. Click "Extract Pages"
5. Download your extracted PDF

## Page Range Format

- Single pages: `1, 5, 10`
- Ranges: `1-5, 8-10`
- Mixed: `1-3, 5, 8-10`
- Duplicates are automatically removed
- Pages are automatically sorted

## Technical Details

- **PDF Processing**: pdf-lib (client-side)
- **Max File Size**: 30MB
- **No Dependencies**: Pure HTML, CSS, JavaScript
- **No Backend**: Everything runs in the browser

## Browser Support

Works in all modern browsers that support:
- ES6+ JavaScript
- File API
- Blob API

## Made with ❤️ for Amazon Kiro Challenge
