# Neon Launchpad Examples & Integration Guide

Official documentation and working examples for integrating [Neon Launchpad](https://neon.com/docs/reference/neon-launchpad) into your projects.

## 📚 Documentation

👉 **[Read the Complete Integration Guide](./LAUNCHPAD_INTEGRATION_GUIDE.md)**

The integration guide covers everything you need:
- CLI usage and all options
- Vite plugin configuration  
- Framework-specific implementations
- Troubleshooting and verification

## 🚀 Example Projects

Three working examples demonstrate each integration method:

| Example | Integration Method | When to Use |
|---------|-------------------|-------------|
| **[example-cli-basic/](./example-cli-basic/)** | CLI tool (`npx get-db`) | Node.js scripts, APIs, backend services |
| **[example-react-vite/](./example-react-vite/)** | Vite plugin | React, Vue, Svelte, or any Vite framework |
| **[example-nextjs-app-router/](./example-nextjs-app-router/)** | package.json scripts | Next.js, Nuxt, Remix, or any non-Vite framework |

### Quick Start

**For Vite or Next.js examples:**
```bash
cd example-react-vite     # or example-nextjs-app-router
npm install
npm run dev
```

**For CLI example (no dev server):**
```bash
cd example-cli-basic
npm install
npm run setup-db:seed     # Create and seed database
npm run test:connection   # Test the connection
npm run query:users       # Query the data
```

**Want to try again with a fresh database?**
```bash
npm run reset                        # Removes .env file
npm run dev                          # For Vite/Next.js examples
# or
npm run reset && npm run setup-db    # For CLI example
```

**⏰ Important:** Databases expire after 72 hours unless claimed!
```bash
npm run db:claim                     # Claim your database to persist it
```

Each example includes a complete README with setup instructions, verification steps, and testing commands.

## 🎯 What You'll Find Here

- **Integration Guide** - Complete documentation for all integration methods
- **3 Working Examples** - Copy-paste ready code for your stack
- **Full READMEs** - Each example includes setup, verification, and troubleshooting

## 💡 Getting Help

- Read the **[Integration Guide](./LAUNCHPAD_INTEGRATION_GUIDE.md)** for detailed documentation
- Check example READMEs for specific setup instructions
- Visit **[Neon Docs](https://neon.com/docs/reference/neon-launchpad)** for official documentation

## 📚 Resources

- **[Integration Guide](./LAUNCHPAD_INTEGRATION_GUIDE.md)** - Complete documentation
- **[Official Neon Launchpad Docs](https://neon.com/docs/reference/neon-launchpad)** - Official reference
- **[Neon Discord](https://neon.com/discord)** - Community support

