# PDF Page Extractor - Project Standards

## Code Style Guidelines

### JavaScript
- Use modern ES6+ syntax
- Prefer `const` over `let` when variables won't be reassigned
- Use async/await for asynchronous operations
- Keep functions small and focused on single responsibility
- Add descriptive comments for complex logic

### CSS
- Use consistent spacing (multiples of 4px or 8px)
- Follow mobile-first responsive design
- Maintain color consistency with design system
- Use semantic class names
- Group related properties together

### HTML
- Use semantic HTML5 elements
- Include proper ARIA labels for accessibility
- Ensure all interactive elements are keyboard accessible
- Keep structure clean and minimal

## Design System

### Colors
- Primary: `#2563eb` (blue-600)
- Text Primary: `#111827` (gray-900)
- Text Secondary: `#6b7280` (gray-500)
- Background: `#ffffff` (white)
- Success: `#059669` (green-600)
- Error: `#dc2626` (red-600)

### Typography
- Font Family: Inter
- Headings: 700 weight
- Body: 400-500 weight
- Buttons: 700 weight

### Spacing
- Border Radius: 10-14px
- Card Padding: 40px (desktop), 24px (mobile)
- Element Spacing: 24px standard gap

## Performance Guidelines
- Show loading indicators for operations >2 seconds
- Optimize file processing for large PDFs
- Use progress bars for long operations
- Minimize DOM manipulations

## Accessibility Requirements
- All form inputs must have labels
- Interactive elements must be keyboard accessible
- Maintain WCAG AA contrast ratios
- Provide clear error messages
- Use semantic HTML

## Privacy & Security
- All PDF processing must be client-side only
- No data should be sent to external servers
- No analytics or tracking scripts
- No storage of user files
- Clear user feedback about privacy

## Testing Checklist
- Test with various PDF sizes (small, medium, large up to 30MB)
- Test page range parsing edge cases
- Test drag & drop functionality
- Test on mobile devices
- Test keyboard navigation
- Verify error handling for invalid inputs
