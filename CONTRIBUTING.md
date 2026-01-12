# Contributing to Nutrisense

Thank you for your interest in contributing to Nutrisense! This document provides guidelines and information for contributors.

## Getting Started

### Prerequisites
- Node.js 18 or higher
- npm or yarn package manager
- Google Gemini API key
- Git for version control

### Development Setup
1. Fork the repository
2. Clone your fork locally
3. Install dependencies: `npm install`
4. Create `.env` file with your API keys
5. Start development server: `npm run dev`

## Development Workflow

### Branch Strategy
- `main` - Production-ready code
- `develop` - Development branch
- `feature/*` - Feature branches
- `fix/*` - Bug fix branches
- `hotfix/*` - Critical production fixes

### Making Changes
1. Create a feature branch from `develop`
2. Make your changes with clear, descriptive commits
3. Write or update tests as needed
4. Update documentation if required
5. Submit a pull request

### Commit Messages
Use conventional commit format:
```
feat: add new nutrition goal setting feature
fix: resolve camera upload issue on iOS
docs: update API documentation
style: improve mobile navigation layout
refactor: optimize image processing performance
test: add unit tests for food analysis
```

## Code Standards

### TypeScript
- Use TypeScript for all new code
- Enable strict mode
- Define proper interfaces and types
- Use meaningful variable and function names

### React
- Use functional components with hooks
- Implement proper error boundaries
- Follow React best practices
- Use proper dependency arrays in hooks

### Styling
- Use Tailwind CSS for styling
- Follow mobile-first approach
- Use CSS variables for theming
- Maintain consistent spacing and typography

### API Design
- Use RESTful conventions
- Implement proper error handling
- Validate all inputs
- Return consistent response formats

## Testing

### Unit Tests
- Write tests for utility functions
- Test React components with React Testing Library
- Mock external dependencies
- Maintain high test coverage

### Integration Tests
- Test API endpoints
- Verify database operations
- Test file upload workflows
- Validate AI integration

### Manual Testing
- Test on multiple devices
- Verify camera functionality
- Test offline scenarios
- Validate accessibility features

## Documentation

### Code Documentation
- Add JSDoc comments for functions
- Document complex algorithms
- Explain business logic
- Include usage examples

### API Documentation
- Document all endpoints
- Include request/response examples
- Specify error conditions
- Update OpenAPI specs

### User Documentation
- Update README for new features
- Create setup guides
- Document configuration options
- Include troubleshooting tips

## Feature Guidelines

### AI Features
- Ensure proper error handling for AI responses
- Implement fallback mechanisms
- Validate AI output before storage
- Consider rate limiting and costs

### UI/UX
- Follow mobile-first design principles
- Ensure accessibility compliance
- Implement loading states
- Provide clear error messages

### Performance
- Optimize images and assets
- Implement lazy loading
- Use efficient data structures
- Monitor bundle size

### Security
- Validate all user inputs
- Sanitize file uploads
- Protect API keys
- Implement rate limiting

## Pull Request Process

### Before Submitting
- [ ] Code passes all tests
- [ ] Documentation is updated
- [ ] No console errors or warnings
- [ ] Mobile responsiveness verified
- [ ] Accessibility tested

### PR Description
Include:
- Clear description of changes
- Link to related issues
- Screenshots for UI changes
- Testing instructions
- Breaking changes noted

### Review Process
1. Automated checks must pass
2. At least one code review required
3. Testing on multiple devices
4. Documentation review
5. Security review for sensitive changes

## Issue Guidelines

### Bug Reports
Include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Environment details (browser, device)
- Screenshots or videos if helpful

### Feature Requests
Include:
- Clear description of the feature
- Use cases and user stories
- Mockups or wireframes if available
- Implementation considerations
- Priority and impact assessment

### Enhancement Suggestions
Include:
- Current behavior description
- Proposed improvement
- Benefits and rationale
- Implementation approach
- Potential risks or concerns

## Architecture Guidelines

### Frontend Architecture
- Use React with TypeScript
- Implement proper state management
- Follow component composition patterns
- Use custom hooks for reusable logic

### Backend Architecture
- Use Express with TypeScript
- Implement proper middleware
- Follow RESTful API design
- Use proper error handling

### Database Design
- Use Drizzle ORM for type safety
- Implement proper indexing
- Design for scalability
- Consider data privacy

### Integration Architecture
- Use proper abstraction layers
- Implement retry mechanisms
- Handle rate limiting gracefully
- Monitor external service health

## Release Process

### Version Numbering
- Follow semantic versioning (SemVer)
- Major: Breaking changes
- Minor: New features
- Patch: Bug fixes

### Release Checklist
- [ ] All tests passing
- [ ] Documentation updated
- [ ] Changelog updated
- [ ] Performance tested
- [ ] Security reviewed
- [ ] Deployment tested

## Community Guidelines

### Code of Conduct
- Be respectful and inclusive
- Provide constructive feedback
- Help newcomers learn
- Follow open source etiquette

### Communication
- Use clear, professional language
- Be patient with beginners
- Provide helpful feedback
- Celebrate contributions

### Recognition
- Contributors will be acknowledged
- Significant contributions highlighted
- Community involvement appreciated
- Mentorship opportunities available

## Resources

### Development Resources
- [React Documentation](https://reactjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Express.js Guide](https://expressjs.com/en/guide)

### Design Resources
- [Figma Design System](link-to-figma)
- [Style Guide](link-to-style-guide)
- [Icon Library](https://lucide.dev)
- [Color Palette](link-to-colors)

### Testing Resources
- [Jest Documentation](https://jestjs.io/docs)
- [React Testing Library](https://testing-library.com/docs/react-testing-library)
- [Cypress Documentation](https://docs.cypress.io)

## Getting Help

### Development Help
- GitHub Issues for bug reports
- GitHub Discussions for questions
- Discord community for real-time help
- Email support for urgent issues

### Mentorship
- Pair programming sessions available
- Code review mentorship
- Architecture guidance
- Career development support

Thank you for contributing to Nutrisense! Your help makes this project better for everyone. 🚀