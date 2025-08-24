import React, { useMemo } from 'react';
import { Icon } from './Icon';
import { fmtDate, getDayOfYear, getMonthKey } from '../utils/helpers';
import { BookTheme, HandwrittenHeading, DecorativeDivider } from './BookTheme';
import MemoryCard from './MemoryCard';

export default function TimelineView({ memories, onToggleFav, onDelete, canAdd, query, setQuery }) {
  const sorted = useMemo(()=> 
    [...memories].sort((a,b)=> new Date(b.date) - new Date(a.date)), 
    [memories]
  );
  
  // Group memories by favorite days/months
  const favoriteDays = useMemo(() => {
    const days = new Set();
    memories.forEach(m => {
      if (m.isFavoriteDay) {
        days.add(getDayOfYear(m.date));
      }
    });
    return days;
  }, [memories]);
  
  const favoriteMonths = useMemo(() => {
    const months = new Set();
    memories.forEach(m => {
      if (m.isFavoriteMonth) {
        months.add(getMonthKey(m.date));
      }
    });
    return months;
  }, [memories]);
  
  return (
    <div className={`${BookTheme.page} rounded-2xl p-4 shadow-sm`}>
      <div className="flex items-center gap-2 mb-4">
        <HandwrittenHeading className="text-2xl">Your Teen Timeline</HandwrittenHeading>
      </div>
      
      <div className="flex items-center gap-2 mb-4">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-amber-200 bg-white w-full md:w-96">
          <Icon.Search className="text-amber-500"/>
          <input 
            value={query} 
            onChange={(e)=>setQuery(e.target.value)} 
            placeholder="Search title, text, tags..." 
            className="w-full outline-none" 
          />
        </div>
        {canAdd && <span className="text-xs text-amber-600 font-medium">Adding enabled</span>}
        {!canAdd && <span className="text-xs text-rose-600 font-medium">Add disabled (age 20+)</span>}
      </div>
      
      {/* Favorite Day/Month Summary */}
      {(favoriteDays.size > 0 || favoriteMonths.size > 0) && (
        <div className="mb-6 p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl border border-amber-200">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-amber-600">⭐</span>
            <span className="font-semibold text-amber-800">Your Special Markers</span>
          </div>
          <div className="flex flex-wrap gap-3 text-sm">
            {favoriteDays.size > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-amber-700">Favorite Days:</span>
                <span className="bg-amber-200 text-amber-800 px-2 py-1 rounded-full font-medium">
                  {favoriteDays.size} day{favoriteDays.size !== 1 ? 's' : ''}
                </span>
              </div>
            )}
            {favoriteMonths.size > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-amber-700">Favorite Months:</span>
                <span className="bg-amber-200 text-amber-800 px-2 py-1 rounded-full font-medium">
                  {favoriteMonths.size} month{favoriteMonths.size !== 1 ? 's' : ''}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
      
      <div className="space-y-4">
        {sorted.length === 0 && (
          <div className="text-center py-8 text-amber-600">
            <Icon.Book className="w-12 h-12 mx-auto mb-2 opacity-50"/>
            <p className="text-lg font-medium">No memories yet</p>
            <p className="text-sm">Use the <b>Add</b> tab to start your timeline</p>
          </div>
        )}
        
        {sorted.map(m => {
          const dayOfYear = getDayOfYear(m.date);
          const monthKey = getMonthKey(m.date);
          const isFavoriteDay = favoriteDays.has(dayOfYear);
          const isFavoriteMonth = favoriteMonths.has(monthKey);
          
          return (
            <MemoryCard 
              key={m.id} 
              m={m} 
              onToggleFav={()=>onToggleFav(m)} 
              onDelete={()=>onDelete(m)}
              isFavoriteDay={isFavoriteDay}
              isFavoriteMonth={isFavoriteMonth}
            />
          );
        })}
      </div>
      
      <DecorativeDivider className="my-6" />
    </div>
  )
}
