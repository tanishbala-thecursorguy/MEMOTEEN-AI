import React from 'react';

export default function Onboarding({ onSubmit }) {
  return (
    <div className="max-w-xl mx-auto bg-white shadow-lg rounded-2xl p-6 border border-slate-200">
      <h1 className="text-2xl font-semibold mb-2">Create your TeenLocker</h1>
      <p className="text-slate-600 mb-6">A private time capsule for ages 13–19. You can view everything — but adding stops automatically when you turn 20.</p>
      <form onSubmit={(e)=> { e.preventDefault(); onSubmit(e.target) }} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input name="name" className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-300" placeholder="Your first name"/>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Date of birth</label>
          <input name="dob" type="date" className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-300" />
        </div>
        <button className="w-full bg-slate-900 text-white rounded-xl py-2.5 hover:bg-slate-800">Create Locker</button>
      </form>
      <p className="text-xs text-slate-500 mt-4">By continuing you agree that this is a personal diary app for teens. Content stays private on your device in this demo.</p>
    </div>
  )
}
