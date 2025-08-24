import React from 'react';
import { Icon } from './Icon';
import { fmtDate, cn, getDayOfYear, getMonthKey } from '../utils/helpers';
import { BookTheme, PolaroidFrame, HandwrittenHeading, DecorativeDivider } from './BookTheme';
import MediaPreview from './MediaPreview';

export default function MemoryCard({ m, onToggleFav, onDelete, isFavoriteDay = false, isFavoriteMonth = false }) {
  const isShared = m.sharedWith && m.sharedWith.length > 0;
  
  return (
    <div className={`${BookTheme.page} rounded-2xl p-4 shadow-sm relative overflow-hidden`}>
      {/* Favorite Day/Month Golden Bookmark */}
      {(isFavoriteDay || isFavoriteMonth) && (
        <div className="absolute top-0 right-0 w-0 h-0 border-l-[20px] border-l-transparent border-t-[20px] border-t-amber-400 z-10" />
      )}
      
      {/* Shared Memory Indicator */}
      {isShared && (
        <div className="absolute top-2 left-2 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
          👥 Shared
        </div>
      )}
      
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="text-xs text-slate-500 mb-1">
            {fmtDate(m.date)} · {m.type}
            {isFavoriteDay && (
              <span className="ml-2 text-amber-600 font-semibold">⭐ Favorite Day</span>
            )}
            {isFavoriteMonth && (
              <span className="ml-2 text-amber-600 font-semibold">🌟 Favorite Month</span>
            )}
          </div>
          
          <HandwrittenHeading className="text-lg mb-2">
            {m.title || '(untitled)'}
          </HandwrittenHeading>
          
          {/* Mood indicator with book theme */}
          <div className="mb-2">
            <span className="text-xs text-slate-500">Mood: </span>
            <span className={cn(
              "text-xs px-2 py-1 rounded-full font-medium",
              m.mood==='positive'&&'bg-emerald-100 text-emerald-700', 
              m.mood==='negative'&&'bg-rose-100 text-rose-700', 
              m.mood==='neutral'&&'bg-slate-100 text-slate-700'
            )}>
              {m.mood}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={onToggleFav} 
            title="Toggle favorite" 
            className={cn("p-2 rounded-lg transition-colors", 
              m.favorite? 'text-amber-500 bg-amber-50 hover:bg-amber-100':'hover:bg-slate-100'
            )}
          >
            {m.favorite? <Icon.Star/>: <Icon.StarLine/>}
          </button>
          <button 
            onClick={onDelete} 
            title="Delete" 
            className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <Icon.Trash/>
          </button>
        </div>
      </div>
      
      {/* Story content */}
      {m.text && (
        <div className="mt-3 p-3 bg-amber-50 rounded-lg border-l-4 border-amber-200">
          <p className="whitespace-pre-wrap text-slate-700 font-serif">
            {m.text}
          </p>
        </div>
      )}
      
      {/* Media with book theme */}
      {m.dataUrl && (
        <div className="mt-3">
          {m.type === 'photo' ? (
            <PolaroidFrame caption={m.title || 'Memory'}>
              <MediaPreview m={m} />
            </PolaroidFrame>
          ) : (
            <MediaPreview m={m} />
          )}
        </div>
      )}
      
      {/* Tags with book theme */}
      {m.tags?.length>0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {m.tags.map((t,i)=>(
            <span key={i} className="text-xs px-2 py-1 rounded-full bg-amber-100 text-amber-700 border border-amber-200">
              #{t}
            </span>
          ))}
        </div>
      )}
      
      {/* Shared with info */}
      {isShared && (
        <div className="mt-3 pt-3 border-t border-amber-200">
          <div className="text-xs text-slate-500 mb-1">Shared with:</div>
          <div className="flex flex-wrap gap-1">
            {m.sharedWith.map((friend, i) => (
              <span key={i} className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700">
                {friend}
              </span>
            ))}
          </div>
        </div>
      )}
      
      {/* Decorative elements */}
      <DecorativeDivider className="my-3" />
    </div>
  )
}
