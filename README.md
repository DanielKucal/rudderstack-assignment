This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started
Install dependencies:
```bash
npm ci
```
Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Assumptions
API design is an important part of this assignment, so:
   - I've resigned from using Next.js server actions.
   - I included "/v1.0" in the routes, so proper API versioning can be added later without breaking changes.

## If given more time...
- NX monorepo including backend setup with NestJS, Swagger, API versioning, query builder, etc.
- Frontend setup with react-query–based hooks
- environment variables in .env + example env file
- i18n, a11y (keyboard navigation, screen readers)
- Docker image for deployment
- CI/CD setup
- API endpoints tests
- e2e/integration tests
- ability to jump back directly to clicked previous step in the wizard
- texts helping users understand what they're doing
