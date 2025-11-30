---
inclusion: manual
---

# Feature Requests & Future Enhancements

## Out of Scope (By Design)
These features are intentionally excluded to maintain single-purpose focus:
- ❌ PDF merging
- ❌ Split by every page
- ❌ Convert to Word/other formats
- ❌ OCR functionality
- ❌ Compression
- ❌ User accounts/login
- ❌ Cloud storage
- ❌ Batch processing multiple PDFs

## Potential Enhancements (If Requested)

### Minor Improvements
- Add dark mode toggle
- Remember last used page range format
- Add "Select All Pages" quick button
- Show PDF preview thumbnails
- Add copy-to-clipboard for extracted page count

### Accessibility Enhancements
- Add screen reader announcements for state changes
- Improve focus indicators
- Add keyboard shortcuts (e.g., Ctrl+Enter to extract)
- High contrast mode

### UX Improvements
- Add undo/redo for page range input
- Show visual preview of selected pages
- Add page range presets (e.g., "Odd pages", "Even pages")
- Drag to reorder selected pages

### Technical Improvements
- Add service worker for offline functionality
- Implement Web Workers for better performance
- Add unit tests
- Add E2E tests with Playwright

## How to Request Features

When requesting new features, ensure they:
1. Align with single-purpose philosophy
2. Don't compromise privacy (client-side only)
3. Don't add unnecessary complexity
4. Improve core extraction workflow
5. Maintain accessibility standards

## Implementation Priority

If adding features, prioritize in this order:
1. Accessibility improvements
2. Performance optimizations
3. UX enhancements that reduce friction
4. Visual/aesthetic improvements
