import React from 'react';

function cn(...classes) { return classes.filter(Boolean).join(" ") }

export const Icon = {
  Plus: (p)=> (<svg viewBox="0 0 24 24" className={cn("w-5 h-5", p.className)} fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>),
  Star: (p)=> (<svg viewBox="0 0 24 24" className={cn("w-5 h-5", p.className)} fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>),
  StarLine: (p)=> (<svg viewBox="0 0 24 24" className={cn("w-5 h-5", p.className)} fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>),
  Search: (p)=> (<svg viewBox="0 0 24 24" className={cn("w-5 h-5", p.className)} fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>),
  Upload: (p)=> (<svg viewBox="0 0 24 24" className={cn("w-5 h-5", p.className)} fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>),
  Lock: (p)=> (<svg viewBox="0 0 24 24" className={cn("w-5 h-5", p.className)} fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>),
  Unlock: (p)=> (<svg viewBox="0 0 24 24" className={cn("w-5 h-5", p.className)} fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 9 0"/></svg>),
  Book: (p)=> (<svg viewBox="0 0 24 24" className={cn("w-5 h-5", p.className)} fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M20 22H6.5A2.5 2.5 0 0 1 4 19.5V5a2 2 0 0 1 2-2H20z"/></svg>),
  Chat: (p)=> (<svg viewBox="0 0 24 24" className={cn("w-5 h-5", p.className)} fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a4 4 0 0 1-4 4H7l-4 4V5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/></svg>),
  Calendar: (p)=> (<svg viewBox="0 0 24 24" className={cn("w-5 h-5", p.className)} fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>),
  Trash: (p)=> (<svg viewBox="0 0 24 24" className={cn("w-5 h-5", p.className)} fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>),
  Download: (p)=> (<svg viewBox="0 0 24 24" className={cn("w-5 h-5", p.className)} fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>),
  UploadCloud: (p)=> (<svg viewBox="0 0 24 24" className={cn("w-5 h-5", p.className)} fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 16l-4-4-4 4"/><path d="M12 12v9"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 4 16.3"/></svg>),
  Play: (p)=> (<svg viewBox="0 0 24 24" className={cn("w-5 h-5", p.className)} fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>)
}
