import type { IconName } from './copy'

/**
 * Line icons for "What we film". Drawn on a 24 grid with a single stroke, so
 * they read like a quiet logo wall without borrowing anybody's logo.
 */
const PATHS: Record<IconName, string[]> = {
  house: ['M3 11.2 12 4l9 7.2', 'M5.5 9.6V20h13V9.6', 'M10 20v-5.5h4V20'],
  sofa: [
    'M5 12.5V10a2.5 2.5 0 0 1 2.5-2.5h9A2.5 2.5 0 0 1 19 10v2.5',
    'M3.5 13.2a1.7 1.7 0 0 1 3.4 0V15h10.2v-1.8a1.7 1.7 0 0 1 3.4 0V18H3.5z',
    'M5.5 18v2M18.5 18v2',
  ],
  drone: [
    'M10 10h4v4h-4z',
    'M10 10 7.2 7.2M14 10l2.8-2.8M10 14l-2.8 2.8M14 14l2.8 2.8',
    'M3 5.5h6M15 5.5h6M3 18.5h6M15 18.5h6',
    'M6 5.5v1.7M18 5.5v1.7M6 18.5v-1.7M18 18.5v-1.7',
  ],
  fpv: [
    'M3 10a2.5 2.5 0 0 1 2.5-2.5h13A2.5 2.5 0 0 1 21 10v3.5a2.5 2.5 0 0 1-2.5 2.5h-3.3l-1.7-2h-3l-1.7 2H5.5A2.5 2.5 0 0 1 3 13.5z',
    'M12 7.5V4M12 4l2.4-1.5',
  ],
  agent: ['M12 11a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2z', 'M4.8 20.5c.9-3.7 3.8-6.2 7.2-6.2s6.3 2.5 7.2 6.2', 'M12 14.3l-1 2.2 1 1.3 1-1.3z'],
  crane: ['M6 21V3.5', 'M3.5 21h6', 'M6 4.5h14.5', 'M6 8l3.5-3.5', 'M17 4.5V11', 'M15.8 11h2.4v2.4h-2.4z', 'M2.5 4.5H6'],
  camera: [
    'M4.5 7.5h3l1.6-2.5h5.8l1.6 2.5h3A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5V9a1.5 1.5 0 0 1 1.5-1.5z',
    'M12 17a3.7 3.7 0 1 0 0-7.4 3.7 3.7 0 0 0 0 7.4z',
  ],
  reel: ['M8.5 2.8h7a2 2 0 0 1 2 2v14.4a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2V4.8a2 2 0 0 1 2-2z', 'M10.6 9.4v5.2l4.2-2.6z'],
  car: [
    'M3.5 15.5v-2.8l1.9-4A2 2 0 0 1 7.2 7.5h9.6a2 2 0 0 1 1.8 1.2l1.9 4v2.8a1 1 0 0 1-1 1h-1',
    'M5.5 16.5h-1a1 1 0 0 1-1-1',
    'M7.5 18.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM16.5 18.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    'M9.5 16.5h5M4.5 12.5h15',
  ],
  yacht: [
    'M2.8 14.5h18.4l-2.6 4H5.4z',
    'M6 14.5l1.8-4.2h8l2.2 4.2',
    'M9.5 10.3l1.2-2.8h3.8',
    'M2.5 21c1.6 0 1.6-.9 3.2-.9s1.6.9 3.2.9 1.6-.9 3.1-.9 1.6.9 3.2.9 1.6-.9 3.2-.9 1.6.9 3.1.9',
  ],
}

export function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

/** The approved mark: one even-odd path, the slot is a real hole. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M22 6 H78 V94 H22 Z M45.5 24 H54.5 V70 H45.5 Z" />
    </svg>
  )
}

export function Plus() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

export function Play() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M5 3.2v9.6L12.6 8z" fill="currentColor" />
    </svg>
  )
}

export function Close() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function Arrow() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 12 12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  )
}
