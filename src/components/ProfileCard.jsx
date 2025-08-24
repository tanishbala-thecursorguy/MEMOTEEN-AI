import React from 'react';
import { Icon } from './Icon';

export default function ProfileCard({ user, age, canAdd }) {
  const nb = user?.dob ? nextBirthday(user.dob) : null;
  const days = nb ? daysUntil(nb) : null;
  
  function nextBirthday(dobStr) {
    const dob = new Date(dobStr);
    const now = new Date();
    let year = now.getFullYear();
    let nb = new Date(year, dob.getMonth(), dob.getDate());
    if (nb < now) nb = new Date(year+1, dob.getMonth(), dob.getDate());
    return nb.toISOString().slice(0,10);
  }
  
  function daysUntil(dateStr) {
    const target = new Date(dateStr);
    const now = new Date();
    const diff = target.getTime() - now.getTime();
    return Math.ceil(diff / (1000*60*60*24));
  }
  
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm mb-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white grid place-items-center font-semibold">{user.name[0]?.toUpperCase()}</div>
        <div>
          <div className="font-semibold">{user.name}</div>
          <div className="text-xs text-slate-500">DOB: {user.dob}</div>
        </div>
      </div>
      <div className="flex items-center gap-2 text-sm mb-3">
        <Icon.Calendar/>
        <span>Age: <b>{age ?? '—'}</b> {canAdd? '(Teen mode)': '(Read-only after 20)'}</span>
      </div>
      {days !== null && (
        <div className="text-xs text-slate-600">Next birthday in <b>{days}</b> days.</div>
      )}
    </div>
  )
}
