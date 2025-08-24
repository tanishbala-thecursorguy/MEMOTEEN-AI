import React from 'react';

export default function TipsCard() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
      <div className="font-semibold mb-2">Tips</div>
      <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
        <li>Use Favorites ★ to star your best memories.</li>
        <li>Tag entries like #first-crush, #win, #trip to find them fast.</li>
        <li>Build your Book from favorites for a clean print.</li>
      </ul>
    </div>
  )
}
