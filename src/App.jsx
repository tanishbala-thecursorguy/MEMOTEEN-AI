import React, { useEffect, useMemo, useState } from "react";
import { ls, calcAge, backup } from './utils/helpers';
import { Icon } from './components/Icon';
import { cn } from './utils/helpers';
import { supabase, TABLES, initializeDatabase } from './utils/supabase';
import EntranceAnimation from './components/EntranceAnimation';
import AuthSystem from './components/AuthSystem';
import Onboarding from './components/Onboarding';
import ProfileCard from './components/ProfileCard';
import LockerStatus from './components/LockerStatus';
import TipsCard from './components/TipsCard';
import TimelineView from './components/TimelineView';
import AddMemory from './components/AddMemory';
import FavoritesView from './components/FavoritesView';
import BookBuilder from './components/BookBuilder';
import AIFriend from './components/AIFriend';
import Settings from './components/Settings';
import BackupManager from './components/BackupManager';

/**
 * TeenLocker – Enhanced MVP with Book Theme & Story Features
 *
 * New Features:
 * - 🎬 Video Animation Entrance with doors opening
 * - 🔐 Complete Authentication System with Supabase
 * - 📅 Favorites by Day & Month with golden bookmarks
 * - 🤖 AI Friend → Story Converter for meaningful conversations
 * - 📖 Book-Like Theme with page flipping animations
 * - 🗑 Deleted Memories → Backup system with restoration
 * - 👯 Shared Memories between friends
 * - 🎨 Aesthetic book theme (diary, scrapbook, luxe modes)
 */

// --------- Main App ---------
export default function App() {
  const [showEntrance, setShowEntrance] = useState(true);
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState(() => ls.get('teenlocker_user', null));
  const [memories, setMemories] = useState(() => ls.get('teenlocker_memories', []));
  const [tab, setTab] = useState('timeline');
  const [query, setQuery] = useState('');
  const [bookSelection, setBookSelection] = useState(() => new Set());
  const [showBackup, setShowBackup] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const age = useMemo(() => user?.age || (user?.dob ? calcAge(user.dob) : null), [user]);
  const isTeen = age !== null ? (age >= 13 && age < 20) : null;
  const canAdd = isTeen === true; // lock adding at 20+

  // Initialize Supabase and check for existing session
  useEffect(() => {
    const initializeApp = async () => {
      try {
        await initializeDatabase();
        
        // Check for existing session
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          // Get user profile from database
          const { data: profile } = await supabase
            .from(TABLES.USERS)
            .select('*')
            .eq('id', session.user.id)
            .single();
          
          if (profile) {
            setUser({
              id: profile.id,
              username: profile.username,
              email: profile.email,
              age: profile.age,
              createdAt: profile.created_at
            });
            setShowEntrance(false);
            setShowAuth(false);
          }
        }
      } catch (error) {
        console.error('Error initializing app:', error);
      }
    };

    initializeApp();
  }, []);

  // Save user to local storage
  useEffect(() => { 
    if (user) {
      ls.set('teenlocker_user', user);
    }
  }, [user]);
  
  useEffect(() => { 
    ls.set('teenlocker_memories', memories); 
  }, [memories]);

  // Handle entrance animation completion
  const handleEntranceComplete = () => {
    console.log('App: Entrance animation completed, transitioning to auth');
    setShowEntrance(false);
    setShowAuth(true);
  };

  // Handle authentication success
  const handleAuthSuccess = (userData) => {
    console.log('App: Authentication successful, user data:', userData);
    setUser(userData);
    setShowAuth(false);
    
    // Try to load user memories, but don't block the app if it fails
    loadUserMemories(userData.id).catch(error => {
      console.error('Failed to load memories, but continuing to main app:', error);
      // Continue to main app even if memory loading fails
    });
    
    // Fallback: ensure user gets into main app after a short delay
    setTimeout(() => {
      if (!user) {
        console.log('App: Fallback - ensuring user is set and app is accessible');
        setUser(userData);
        setShowAuth(false);
      }
    }, 1000);
  };

  // Load user memories from Supabase
  const loadUserMemories = async (userId) => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from(TABLES.MEMORIES)
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) {
        console.warn('Memory loading error (this is normal for new users):', error);
        // For new users, this is expected - they won't have memories yet
        setMemories([]);
        return;
      }
      
      if (data) {
        setMemories(data);
      } else {
        setMemories([]); // Ensure memories is always an array
      }
    } catch (error) {
      console.error('Error loading memories:', error);
      setMemories([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  // Save memory to Supabase
  const saveMemoryToSupabase = async (memory) => {
    if (!user?.id) return;

    try {
      const { error } = await supabase
        .from(TABLES.MEMORIES)
        .insert([{
          ...memory,
          user_id: user.id,
          created_at: new Date().toISOString()
        }]);

      if (error) throw error;
    } catch (error) {
      console.error('Error saving memory to Supabase:', error);
    }
  };

  // Update memory in Supabase
  const updateMemoryInSupabase = async (id, updates) => {
    if (!user?.id) return;

    try {
      const { error } = await supabase
        .from(TABLES.MEMORIES)
        .update(updates)
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) throw error;
    } catch (error) {
      console.error('Error updating memory in Supabase:', error);
    }
  };

  // Delete memory from Supabase
  const deleteMemoryFromSupabase = async (id) => {
    if (!user?.id) return;

    try {
      const { error } = await supabase
        .from(TABLES.MEMORIES)
        .delete()
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) throw error;
    } catch (error) {
      console.error('Error deleting memory from Supabase:', error);
    }
  };

  function handleSignUp(form) {
    const name = form.name.value.trim();
    const dob = form.dob.value;
    if (!name || !dob) return alert('Please enter your name and date of birth.');
    const a = calcAge(dob);
    if (a == null) return alert('Invalid DOB.');
    if (a < 13) return alert('TeenLocker is for ages 13+');
    // Allow sign-in for 20+ in read-only mode
    setUser({ name, dob, createdAt: new Date().toISOString() });
  }

  function addMemory(mem) {
    const newMemory = { ...mem, id: crypto.randomUUID() };
    setMemories(prev => [newMemory, ...prev]);
    saveMemoryToSupabase(newMemory);
  }
  
  function addStoryFromAI(story) {
    const newStory = { ...story, id: crypto.randomUUID() };
    setMemories(prev => [newStory, ...prev]);
    saveMemoryToSupabase(newStory);
  }
  
  function updateMemory(id, patch) {
    setMemories(prev => prev.map(m => m.id === id ? { ...m, ...patch } : m));
    updateMemoryInSupabase(id, patch);
  }
  
  function deleteMemory(id) {
    if (!confirm('Delete this memory? It will be backed up and can be restored later.')) return;
    
    const memoryToDelete = memories.find(m => m.id === id);
    if (memoryToDelete) {
      // Add to backup before deleting
      backup.add(memoryToDelete);
    }
    
    setMemories(prev => prev.filter(m => m.id !== id));
    deleteMemoryFromSupabase(id);
  }
  
  function restoreMemory(memory) {
    const restoredMemory = { ...memory, id: crypto.randomUUID() };
    setMemories(prev => [restoredMemory, ...prev]);
    saveMemoryToSupabase(restoredMemory);
  }

  function exportData() {
    const blob = new Blob([JSON.stringify({ user, memories }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'teenlocker-backup.json'; a.click();
    URL.revokeObjectURL(url);
  }
  
  function importData(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(reader.result);
        if (obj.user) setUser(obj.user);
        if (Array.isArray(obj.memories)) setMemories(obj.memories);
      } catch (e) { alert('Invalid backup file'); }
    };
    reader.readAsText(file);
  }

  // Sign out function
  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
      setMemories([]);
      setShowAuth(true);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return memories.filter(m => !q || (m.title?.toLowerCase().includes(q) || m.text?.toLowerCase().includes(q) || (m.tags || []).some(t => t.toLowerCase().includes(q))));
  }, [memories, query]);

  // Debug logging
  console.log('App: Current state - showEntrance:', showEntrance, 'showAuth:', showAuth, 'user:', !!user, 'userData:', user);

  // Show entrance animation first
  if (showEntrance) {
    console.log('App: Rendering entrance animation');
    return <EntranceAnimation onComplete={handleEntranceComplete} />;
  }

  // Show authentication system
  if (showAuth) {
    console.log('App: Rendering auth system');
    return <AuthSystem onAuthSuccess={handleAuthSuccess} />;
  }

  // Main app content
  if (user) {
    console.log('App: Rendering main app for user:', user.username || user.name);
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white text-slate-900">
        <header className="sticky top-0 z-20 backdrop-blur bg-white/80 border-b border-amber-200">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-amber-600 to-amber-800 text-white grid place-items-center font-bold">TL</div>
              <div>
                <div className="text-lg font-semibold">TeenLocker</div>
                <div className="text-xs text-amber-600">Welcome, {user?.username || user?.name}!</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setTab('timeline')} className={cn("px-3 py-1.5 rounded-xl text-sm transition-colors", tab === 'timeline' ? "bg-amber-600 text-white" : "hover:bg-amber-100")}>Timeline</button>
              <button onClick={() => setTab('add')} className={cn("px-3 py-1.5 rounded-xl text-sm transition-colors", tab === 'add' ? "bg-amber-600 text-white" : "hover:bg-amber-100")}><span className="inline-flex items-center gap-2"><Icon.Plus />Add</span></button>
              <button onClick={() => setTab('favorites')} className={cn("px-3 py-1.5 rounded-xl text-sm transition-colors", tab === 'favorites' ? "bg-amber-600 text-white" : "hover:bg-amber-100")}>Favorites</button>
              <button onClick={() => setTab('book')} className={cn("px-3 py-1.5 rounded-xl text-sm transition-colors", tab === 'book' ? "bg-amber-600 text-white" : "hover:bg-amber-100")}><span className="inline-flex items-center gap-2"><Icon.Book />Book</span></button>
              <button onClick={() => setTab('ai')} className={cn("px-3 py-1.5 rounded-xl text-sm transition-colors", tab === 'ai' ? "bg-amber-600 text-white" : "hover:bg-amber-100")}><span className="inline-flex items-center gap-2"><Icon.Chat />AI Friend</span></button>
              <button onClick={() => setTab('settings')} className={cn("px-3 py-1.5 rounded-xl text-sm transition-colors", tab === 'settings' ? "bg-amber-600 text-white" : "hover:bg-amber-100")}>Settings</button>
              <button onClick={exportData} className="px-3 py-1.5 rounded-xl text-sm hover:bg-amber-100 transition-colors inline-flex items-center gap-2"><Icon.Download />Backup</button>
              <button onClick={() => setShowBackup(!showBackup)} className="px-3 py-1.5 rounded-xl text-sm hover:bg-amber-100 transition-colors inline-flex items-center gap-2"><Icon.Trash />Deleted</button>
              <button onClick={handleSignOut} className="px-3 py-1.5 rounded-xl text-sm hover:bg-red-100 text-red-600 transition-colors">Sign Out</button>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-3">
              {loading && (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
                  <p className="text-amber-600">Loading your memories...</p>
                </div>
              )}
              
              {!loading && (
                <>
                  {tab === 'timeline' && (
                    <TimelineView
                      memories={filtered}
                      canAdd={canAdd}
                      query={query}
                      setQuery={setQuery}
                      onToggleFav={(m) => updateMemory(m.id, { favorite: !m.favorite })}
                      onDelete={(m) => deleteMemory(m.id)}
                    />
                  )}
                  {tab === 'add' && (
                    <AddMemory canAdd={canAdd} onAdd={addMemory} existingMemories={memories} />
                  )}
                  {tab === 'favorites' && (
                    <FavoritesView memories={memories.filter(m => m.favorite)} onToggleFav={(m) => updateMemory(m.id, { favorite: !m.favorite })} />
                  )}
                  {tab === 'book' && (
                    <BookBuilder
                      memories={memories}
                      selection={bookSelection}
                      setSelection={setBookSelection}
                    />
                  )}
                  {tab === 'ai' && (
                    <AIFriend memories={memories} user={user} onAddStory={addStoryFromAI} />
                  )}
                  {tab === 'settings' && (
                    <Settings user={user} setUser={setUser} onImport={importData} />
                  )}
                </>
              )}
              
              {/* Backup Manager */}
              {showBackup && (
                <div className="mt-6">
                  <BackupManager onRestore={restoreMemory} />
                </div>
              )}
            </div>

            <aside className="md:col-span-1">
              <ProfileCard user={user} age={age} canAdd={canAdd} />
              <LockerStatus user={user} age={age} />
              <TipsCard />
            </aside>
          </div>
        </main>

        <footer className="py-10 text-center text-sm text-amber-600">
          Built with ❤️ for teens. Your memories are yours.
        </footer>
      </div>
    );
  }

  // Fallback - should not reach here
  console.log('App: Fallback - no user, no auth, no entrance - showing onboarding');
  return <Onboarding onSubmit={handleSignUp} />;
}
