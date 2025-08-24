export function cn(...classes) { 
  return classes.filter(Boolean).join(" ") 
}

export function daysUntil(dateStr) {
  const target = new Date(dateStr);
  const now = new Date();
  const diff = target.getTime() - now.getTime();
  return Math.ceil(diff / (1000*60*60*24));
}

export function calcAge(dobStr) {
  if (!dobStr) return null;
  const d = new Date(dobStr);
  const now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--;
  return age;
}

export function nextBirthday(dobStr) {
  const dob = new Date(dobStr);
  const now = new Date();
  let year = now.getFullYear();
  let nb = new Date(year, dob.getMonth(), dob.getDate());
  if (nb < now) nb = new Date(year+1, dob.getMonth(), dob.getDate());
  return nb.toISOString().slice(0,10);
}

export function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  })
}

export function fmtDate(d) {
  const dt = new Date(d);
  return dt.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

export function fmtDateFull(d) {
  const dt = new Date(d);
  return dt.toLocaleDateString(undefined, { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
}

export function getDayOfYear(dateStr) {
  const date = new Date(dateStr);
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

export function getMonthKey(dateStr) {
  const date = new Date(dateStr);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

// Simple keyword mood scan
export function detectMood(text="") {
  const t = text.toLowerCase();
  const pos = ["happy","joy","win","love","proud","excited","fun","great","awesome"]; 
  const neg = ["sad","cry","fail","anxious","angry","mad","lonely","scared","bad"];
  let score = 0;
  pos.forEach(w=>{ if(t.includes(w)) score++ });
  neg.forEach(w=>{ if(t.includes(w)) score-- });
  return score > 0 ? "positive" : score < 0 ? "negative" : "neutral";
}

// Story detection for AI conversations
export function detectStoryPotential(text, conversationLength) {
  const t = text.toLowerCase();
  const storyKeywords = [
    "breakup", "love", "crush", "relationship", "first kiss", "date",
    "school", "exam", "test", "grade", "achievement", "win", "competition",
    "trip", "vacation", "adventure", "family", "friend", "best friend",
    "moving", "new school", "graduation", "birthday", "party", "celebration"
  ];
  
  let storyScore = 0;
  storyKeywords.forEach(keyword => {
    if (t.includes(keyword)) storyScore += 2;
  });
  
  // Longer conversations are more likely to be stories
  if (conversationLength > 3) storyScore += 1;
  if (conversationLength > 5) storyScore += 2;
  
  return storyScore >= 3; // Threshold for story conversion
}

// Local storage utilities
export const ls = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value))
  }
}

// Backup system for deleted memories
export const backup = {
  add(memory) {
    const backups = ls.get('teenlocker_backups', []);
    backups.push({ ...memory, deletedAt: new Date().toISOString() });
    ls.set('teenlocker_backups', backups);
  },
  
  getAll() {
    return ls.get('teenlocker_backups', []);
  },
  
  restore(id) {
    const backups = ls.get('teenlocker_backups', []);
    const memory = backups.find(b => b.id === id);
    if (memory) {
      const { deletedAt, ...restoredMemory } = memory;
      backups.splice(backups.indexOf(memory), 1);
      ls.set('teenlocker_backups', backups);
      return restoredMemory;
    }
    return null;
  },
  
  export() {
    const backups = ls.get('teenlocker_backups', []);
    const blob = new Blob([JSON.stringify(backups, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; 
    a.download = 'teenlocker-deleted-memories.json'; 
    a.click();
    URL.revokeObjectURL(url);
  }
}
