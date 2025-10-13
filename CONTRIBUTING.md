# Contributing Guide

Thank you for your interest in contributing to Clarity Cookie!

## Development Workflow

1. **Clone the repository**
2. **Install dependencies**: `npm install`
3. **Create a feature branch**: `git checkout -b feature/your-feature-name`
4. **Make your changes**
5. **Format and lint**: `npm run format && npm run lint:fix`
6. **Type check**: `npm run type-check`
7. **Test locally**: `npm run dev`
8. **Commit your changes** with a descriptive message
9. **Push and create a pull request**

## Code Style

This project follows strict code style guidelines:

- **TypeScript** for type safety
- **ESLint** for code quality
- **Prettier** for formatting (automatically formats on save in VS Code)
- **Tailwind CSS** for styling

### TypeScript Guidelines

- Use explicit types where appropriate
- Avoid `any` types
- Use interfaces for object shapes
- Use type aliases for unions and primitives

### React Best Practices

- Use functional components with hooks
- Keep components small and focused
- Extract reusable logic into custom hooks
- Use proper prop types
- Avoid prop drilling - consider context or state management

### File Organization

```
src/
├── app/              # Next.js pages and layouts
├── components/       # Reusable React components
│   ├── ui/          # Base UI components
│   └── features/    # Feature-specific components
├── lib/              # Utility libraries
├── hooks/            # Custom React hooks
├── types/            # TypeScript type definitions
└── utils/            # Utility functions and constants
```

### Naming Conventions

- **Components**: PascalCase (e.g., `Button.tsx`, `UserProfile.tsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `useMounted.ts`)
- **Utils**: camelCase (e.g., `formatDate.ts`)
- **Types**: PascalCase for interfaces/types (e.g., `User`, `ApiResponse`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_BASE_URL`)

## Commit Messages

Use clear and descriptive commit messages:

- `feat: add new feature`
- `fix: resolve bug in component`
- `docs: update README`
- `style: format code`
- `refactor: reorganize file structure`
- `test: add unit tests`
- `chore: update dependencies`

## Pull Request Process

1. Ensure all tests pass and code is properly formatted
2. Update documentation if needed
3. Provide a clear description of changes
4. Link any related issues
5. Request review from maintainers

## Questions?

Feel free to open an issue for any questions or concerns!
