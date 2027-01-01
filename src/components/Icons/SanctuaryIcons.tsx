import type { RouteId } from '../../types/sanctuary';

interface IconProps {
  size?: number;
  className?: string;
}

function SvgBase({ size = 18, className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </SvgBase>
  );
}

export function SettingsIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </SvgBase>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M4 7h16M4 12h16M4 17h11" />
    </SvgBase>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M7 5v14l11-7-11-7Z" fill="currentColor" stroke="none" />
    </SvgBase>
  );
}

export function PauseIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none" />
      <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none" />
    </SvgBase>
  );
}

export function HeartIcon({ filled = false, ...props }: IconProps & { filled?: boolean }) {
  return (
    <SvgBase {...props}>
      <path
        d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-4.5A5 5 0 0 1 21 11c-2 4.5-9 9-9 9Z"
        fill={filled ? 'currentColor' : 'none'}
      />
    </SvgBase>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </SvgBase>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M12 5v14M5 12h14" />
    </SvgBase>
  );
}

export function TrashIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
    </SvgBase>
  );
}

export function EditIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" />
    </SvgBase>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </SvgBase>
  );
}

export function MusicIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M9 18V6l12-2v12" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </SvgBase>
  );
}

export function VolumeIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9.5 9.5 0 0 1 0 14" />
    </SvgBase>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="m15 18-6-6 6-6" />
    </SvgBase>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="m9 18 6-6-6-6" />
    </SvgBase>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="m5 12 4.5 4.5L19 7" />
    </SvgBase>
  );
}

export function EyeIcon({ off = false, ...props }: IconProps & { off?: boolean }) {
  return (
    <SvgBase {...props}>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
      {off ? <path d="M3 3l18 18" /> : null}
    </SvgBase>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </SvgBase>
  );
}

export function UploadIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M12 15V3m0 0-4 4m4-4 4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </SvgBase>
  );
}

export function ShuffleIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="m16 3 5 0v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
    </SvgBase>
  );
}

export function SkipNextIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M5 4l10 8-10 8V4ZM19 5v14" />
    </SvgBase>
  );
}

export function SkipPrevIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M19 20 9 12l10-8v16ZM5 5v14" />
    </SvgBase>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </SvgBase>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M12 17v5M9 3h6l-1 6 3 3v2H7v-2l3-3-1-6Z" />
    </SvgBase>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </SvgBase>
  );
}

export function FileTextIcon(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6M8 13h8M8 17h6" />
    </SvgBase>
  );
}

export function RouteIcon({ routeId, size = 15, className }: IconProps & { routeId: RouteId }) {
  switch (routeId) {
    case 'welcome':
      return (
        <SvgBase size={size} className={className}>
          <path d="m12 3 2.4 6.2L21 12l-6.6 2.8L12 21l-2.4-6.2L3 12l6.6-2.8L12 3Z" />
        </SvgBase>
      );
    case 'friendship':
      return <HeartIcon size={size} className={className} />;
    case 'letters':
      return (
        <SvgBase size={size} className={className}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </SvgBase>
      );
    case 'memories':
      return (
        <SvgBase size={size} className={className}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="8.5" cy="9" r="1.5" />
          <path d="m21 16-5-5-6 6-2-2-5 5" />
        </SvgBase>
      );
    case 'cared-for':
      return (
        <SvgBase size={size} className={className}>
          <path d="M12 21a7 7 0 0 0 7-7c0-5-7-11-7-11S5 9 5 14a7 7 0 0 0 7 7Z" />
        </SvgBase>
      );
    case 'heavy-heart':
      return (
        <SvgBase size={size} className={className}>
          <path d="M12 3 4 7v6c0 5 3.4 7.7 8 9 4.6-1.3 8-4 8-9V7l-8-4Z" />
        </SvgBase>
      );
    case 'open-when':
      return (
        <SvgBase size={size} className={className}>
          <path d="M4 10 12 4l8 6v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9Z" />
          <path d="m4 10 8 5 8-5" />
        </SvgBase>
      );
    case 'prayer-jar':
      return (
        <SvgBase size={size} className={className}>
          <path d="M8 4h8M9 4v3l-3 3v8a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-8l-3-3V4" />
          <path d="M9 14h6" />
        </SvgBase>
      );
    case 'declarations':
      return (
        <SvgBase size={size} className={className}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22.5v-17Z" />
          <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5a2.5 2.5 0 0 1 2.5 2.5v-17Z" />
        </SvgBase>
      );
    case 'rooted':
      return (
        <SvgBase size={size} className={className}>
          <path d="M12 3v12M12 10c4 0 7-3 7-7-4 0-7 3-7 7ZM12 13c-4 0-7-3-7-7 4 0 7 3 7 7ZM8 21c1.2-2.2 2.5-3.3 4-3.3s2.8 1.1 4 3.3" />
        </SvgBase>
      );
    case 'thirty-days':
      return (
        <SvgBase size={size} className={className}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </SvgBase>
      );
    case 'truth':
      return (
        <SvgBase size={size} className={className}>
          <circle cx="12" cy="12" r="9" />
          <path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z" />
        </SvgBase>
      );
    case 'planner':
      return <CalendarIcon size={size} className={className} />;
    case 'goals':
      return (
        <SvgBase size={size} className={className}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
        </SvgBase>
      );
    case 'journals':
      return (
        <SvgBase size={size} className={className}>
          <path d="M20 4c-5 0-9 3-11 8l-2 8 8-2c5-2 8-6 8-11 0-1-1-3-3-3Z" />
          <path d="M7 17 15 9" />
        </SvgBase>
      );
    case 'sermons':
      return (
        <SvgBase size={size} className={className}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
        </SvgBase>
      );
    case 'worship':
      return <MusicIcon size={size} className={className} />;
    case 'vault':
      return (
        <SvgBase size={size} className={className}>
          <path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1Z" />
        </SvgBase>
      );
    case 'quiet-room':
      return (
        <SvgBase size={size} className={className}>
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        </SvgBase>
      );
  }
}
