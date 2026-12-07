import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface Props extends HTMLAttributes<HTMLDivElement> {}

export const GlassCard = forwardRef<HTMLDivElement, Props>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('glass p-5', className)} {...props} />
));
GlassCard.displayName = 'GlassCard';
