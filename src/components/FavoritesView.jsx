import React from 'react';
import { Icon } from './Icon';
import { fmtDate } from '../utils/helpers';
import MediaPreview from './MediaPreview';

export default function FavoritesView({ memories, onToggleFav }) {
  return (
    <div className="space-y-4">
      {memories.length===0 && <div className="text-slate-500 text-sm">No favorites yet.</div>}
      {memories.map(m => (
        <div key={m.id} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500">{fmtDate(m.date)} · {m.type}</div>
              <div className="text-lg font-semibold">{m.title || '(untitled)'}</div>
            </div>
            <button 
              onClick={()=>onToggleFav(m)} 
              className="p-2 rounded-lg text-amber-500 bg-amber-50"
            >
              <Icon.Star/>
            </button>
          </div>
          {m.text && <p className="mt-2 text-slate-700">{m.text}</p>}
          {m.dataUrl && <MediaPreview m={m}/>}        
        </div>
      ))}
    </div>
  )
}
