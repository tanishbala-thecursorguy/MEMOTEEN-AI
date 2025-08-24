import React, { useState } from 'react';
import { Icon } from './Icon';

export default function LockerStatus({ user, age }) {
  const isLocked = age >= 20;
  const [ceremony, setCeremony] = useState(false);
  
  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-700 text-white rounded-2xl p-5 shadow-md mb-6">
      <div className="flex items-center gap-2 mb-2">
        {isLocked ? <Icon.Unlock/> : <Icon.Lock/>}
        <span className="font-semibold">
          {isLocked ? 'Unlocked at 20' : 'Teen Mode Active'}
        </span>
      </div>
      <p className="text-sm text-white/80 mb-3">
        {isLocked 
          ? 'Your teen years are sealed. Additions are disabled. Relive your timeline and build your book.' 
          : 'You can keep adding memories until you turn 20.'
        }
      </p>
      {isLocked ? (
        <button 
          onClick={()=> setCeremony(v=>!v)} 
          className="w-full bg-white text-slate-900 rounded-xl py-2 hover:bg-slate-100"
        >
          {ceremony ? 'Close Ceremony' : 'Start Unlock Ceremony'}
        </button>
      ) : (
        <div className="text-xs text-white/70">
          Keep capturing your life. This will become a gift to your future self.
        </div>
      )}
      {ceremony && (
        <div className="mt-4 text-sm bg-white/10 rounded-xl p-3">
          <p className="mb-2">
            🎉 <b>Welcome to adulthood.</b> Here is your teenage time capsule. Be proud of how far you've come.
          </p>
          <p className="text-white/80">
            Tip: Open the Book tab to generate your Teen Memory Book and print it.
          </p>
        </div>
      )}
    </div>
  )
}
