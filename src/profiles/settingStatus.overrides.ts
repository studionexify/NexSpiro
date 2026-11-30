// Manual status downgrades. Anything not listed is "implemented" if referenced by engine code, else "ignored".
export const STATUS_OVERRIDES: Record<string, { status: 'partial' | 'ignored'; note: string }> = {};
