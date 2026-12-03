'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { ToolSeoPayload } from '@/lib/seo-tool-payload';
export type { ToolSeoPayload };

const ToolSeoContext = createContext<ToolSeoPayload | null>(null);

export function ToolSeoProvider({
  payload,
  children,
}: {
  payload: ToolSeoPayload;
  children: ReactNode;
}) {
  return <ToolSeoContext.Provider value={payload}>{children}</ToolSeoContext.Provider>;
}

export function useToolSeoPayload(): ToolSeoPayload | null {
  return useContext(ToolSeoContext);
}
