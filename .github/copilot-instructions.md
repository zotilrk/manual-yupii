<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Yupii Delivery Manual - Copilot Instructions

This is a static website project for the Yupii Delivery driver manual. The project is optimized for GitHub Pages deployment.

## Project Context

- **Company**: Yupii Delivery - Local delivery service in Ciudad Hidalgo, Michoacán
- **Purpose**: Interactive web manual for delivery drivers
- **Target**: Deployment on GitHub Pages as a static site
- **Language**: Spanish (Mexico)

## Brand Guidelines

### Colors
- Primary Blue: `#00AEEF`
- Dark Blue: `#185E8D` 
- Black: `#000000`
- White: `#ffffff`
- Use gradients: `linear-gradient(135deg, #00AEEF 0%, #185E8D 100%)`

### Typography
- Primary font: Poppins (Google Fonts)
- Fallback: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif

### Design Principles
- Modern, clean, and professional
- Fully responsive (mobile-first approach)
- Accessible (WCAG 2.1 AA compliance)
- Fast loading and optimized for GitHub Pages

## Technical Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern features (custom properties, flexbox, grid)
- **JavaScript ES6+**: Vanilla JS for interactivity
- **MermaidJS**: For flowcharts and diagrams
- **No build process**: Direct deployment to GitHub Pages

## Code Conventions

### HTML
- Use semantic HTML5 elements
- Include proper ARIA attributes for accessibility
- Spanish language attributes and content
- Proper meta tags for SEO

### CSS
- Use CSS custom properties (variables)
- Mobile-first responsive design
- BEM-like naming convention
- Organized in logical sections with comments

### JavaScript
- ES6+ features (classes, arrow functions, const/let)
- Modular architecture with classes
- Proper error handling
- Accessibility features included

## File Structure
```
/manual-yupii/
├── index.html (single page application)
├── style.css (all styles)
├── script.js (all JavaScript)
├── /assets/ (images and icons)
└── README.md (documentation)
```

## Key Features

1. **Single Page Application**: Navigation without page reloads
2. **Responsive Design**: Works on all device sizes
3. **Mermaid Diagrams**: Interactive flowcharts for processes
4. **Accessibility**: Keyboard navigation, screen reader support
5. **Print Friendly**: Optimized for printing
6. **GitHub Pages Ready**: No build process required

## Content Sections

1. Bienvenida (Welcome)
2. Requisitos (Requirements)
3. Proceso de pedidos (Order Process)
4. Protocolos de entrega (Delivery Protocols)
5. Seguridad y mantenimiento (Safety & Maintenance)
6. Pagos y comisiones (Payments & Commissions)
7. Buenas prácticas (Best Practices)
8. Preguntas frecuentes (FAQ)

## Development Guidelines

- Maintain consistency with Yupii brand colors
- Ensure all text is in Spanish
- Test responsiveness on multiple screen sizes
- Validate HTML and CSS
- Test JavaScript functionality across browsers
- Ensure Mermaid diagrams render correctly
- Maintain accessibility standards
- Optimize for fast loading on GitHub Pages

## When making changes:
- Preserve the single-file architecture
- Test on mobile devices
- Ensure MermaidJS integration works
- Maintain color scheme consistency
- Keep accessibility features intact
- Test printing functionality
- Validate against GitHub Pages limitations
