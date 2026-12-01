import { Button, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';
export function QButton({ className, ...props }: ButtonProps) { return <Button variant="unstyled" {...props} className={cn('btn h-auto min-h-11 min-w-11 whitespace-normal rounded-full shadow-none', className)} />; }
