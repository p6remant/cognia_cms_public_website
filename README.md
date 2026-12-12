# Cognia CMS Public Template

Public website frontend built with **React 19**, **Next.js**, **TypeScript**, **Puck (`@puckeditor/core`)**, **TanStack Form**, and **Tailwind CSS v4**.

---

## Tech Stack

- **Package Manager:** `pnpm`
- **Framework:** Next.js (App Router) + React 19 + TypeScript (Strict Mode)
- **Page Rendering:** Puck (`@puckeditor/core`) `<Render />` with composable `Slot` primitives and dynamic backend JSON/API templates
- **Forms & Validation:** TanStack Form (`@tanstack/react-form`) + Zod
- **Styling & Icons:** Tailwind CSS v4 + `clsx` & `tailwind-merge` (`cn` utility) + `lucide-react`
- **Code Quality:** ESLint (Flat Config, `strictTypeChecked`), Prettier, TypeScript
- **Git Workflow:** Husky, `lint-staged`, Commitlint, Commitizen, `validate-branch-name`

---

## Prerequisites

- **Node.js:** `v20+` (recommended `v22+`)
- **pnpm:** `v10+`

---

## Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

> Running `pnpm install` automatically initializes Husky git hooks via the `prepare` script.

Create a local `.env` from `.env.sample` and set `API_BASE_URL` as needed. The local `.env` file
is ignored by Git.

### 2. Start the Development Server

```bash
pnpm run dev
```

The homepage is server-rendered for each request. Set `API_BASE_URL` in `.env`; the incoming
request domain is sent to the CMS in the `X-Website-Domain` header, and the Puck payload from
`data.content` is rendered by the configured Puck components.

### 3. Build for Production

```bash
pnpm run build
```

### 4. Preview Production Build

```bash
pnpm run preview
```

---

## Available Scripts

| Command                    | Description                                                                  |
| :------------------------- | :--------------------------------------------------------------------------- |
| `pnpm run dev`             | Start Next.js development server with HMR                                    |
| `pnpm run build`           | Run TypeScript type check (`tsc --noEmit`) and bundle Next.js for production |
| `pnpm run preview`         | Locally preview the production build (`next start`)                          |
| `pnpm run lint`            | Run ESLint across the codebase                                               |
| `pnpm run format`          | Format all files with Prettier                                               |
| `pnpm run typecheck`       | Run TypeScript type checking (`tsc --noEmit`)                                |
| `pnpm run commit`          | Interactive Conventional Commits prompt via Commitizen (`cz`)                |
| `pnpm run validate-branch` | Validate current Git branch name against repository conventions              |

---

## Folder Structure

```text
cognia_cms_public_template/
├── .husky/                     # Git hooks (pre-commit, commit-msg, pre-push)
├── public/                     # Static assets (/images/*)
├── src/
│   ├── app/                    # Next.js App Router pages, layouts & global styles
│   │   ├── globals.css         # Tailwind CSS v4 entry & theme tokens
│   │   ├── layout.tsx          # Root layout with Google Fonts & metadata
│   │   ├── page.tsx            # Website page rendered for the current domain
│   │   └── templates/
│   │       └── [templateId]/
│   │           └── page.tsx    # Full website rendered dynamically via Puck (<PuckPageRenderer />)
│   ├── components/             # Reusable UI primitives & interactive widgets
│   │   └── ui/
│   │       ├── AccordionListWidget.tsx
│   │       ├── AppImage.tsx
│   │       ├── AppLink.tsx
│   │       ├── ButtonLink.tsx
│   │       ├── Eyebrow.tsx
│   │       ├── NavHeaderWidget.tsx
│   │       ├── OrbitalShowcaseWidget.tsx
│   │       ├── ScalesEmblem.tsx
│   │       ├── TabbedAccordionWidget.tsx
│   │       ├── TagBadge.tsx
│   │       └── index.ts
│   ├── data/
│   │       ├── template-a.json # Template A blocks, content & CSS styles
│   │       └── template-b.json # Template B blocks, content & CSS styles
│   ├── features/
│   │   ├── puck/               # Puck Editor (<Render />) integration
│   │   │   ├── components/
│   │   │   │   └── PuckPageRenderer.tsx
│   │   │   ├── config/
│   │   │   │   └── puck.config.tsx
│   │   │   └── types/
│   │   │       └── puck.types.ts
│   │   └── templates/          # Template selection UI
│   │       └── components/
│   │           ├── TemplateCard.tsx
│   │           └── TemplateSelectionSection.tsx
│   ├── lib/
│   │   ├── api-client.ts       # Typed fetch wrapper
│   │   ├── template-service.ts # Dynamic API & static fallback template loader
│   │   └── utils.ts            # `cn()` & `buildCssVarsStyle()` utilities
│   └── types/
│       ├── css.d.ts
│       └── index.ts
├── .commitlintrc.cjs           # Commitlint configuration
├── .prettierrc                 # Prettier configuration
├── .prettierignore             # Prettier ignored paths
├── eslint.config.mjs           # ESLint flat configuration (strictTypeChecked)
├── next.config.ts              # Next.js configuration
├── postcss.config.mjs          # PostCSS + Tailwind CSS v4 configuration
├── tsconfig.json               # TypeScript configuration (`@/*` alias & strict rules)
└── package.json
```
