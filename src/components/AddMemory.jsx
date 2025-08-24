import React, { useState, useEffect } from 'react';
import { Icon } from './Icon';
import { toBase64, detectMood, getDayOfYear, getMonthKey } from '../utils/helpers';
import { BookTheme, HandwrittenHeading, DecorativeDivider } from './BookTheme';

export default function AddMemory({ canAdd, onAdd, existingMemories = [] }) {
  const [date, setDate] = useState(()=> new Date().toISOString().slice(0,10));
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [tags, setTags] = useState('');
  const [type, setType] = useState('text');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [sharedWith, setSharedWith] = useState('');
  const [isFavoriteDay, setIsFavoriteDay] = useState(false);
  const [isFavoriteMonth, setIsFavoriteMonth] = useState(false);

  useEffect(()=> {
    if (!file) { setPreview(null); return }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return ()=> URL.revokeObjectURL(url);
  }, [file]);

  // Check if this day/month is already marked as favorite
  useEffect(() => {
    if (existingMemories.length > 0) {
      const dayOfYear = getDayOfYear(date);
      const monthKey = getMonthKey(date);
      
      const hasFavoriteDay = existingMemories.some(m => 
        getDayOfYear(m.date) === dayOfYear && m.isFavoriteDay
      );
      const hasFavoriteMonth = existingMemories.some(m => 
        getMonthKey(m.date) === monthKey && m.isFavoriteMonth
      );
      
      setIsFavoriteDay(hasFavoriteDay);
      setIsFavoriteMonth(hasFavoriteMonth);
    }
  }, [date, existingMemories]);

  async function submit() {
    if (!canAdd) return alert('Adding is disabled after you turn 20.');
    if (!title && !text && !file) return alert('Add some content.');
    
    let dataUrl = null, mime = null;
    if (file) { dataUrl = await toBase64(file); mime = file.type }
    
    const mood = detectMood(text || title);
    const sharedFriends = tagsToArr(sharedWith);
    
    const mem = { 
      date, 
      title, 
      text, 
      type: file? inferType(file.type) : type, 
      dataUrl, 
      mime, 
      tags: tagsToArr(tags), 
      favorite: false, 
      mood,
      sharedWith: sharedFriends.length > 0 ? sharedFriends : undefined,
      isFavoriteDay,
      isFavoriteMonth
    };
    
    onAdd(mem);
    
    // reset
    setTitle(''); setText(''); setTags(''); setFile(null); setPreview(null);
    setSharedWith(''); setIsFavoriteDay(false); setIsFavoriteMonth(false);
  }

  function inferType(mime) {
    if (mime.startsWith('image/')) return 'photo';
    if (mime.startsWith('video/')) return 'video';
    if (mime.startsWith('audio/')) return 'audio';
    return 'file';
  }

  function tagsToArr(s) { return s.split(/[,#\s]+/).map(t=>t.trim()).filter(Boolean) }

  return (
    <div className={`${BookTheme.page} rounded-2xl p-4 shadow-sm`}>
      <div className="flex items-center gap-2 mb-3">
        <Icon.Upload/>
        <HandwrittenHeading className="text-xl">Add a Memory</HandwrittenHeading>
        {!canAdd && <span className="ml-auto text-xs text-rose-600">Locked (20+)</span>}
      </div>
      
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div>
            <label className="block text-sm mb-1 font-medium">Date</label>
            <input 
              type="date" 
              value={date} 
              onChange={e=>setDate(e.target.value)} 
              className="w-full border border-amber-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-300" 
            />
          </div>
          
          <div>
            <label className="block text-sm mb-1 font-medium">Title</label>
            <input 
              value={title} 
              onChange={e=>setTitle(e.target.value)} 
              placeholder="e.g., First day at new school" 
              className="w-full border border-amber-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-300" 
            />
          </div>
          
          <div>
            <label className="block text-sm mb-1 font-medium">Story / Notes</label>
            <textarea 
              value={text} 
              onChange={e=>setText(e.target.value)} 
              rows={5} 
              placeholder="Write your story..." 
              className="w-full border border-amber-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-300" 
            />
          </div>
          
          <div>
            <label className="block text-sm mb-1 font-medium">Tags</label>
            <input 
              value={tags} 
              onChange={e=>setTags(e.target.value)} 
              placeholder="#first-crush, #win, #trip" 
              className="w-full border border-amber-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-300" 
            />
          </div>
          
          <div>
            <label className="block text-sm mb-1 font-medium">Share with Friends</label>
            <input 
              value={sharedWith} 
              onChange={e=>setSharedWith(e.target.value)} 
              placeholder="friend1, friend2 (optional)" 
              className="w-full border border-amber-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-300" 
            />
            <p className="text-xs text-amber-600 mt-1">
              If they have TeenLocker, this memory will appear in their timeline too!
            </p>
          </div>
          
          <div>
            <label className="block text-sm mb-1 font-medium">Type (if no file)</label>
            <select 
              value={type} 
              onChange={e=>setType(e.target.value)} 
              className="w-full border border-amber-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-300"
            >
              <option value="text">text</option>
              <option value="photo">photo</option>
              <option value="video">video</option>
              <option value="audio">audio</option>
              <option value="file">file</option>
            </select>
          </div>
          
          <button 
            onClick={submit} 
            className="bg-amber-600 text-white px-4 py-2 rounded-xl hover:bg-amber-700 transition-colors inline-flex items-center gap-2"
          >
            <Icon.Plus/>Add Memory
          </button>
        </div>
        
        <div className="space-y-3">
          <div>
            <label className="block text-sm mb-1 font-medium">Attach a file (optional)</label>
            <input 
              type="file" 
              accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.txt" 
              onChange={e=>setFile(e.target.files?.[0]||null)} 
              className="w-full" 
            />
          </div>
          
          {/* Favorite Day/Month Selection */}
          <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
            <div className="text-sm font-medium mb-2 text-amber-800">Special Markers</div>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  checked={isFavoriteDay} 
                  onChange={e=>setIsFavoriteDay(e.target.checked)}
                  className="text-amber-600 focus:ring-amber-300"
                />
                <span className="text-sm text-amber-700">⭐ Mark as Favorite Day of the Year</span>
              </label>
              <label className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  checked={isFavoriteMonth} 
                  onChange={e=>setIsFavoriteMonth(e.target.checked)}
                  className="text-amber-600 focus:ring-amber-300"
                />
                <span className="text-sm text-amber-700">🌟 Mark as Favorite Month</span>
              </label>
            </div>
            <p className="text-xs text-amber-600 mt-2">
              These will show up as golden bookmarks in your timeline and book!
            </p>
          </div>
          
          {preview && (
            <div className="border border-amber-200 rounded-xl p-3 bg-amber-50">
              <div className="text-xs text-amber-600 mb-2 font-medium">Preview</div>
              {file?.type?.startsWith('image/') && <img src={preview} className="rounded-xl max-h-72 object-contain w-full"/>}
              {file?.type?.startsWith('video/') && <video controls className="rounded-xl w-full max-h-72" src={preview}/>} 
              {file?.type?.startsWith('audio/') && <audio controls className="w-full" src={preview}/>} 
              {!file?.type?.startsWith('image/') && !file?.type?.startsWith('video/') && !file?.type?.startsWith('audio/') && (
                <div className="text-sm">{file?.name}</div>
              )}
            </div>
          )}
          
          <div className="text-xs text-amber-600">
            Your files are converted to base64 and stored locally in this demo.
          </div>
        </div>
      </div>
      
      <DecorativeDivider className="my-4" />
    </div>
  )
}

