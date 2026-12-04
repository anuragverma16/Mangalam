import { ChevronRight } from 'lucide-react';

export const AnnouncementBar = () => (
  <div className="announcement-bar px-4 py-2 text-white">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-7 gap-y-1">
      <span className="flex items-center gap-1.5 text-[10px] font-medium tracking-wide md:text-xs"><ChevronRight size={13} className="text-[#e6c879]" />Free shipping over ₹500</span>
      <span className="hidden h-3 w-px bg-white/25 sm:block" />
      <span className="flex items-center gap-1.5 text-[10px] font-medium tracking-wide md:text-xs"><ChevronRight size={13} className="text-[#e6c879]" />Easy 7-day returns</span>
      <span className="hidden h-3 w-px bg-white/25 sm:block" />
      <span className="hidden items-center gap-1.5 text-xs font-medium tracking-wide md:flex"><ChevronRight size={13} className="text-[#e6c879]" />New styles for the whole family</span>
    </div>
  </div>
);
