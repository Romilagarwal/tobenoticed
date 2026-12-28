import { cn } from '@/lib/utils';

interface PixelEyeProps {
  className?: string;
  tone?: 'on-blue' | 'on-dark' | 'on-light';
  size?: number;
}

export function PixelEye({ className, tone = 'on-blue', size = 28 }: PixelEyeProps) {
  const sclera = tone === 'on-light' ? '#111116' : '#F2F1EC';
  const iris = '#2A5FD8';
  const pupil = '#111116';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 10"
      fill="none"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn('shrink-0', className)}
    >
      <rect x="3" y="1" width="6" height="1" fill={sclera} />
      <rect x="2" y="2" width="8" height="1" fill={sclera} />
      <rect x="1" y="3" width="10" height="4" fill={sclera} />
      <rect x="2" y="7" width="8" height="1" fill={sclera} />
      <rect x="3" y="8" width="6" height="1" fill={sclera} />
      <rect x="4" y="3" width="4" height="4" fill={iris} />
      <rect x="5" y="4" width="2" height="2" fill={pupil} />
    </svg>
  );
}
