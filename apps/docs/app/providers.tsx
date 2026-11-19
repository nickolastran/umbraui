'use client';

import { ThemeProvider } from 'umbra-ui';
import { Shell } from '@/components/Shell';
import { TokenOverridesProvider } from '@/components/TokenEditor';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <TokenOverridesProvider>
        <Shell>{children}</Shell>
      </TokenOverridesProvider>
    </ThemeProvider>
  );
}
