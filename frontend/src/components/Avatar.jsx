import { getAvatarTone, getInitials } from '../utils/formatters';

const SIZE_CLASSES = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
};

export default function Avatar({ username = '?', size = 'md', showDot = false }) {
  const tone = getAvatarTone(username);
  const initials = getInitials(username);

  return (
    <div className="relative inline-flex shrink-0">
      <div
        className={`${SIZE_CLASSES[size] || SIZE_CLASSES.md} flex items-center justify-center rounded-full ${tone} font-semibold`}
      >
        {initials}
      </div>
      {showDot && (
        <span className="absolute right-0 bottom-0 block h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
      )}
    </div>
  );
}
