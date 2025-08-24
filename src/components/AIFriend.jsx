import React, { useState, useRef } from 'react';
import { Icon } from './Icon';
import { fmtDate, detectStoryPotential } from '../utils/helpers';
import { BookTheme, HandwrittenHeading, DecorativeDivider } from './BookTheme';

export default function AIFriend({ memories, user, onAddStory }) {
  const [messages, setMessages] = useState(()=> [
    { 
      role: 'ai', 
      text: `Hey ${user.name}! I'm your TeenLocker friend. Tell me anything — I'll remember. Ask me things like "what was my happiest month?" or "summarize 2027". I can also turn our meaningful conversations into stories for your timeline!` 
    }
  ]);
  const [conversationHistory, setConversationHistory] = useState([]);
  const [storySuggestion, setStorySuggestion] = useState(null);
  const inputRef = useRef(null);

  function send(text) {
    const msg = { role: 'you', text, timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, msg]);
    setConversationHistory(prev => [...prev, msg]);
    setTimeout(()=> respond(text), 200);
  }

  function respond(text) {
    const t = text.toLowerCase();
    const data = analyze(memories);
    let out = "";
    
    if (t.includes('happiest')) {
      out = `Your happiest vibes show up in ${data.happiestMonth?.label || 'months with many positive notes'}.`;
    } else if (t.includes('saddest') || t.includes('lowest')) {
      out = `Lowest mood appears around ${data.saddestMonth?.label || 'a few tough patches — but you bounced back.'}`;
    } else if (t.includes('summary') || t.includes('summarize')) {
      out = yearSummary(memories);
    } else if (t.includes('stats') || t.includes('numbers')) {
      out = statLine(data);
    } else if (t.includes('first') && t.includes('memory')) {
      out = firstMemory(memories);
    } else {
      out = empathetic(text);
    }
    
    const aiMsg = { role: 'ai', text: out, timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, aiMsg]);
    setConversationHistory(prev => [...prev, aiMsg]);
    
    // Check if this conversation could become a story
    checkForStoryPotential();
  }

  function checkForStoryPotential() {
    if (conversationHistory.length < 2) return;
    
    const recentMessages = conversationHistory.slice(-4); // Last 4 messages
    const combinedText = recentMessages.map(m => m.text).join(' ');
    const isStory = detectStoryPotential(combinedText, recentMessages.length);
    
    if (isStory && !storySuggestion) {
      const storyTitle = generateStoryTitle(recentMessages);
      setStorySuggestion({
        title: storyTitle,
        content: combinedText,
        messages: recentMessages
      });
    }
  }

  function generateStoryTitle(messages) {
    const userMessages = messages.filter(m => m.role === 'you');
    const lastUserMessage = userMessages[userMessages.length - 1]?.text || '';
    
    // Extract key themes for title
    const themes = [];
    if (lastUserMessage.includes('love') || lastUserMessage.includes('crush')) themes.push('Love');
    if (lastUserMessage.includes('school') || lastUserMessage.includes('exam')) themes.push('School');
    if (lastUserMessage.includes('friend') || lastUserMessage.includes('best friend')) themes.push('Friendship');
    if (lastUserMessage.includes('family')) themes.push('Family');
    if (lastUserMessage.includes('trip') || lastUserMessage.includes('vacation')) themes.push('Adventure');
    
    const theme = themes[0] || 'Memory';
    const date = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    
    return `${theme} Story - ${date}`;
  }

  function saveAsStory() {
    if (!storySuggestion) return;
    
    const story = {
      id: crypto.randomUUID(),
      date: new Date().toISOString().slice(0, 10),
      title: storySuggestion.title,
      text: storySuggestion.content,
      type: 'text',
      tags: ['ai-story', 'conversation'],
      favorite: false,
      mood: detectMood(storySuggestion.content),
      source: 'ai-conversation',
      conversationMessages: storySuggestion.messages
    };
    
    onAddStory(story);
    setStorySuggestion(null);
    setConversationHistory([]);
    
    // Add confirmation message
    const confirmMsg = { 
      role: 'ai', 
      text: `✨ I've saved our conversation as "${storySuggestion.title}" in your timeline! It's now part of your teen story.` 
    };
    setMessages(prev => [...prev, confirmMsg]);
  }

  function dismissStory() {
    setStorySuggestion(null);
  }

  return (
    <div className={`${BookTheme.page} rounded-2xl p-4 shadow-sm`}>
      <div className="flex items-center gap-2 mb-3">
        <Icon.Chat/>
        <HandwrittenHeading className="text-xl">AI Friend</HandwrittenHeading>
      </div>
      
      {/* Story Suggestion */}
      {storySuggestion && (
        <div className="mb-4 p-4 bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-amber-600">📖</span>
            <span className="font-semibold text-amber-800">Story Detected!</span>
          </div>
          <p className="text-sm text-amber-700 mb-3">
            This conversation feels like a meaningful story. Want me to save it to your timeline?
          </p>
          <div className="text-xs text-amber-600 mb-3">
            <strong>Title:</strong> {storySuggestion.title}
          </div>
          <div className="flex gap-2">
            <button 
              onClick={saveAsStory}
              className="px-3 py-1.5 bg-amber-600 text-white text-sm rounded-lg hover:bg-amber-700 transition-colors"
            >
              Save as Story
            </button>
            <button 
              onClick={dismissStory}
              className="px-3 py-1.5 bg-gray-200 text-gray-700 text-sm rounded-lg hover:bg-gray-300 transition-colors"
            >
              Maybe Later
            </button>
          </div>
        </div>
      )}
      
      {/* Chat Interface */}
      <div className="h-80 overflow-auto border rounded-xl p-3 space-y-3 bg-amber-50 border-amber-200">
        {messages.map((m,i)=> (
          <div 
            key={i} 
            className={cn("max-w-[80%] px-3 py-2 rounded-xl text-sm", 
              m.role==='ai'? 'bg-white self-start shadow border border-amber-200':'bg-slate-900 text-white ml-auto'
            )}
          >
            {m.text}
          </div>
        ))}
      </div>
      
      {/* Input */}
      <div className="mt-3 flex gap-2">
        <input 
          ref={inputRef} 
          onKeyDown={(e)=>{ 
            if(e.key==='Enter'){ 
              send(e.currentTarget.value); 
              e.currentTarget.value=''; 
            } 
          }} 
          placeholder="Type a message…" 
          className="flex-1 border border-amber-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-300" 
        />
        <button 
          onClick={()=>{ 
            const v=inputRef.current.value; 
            if(v.trim()) { 
              send(v); 
              inputRef.current.value=''; 
            }
          }} 
          className="px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors"
        >
          Send
        </button>
      </div>
      
      <div className="text-xs text-slate-500 mt-2">
        I can turn meaningful conversations into stories for your timeline! Just chat naturally.
      </div>
      
      <DecorativeDivider className="my-3" />
    </div>
  )
}

function cn(...classes) { return classes.filter(Boolean).join(" ") }

function analyze(memories) {
  // Aggregate by month -> mood score
  const byMonth = {};
  for (const m of memories) {
    const d = new Date(m.date);
    const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
    const moodScore = m.mood==='positive'? 1 : m.mood==='negative'? -1 : 0;
    byMonth[key] = (byMonth[key]||0) + moodScore;
  }
  const items = Object.entries(byMonth).map(([k,v])=> ({ 
    key:k, 
    score:v, 
    label: new Date(k+'-01').toLocaleDateString(undefined, { year:'numeric', month:'long' }) 
  }));
  items.sort((a,b)=> b.score - a.score);
  return {
    happiestMonth: items[0],
    saddestMonth: items[items.length-1],
    count: memories.length,
    pos: memories.filter(m=>m.mood==='positive').length,
    neg: memories.filter(m=>m.mood==='negative').length,
    neu: memories.filter(m=>m.mood==='neutral').length,
  }
}

function statLine(d){
  return `You saved ${d.count} memories: ${d.pos} positive, ${d.neg} negative, ${d.neu} neutral. Keep going — your future self will thank you.`
}

function firstMemory(memories){
  if (!memories.length) return 'No memories yet — your first one will be special.';
  const earliest = [...memories].sort((a,b)=> new Date(a.date)-new Date(b.date))[0];
  return `Your first saved memory is ${earliest.title||'untitled'} from ${fmtDate(earliest.date)}. Want me to include it in your Book?`;
}

function yearSummary(memories){
  if (!memories.length) return 'No entries yet to summarize.';
  const byYear = {};
  for (const m of memories){
    const y = new Date(m.date).getFullYear();
    byYear[y] = byYear[y] || { total:0, pos:0, neg:0 };
    byYear[y].total++;
    if (m.mood==='positive') byYear[y].pos++;
    if (m.mood==='negative') byYear[y].neg++;
  }
  const parts = Object.entries(byYear).sort(([a],[b])=> b-a).map(([y,st])=> 
    `${y}: ${st.total} entries (${st.pos} upbeat, ${st.neg} tough)`
  );
  return `Here's your quick summary — ${parts.join(' · ')}.`;
}

function empathetic(text){
  const mood = detectMood(text);
  if (mood==='positive') return "I love this energy. Tell me more — what made it so special? I'll mark it as a highlight if you save it.";
  if (mood==='negative') return "That sounds heavy. I'm here for you. Want to write a private entry so your future self can see how strong you were?";
  return "I'm listening. If you want, save a memory with a title — I'll organize it for your book later.";
}

function detectMood(text="") {
  const t = text.toLowerCase();
  const pos = ["happy","joy","win","love","proud","excited","fun","great","awesome"]; 
  const neg = ["sad","cry","fail","anxious","angry","mad","lonely","scared","bad"];
  let score = 0;
  pos.forEach(w=>{ if(t.includes(w)) score++ });
  neg.forEach(w=>{ if(t.includes(w)) score-- });
  return score > 0 ? "positive" : score < 0 ? "negative" : "neutral";
}
