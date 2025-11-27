'use client';
import { useBreakpoint } from '@/hooks/useBreakpoint';

export default function ResponsiveToolWrapper({ children }: { children: React.ReactNode }) {
  const breakpoint = useBreakpoint();
  
  return (
    <div className={`tool-wrapper ${breakpoint}`}>
      {children}
    </div>
  );
}