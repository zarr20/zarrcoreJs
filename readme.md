# ZarrCore-JS Example Use

This is a comprehensive example project demonstrating the usage of the **ZarrCore-JS** library for React form management.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
example-use/
├── docs/                          # Documentation
│   ├── zarrcore-js-guide.md      # Complete documentation
│   └── partials/                  # Modular documentation sections
│       ├── quick-start.md        # Quick start guide
│       ├── components.md         # Components reference
│       ├── validation.md         # Validation rules guide
│       ├── examples.md           # Usage examples
│       └── api-reference.md      # Complete API reference
├── pages/                         # Application pages
│   ├── forms/                    # Form examples
│   │   ├── index.tsx            # Contact form example
│   │   └── index.module.css     # Form styles
│   └── index.tsx                # Home page
├── router/                       # Routing configuration
├── scripts/                      # Build scripts
└── package.json                  # Dependencies and scripts
```

## 📖 Documentation

### Complete Guide
- **[Full Documentation](docs/zarrcore-js-guide.md)** - Comprehensive guide with everything you need to know

### Modular Sections
- **[Quick Start](docs/partials/quick-start.md)** - Get up and running in minutes
- **[Components](docs/partials/components.md)** - Detailed component reference
- **[Validation](docs/partials/validation.md)** - All validation rules and custom validation
- **[Examples](docs/partials/examples.md)** - Real-world usage examples
- **[API Reference](docs/partials/api-reference.md)** - Complete API documentation

## 🎯 Features Demonstrated

### Form Components
- **Form** - Main form wrapper with state management
- **FormErrors** - Error display component
- **FormActions** - Standard form buttons (Submit/Cancel)

### Validation Rules
- **Built-in validators** - Required, email, phone, pattern matching, etc.
- **Combined validators** - Multiple rules per field
- **Custom validators** - Your own validation logic
- **Conditional validation** - Validation based on other fields

### Advanced Features
- **Nested forms** - Handling complex object structures
- **Multi-step forms** - Wizard-style form flows
- **Async validation** - Server-side validation
- **Error handling** - Comprehensive error display
- **Submit state management** - Loading states and form submission

## 🔧 Examples Included

### Contact Form (`pages/forms/index.tsx`)
A complete contact form demonstrating:
- Multiple field types (text, email, phone, textarea, checkbox)
- Comprehensive validation
- Error display on submit
- Form reset functionality
- CSS modules for styling

### Key Features Shown
```tsx
// Form setup with validation
const validationRules = {
  name: RULES.required('Nama wajib diisi'),
  email: combineRules(
    RULES.required('Email wajib diisi'),
    RULES.email('Format email tidak valid')
  ),
  phone: RULES.phone('Nomor telepon tidak valid'),
  // ... more rules
};

// Error display on submit
{(touched[field] || isSubmitted) && errors[field] && (
  <div className={styles.errorText}>{errors[field]}</div>
)}
```

## 🛠️ Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run generate:router # Generate routing configuration
```

### Tech Stack
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **CSS Modules** - Scoped styling

## 📦 Dependencies

### Core Dependencies
- `react` & `react-dom` - React framework
- `react-router-dom` - Routing
- `zarrcore-js` - Form management library (local dependency)

### Development Dependencies
- `typescript` - TypeScript compiler
- `vite` - Build tool
- `@vitejs/plugin-react` - React plugin for Vite
- `tsx` - TypeScript execution

## 🎨 Styling

The project uses CSS Modules for scoped styling:

```css
/* Form styles in pages/forms/index.module.css */
.input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  /* ... more styles */
}

.inputError {
  border-color: #ef4444;
}

.errorText {
  font-size: 12px;
  color: #ef4444;
  margin-top: 6px;
}
```

## 🔍 Learning Path

1. **Start with Quick Start** - [docs/partials/quick-start.md](docs/partials/quick-start.md)
2. **Review Components** - [docs/partials/components.md](docs/partials/components.md)
3. **Master Validation** - [docs/partials/validation.md](docs/partials/validation.md)
4. **Study Examples** - [docs/partials/examples.md](docs/partials/examples.md)
5. **Reference API** - [docs/partials/api-reference.md](docs/partials/api-reference.md)
6. **Read Full Guide** - [docs/zarrcore-js-guide.md](docs/zarrcore-js-guide.md)

## 🤝 Contributing

This is an example project for the ZarrCore-JS library. For contributing to the library itself, please refer to the main ZarrCore repository.

## 📄 License

This example project follows the same license as the ZarrCore-JS library.

## 🔗 Related Links

- **ZarrCore-JS Library** - `../core/` (local dependency)
- **Documentation** - See `/docs/` folder
- **Live Demo** - Run `npm run dev` to start the development server

---

**Built with ❤️ using ZarrCore-JS**
