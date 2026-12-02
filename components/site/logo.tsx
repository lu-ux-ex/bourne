import Image from 'next/image'
import { cn } from '@/lib/utils'

export function MothMark({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <span className={cn('relative block aspect-[2.7/1] overflow-hidden', className)}>
      <Image
        src="/art/logo-moth.png"
        alt=""
        fill
        sizes="120px"
        className={cn(
          'object-cover object-top',
          onDark ? 'mix-blend-screen [filter:grayscale(1)_invert(1)]' : 'ink-img',
        )}
      />
    </span>
  )
}

export function LogoLockup({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <figure className={cn('relative mx-auto w-full', className)}>
      <Image
        src="/art/logo-moth.png"
        alt="Bourne Carpentry logo: a death's-head hawkmoth with wings spread above a banner ribbon"
        width={1408}
        height={768}
        priority={priority}
        sizes="(min-width: 1024px) 560px, 90vw"
        className="ink-img h-auto w-full"
      />
      <svg
        viewBox="0 0 1408 768"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <path id="ribbon-arc" d="M 440 612 Q 705 712 970 612" fill="none" />
        </defs>
        <text
          fill="#3a2a1f"
          fontFamily="var(--font-alfa), serif"
          fontSize="40"
          textAnchor="middle"
        >
          <textPath href="#ribbon-arc" startOffset="50%" textLength="480" lengthAdjust="spacing">
            BOURNE CARPENTRY
          </textPath>
        </text>
      </svg>
    </figure>
  )
}
