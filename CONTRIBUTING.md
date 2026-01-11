# Contributing to CodeLens

First off, thank you for considering contributing to CodeLens! It's people like you that make CodeLens such a great tool for learning algorithms and data structures.

## Code of Conduct

This project and everyone participating in it is governed by our commitment to creating a welcoming environment for all. Please be respectful and constructive in your interactions.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues as you might find that you don't need to create one. When you are creating a bug report, please include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples**
- **Describe the behavior you observed and what you expected**
- **Include screenshots if applicable**
- **Include your browser and OS information**

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- **Use a clear and descriptive title**
- **Provide a detailed description of the suggested enhancement**
- **Explain why this enhancement would be useful**
- **List any alternatives you've considered**

### Pull Requests

1. **Fork the repo** and create your branch from `main`
2. **Install dependencies** with `npm install`
3. **Make your changes** and ensure they follow the code style
4. **Test your changes** thoroughly
5. **Commit your changes** with a descriptive commit message
6. **Push to your fork** and submit a pull request

## Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/AlgoArena.git
cd AlgoArena

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Style Guidelines

### Code Style

- Use consistent indentation (2 spaces)
- Use meaningful variable and function names
- Add comments for complex logic
- Follow React best practices and hooks guidelines

### Commit Messages

- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters
- Reference issues and pull requests when relevant

### Component Guidelines

- Keep components small and focused
- Use functional components with hooks
- Extract reusable logic into custom hooks
- Use TypeScript/JSX for type safety

## Project Structure

```
src/
├── components/ui/    # Reusable UI components
├── context/          # React context providers
├── lib/              # Utility functions & algorithm implementations
├── pages/            # Route page components
└── *.jsx             # Root-level components
```

## Adding New Algorithms

When adding a new algorithm:

1. Add the algorithm implementation in `src/lib/`
2. Create the visualization component
3. Add navigation links in `Navbar.jsx`
4. Update the README with complexity information
5. Add tests if applicable

## Questions?

Feel free to open an issue with your question or reach out to the maintainer.

Thank you for contributing! 🎉
