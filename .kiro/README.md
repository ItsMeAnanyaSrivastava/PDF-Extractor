# Kiro Configuration for PDF Page Extractor

This directory contains Kiro AI assistant configurations to enhance development workflow.

## 📁 Structure

### Steering Rules (`/steering`)
Automatically included context that guides Kiro's behavior:

- **project-standards.md** - Code style, design system, and quality guidelines (always active)
- **deployment-guide.md** - Deployment instructions and platform options (manual: use `#deployment-guide`)
- **feature-requests.md** - Feature scope and enhancement guidelines (manual: use `#feature-requests`)

### Hooks (`/hooks`)
Automated workflows triggered by events or manual actions:

- **on-save-validate.json** - Auto-validates files on save for errors and standards compliance
- **test-pdf-functionality.json** - Manual testing checklist for PDF extraction features
- **optimize-performance.json** - Manual performance analysis and optimization suggestions
- **accessibility-audit.json** - Manual comprehensive accessibility check

## 🚀 How to Use

### Automatic Features
- **On Save Validation**: Automatically runs when you save `.js`, `.css`, or `.html` files
- **Project Standards**: Always active, guides all code suggestions

### Manual Hooks
Access via Command Palette → "Open Kiro Hook UI" or the Agent Hooks explorer:

1. **Test PDF Functionality** - Run comprehensive testing checklist
2. **Optimize Performance** - Get performance improvement suggestions
3. **Accessibility Audit** - Check WCAG compliance and accessibility

### Manual Steering
Reference in chat using `#` context:
- `#deployment-guide` - Get deployment instructions
- `#feature-requests` - Review feature scope and enhancement guidelines

## 💡 Examples

**Ask Kiro:**
- "Check if my code follows the project standards"
- "Run the accessibility audit"
- "How should I deploy this? #deployment-guide"
- "Optimize the PDF processing performance"
- "Test all edge cases for page range parsing"

## 🎯 Benefits

- **Consistency**: Enforces code style and design system automatically
- **Quality**: Catches errors and accessibility issues early
- **Efficiency**: Automated testing and validation workflows
- **Documentation**: Context-aware assistance with project-specific knowledge

## 🔧 Customization

You can modify these files to:
- Add new coding standards
- Create custom hooks for your workflow
- Add project-specific documentation
- Configure MCP tools (create `settings/mcp.json`)

---

**Made with ❤️ for Amazon Kiro Challenge**
