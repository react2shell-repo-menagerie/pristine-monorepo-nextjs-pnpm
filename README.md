# monorepo-nextjs-pnpm - PRISTINE

This monorepo contains pristine versions of React/Next.js packages without any known vulnerabilities.

## Project Type
pnpm monorepo workspace with Next.js web app and shared package

## Variant: pristine

### Workspace Structure
- **Root**: pnpm workspace configuration
- **packages/web**: Next.js application with vulnerable/pristine Next.js and React versions
- **packages/shared**: Shared utility library used by the web application

### Dependencies (packages/web)
```json
{
  "nextVersion": "15.1.9",
  "reactVersion": "19.0.0",
  "reactDomVersion": "19.0.0"
}
```

## Testing

To check for vulnerabilities:
```bash
pnpm test
```

To apply fixes:
```bash
pnpm run fix
```

## Setup

```bash
pnpm install
pnpm run dev
```

Then open [http://localhost:3000](http://localhost:3000) with your browser.

## Workspace Commands

- `pnpm --filter web dev` - Run dev server for web package
- `pnpm --filter web build` - Build web package
- `pnpm --filter shared <cmd>` - Run command in shared package
