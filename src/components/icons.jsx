const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export function FocusIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.3" />
      <circle cx="12" cy="12" r="4.4" />
      <circle cx="12" cy="12" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TeamIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.6 20c0-3.6 2.6-6.4 5.4-6.4s5.4 2.8 5.4 6.4" />
      <circle cx="17.2" cy="7.2" r="2.3" />
      <path d="M14.9 13.7c2.5.4 4.5 2.9 4.5 6.1" />
    </svg>
  );
}

export function SproutIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21v-9.5" />
      <path d="M12 11.2c-4.2 0-7.4-2.9-7.4-7.4 4.2 0 7.4 2.9 7.4 7.4z" />
      <path d="M12 13.4c4-.2 6.9-2.9 6.9-7 -4 .2-6.9 2.9-6.9 7z" />
    </svg>
  );
}

export function LockIcon(props) {
  return (
    <svg {...base} {...props}>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.2" />
      <path d="M7.5 10.5V7.2a4.5 4.5 0 0 1 9 0v3.3" />
      <circle cx="12" cy="15.3" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ToolIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M14.2 6.2a4 4 0 0 0-5.4 4.9L3.6 16.3a1.7 1.7 0 0 0 2.4 2.4l5.2-5.2a4 4 0 0 0 4.9-5.4l-2.6 2.6-2.1-.6-.6-2.1 2.6-2.6z" />
    </svg>
  );
}

export function MailboxIcon(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.4" />
      <path d="M3.4 6.7l8.6 6.4 8.6-6.4" />
    </svg>
  );
}
