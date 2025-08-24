import React, { useRef } from 'react';
import { Icon } from './Icon';

export default function Settings({ user, setUser, onImport }) {
  const fileRef = useRef(null);
  
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-4">
      <div className="font-semibold">Settings</div>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input 
            value={user.name} 
            onChange={e=> setUser({...user, name: e.target.value})} 
            className="w-full border rounded-xl px-3 py-2" 
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Date of birth</label>
          <input 
            type="date" 
            value={user.dob} 
            onChange={e=> setUser({...user, dob: e.target.value})} 
            className="w-full border rounded-xl px-3 py-2" 
          />
        </div>
      </div>
      <div className="pt-2 border-t">
        <div className="text-sm font-medium mb-2">Data</div>
        <div className="flex items-center gap-3">
          <button 
            onClick={()=> fileRef.current?.click()} 
            className="px-3 py-2 rounded-xl border hover:bg-slate-50 inline-flex items-center gap-2"
          >
            <Icon.UploadCloud/>Import backup
          </button>
          <input 
            type="file" 
            ref={fileRef} 
            className="hidden" 
            accept="application/json" 
            onChange={e=>{ 
              const f=e.target.files?.[0]; 
              if(f) onImport(f) 
            }} 
          />
        </div>
        <p className="text-xs text-slate-500 mt-2">
          Backups allow you to migrate to a new device. For the real app, connect cloud storage + encryption.
        </p>
      </div>
    </div>
  )
}
