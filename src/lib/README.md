# Example lib/utils file structure

You can add shared utilities here. For example:

## Suggested structure:

```
lib/
├── utils/
│   ├── cn.ts           # Class name utility (for Tailwind)
│   ├── format.ts       # Formatting utilities
│   └── constants.ts    # App constants
├── hooks/
│   └── useDebounce.ts  # Custom hooks
└── api/
    └── client.ts       # API client setup
```

## Example utility: cn.ts

```typescript
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

This requires installing `clsx` and `tailwind-merge`:

```bash
npm install clsx tailwind-merge
```
