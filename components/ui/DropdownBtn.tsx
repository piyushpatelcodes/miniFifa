import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export type DropdownOption = {
  value: string;
  label: string;
};

type GroupDropdownProps = {
  label?: string;
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
};

export default function GroupDropdown({
  label = 'Group',
  options,
  value,
  onChange,
}: GroupDropdownProps) {
  const [open, setOpen] = useState<boolean>(false);
  const ref = useRef<HTMLDivElement | null>(null);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative inline-block">
      {/* Trigger */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex cursor-pointer items-center gap-2 rounded-xl bg-gray-400/20 px-4 py-2 text-sm font-semibold tracking-wider uppercase transition hover:bg-white hover:text-black"
      >
        {selected?.label ?? ''}
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute  left-0
    sm:right-0
    sm:left-auto  top-[calc(100%+8px)] right-0 z-9999 w-44 rounded-2xl border border-white/10 bg-[#1b1b1b] p-2 shadow-2xl backdrop-blur-3xl">
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`w-full cursor-pointer rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                value === opt.value ? 'bg-white text-black' : 'hover:bg-white/10'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
