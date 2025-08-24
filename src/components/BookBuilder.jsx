import React, { useMemo } from 'react';
import { Icon } from './Icon';
import { fmtDate, cn, fmtDateFull } from '../utils/helpers';
import { BookTheme, HandwrittenHeading, DecorativeDivider, PolaroidFrame } from './BookTheme';
import MediaPreview from './MediaPreview';

export default function BookBuilder({ memories, selection, setSelection }) {
  const favs = useMemo(()=> memories.filter(m=>m.favorite), [memories]);
  const list = favs.length>0? favs : memories;

  function toggle(id) {
    const s = new Set(selection);
    s.has(id) ? s.delete(id) : s.add(id);
    setSelection(s);
  }

  function printBook() {
    // Add print-specific styles before printing
    const style = document.createElement('style');
    style.id = 'print-styles';
    style.innerHTML = `
      @media print {
        body { 
          background: white !important; 
          margin: 0 !important;
          padding: 20px !important;
        }
        .print\\:block { display: block !important; }
        .book-page { 
          break-inside: avoid !important;
          page-break-inside: avoid !important;
          margin-bottom: 30px !important;
          padding: 20px !important;
          border: 1px solid #e5e7eb !important;
          background: white !important;
        }
        .memory-entry {
          break-inside: avoid !important;
          page-break-inside: avoid !important;
          margin-bottom: 40px !important;
          padding: 20px !important;
          border: 1px solid #fbbf24 !important;
          background: #fef3c7 !important;
          border-radius: 12px !important;
        }
        .memory-title {
          font-size: 24px !important;
          font-weight: bold !important;
          color: #92400e !important;
          margin-bottom: 10px !important;
          font-family: Georgia, serif !important;
        }
        .memory-date {
          font-size: 14px !important;
          color: #a16207 !important;
          margin-bottom: 15px !important;
          font-style: italic !important;
        }
        .memory-text {
          font-size: 16px !important;
          line-height: 1.6 !important;
          color: #451a03 !important;
          margin-bottom: 20px !important;
          font-family: Georgia, serif !important;
        }
        .memory-media {
          margin: 20px 0 !important;
          text-align: center !important;
        }
        .memory-tags {
          margin-top: 15px !important;
        }
        .tag {
          display: inline-block !important;
          background: #fbbf24 !important;
          color: #92400e !important;
          padding: 4px 12px !important;
          margin: 2px !important;
          border-radius: 20px !important;
          font-size: 12px !important;
          font-weight: bold !important;
        }
        .book-cover {
          text-align: center !important;
          padding: 40px !important;
          margin-bottom: 40px !important;
          background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%) !important;
          border: 3px solid #f59e0b !important;
          border-radius: 20px !important;
        }
        .book-title {
          font-size: 36px !important;
          font-weight: bold !important;
          color: #92400e !important;
          margin-bottom: 10px !important;
          font-family: Georgia, serif !important;
        }
        .book-subtitle {
          font-size: 18px !important;
          color: #a16207 !important;
          font-style: italic !important;
        }
        .page-break {
          page-break-before: always !important;
        }
        .no-print { display: none !important; }
      }
    `;
    document.head.appendChild(style);
    
    // Trigger print
    window.print();
    
    // Remove print styles after printing
    setTimeout(() => {
      const printStyle = document.getElementById('print-styles');
      if (printStyle) printStyle.remove();
    }, 1000);
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className={`${BookTheme.page} rounded-2xl p-4 shadow-sm`}>
        <div className="font-semibold mb-2">Choose entries for your Teen Memory Book</div>
        <div className="text-xs text-amber-600 mb-4">
          We pre-select Favorites ★ if you have them. Click to include/exclude.
        </div>
        <div className="max-h-[28rem] overflow-auto space-y-3 pr-2">
          {list.map(m => (
            <label 
              key={m.id} 
              className={cn("flex items-start gap-3 p-3 rounded-xl border cursor-pointer", 
                selection.has(m.id)?'border-amber-600 bg-amber-50':'border-amber-200 hover:border-amber-300'
              )}
            >
              <input 
                type="checkbox" 
                checked={selection.has(m.id)} 
                onChange={()=>toggle(m.id)} 
                className="mt-1"
              />
              <div>
                <div className="text-xs text-amber-600">{fmtDate(m.date)} · {m.type}</div>
                <div className="font-medium">{m.title || '(untitled)'}</div>
                {m.text && <div className="text-sm text-amber-700 line-clamp-2">{m.text}</div>}
                {m.isFavoriteDay && <span className="text-xs text-amber-600">⭐ Favorite Day</span>}
                {m.isFavoriteMonth && <span className="text-xs text-amber-600">🌟 Favorite Month</span>}
              </div>
            </label>
          ))}
          {list.length===0 && <div className="text-sm text-amber-600">Add memories first.</div>}
        </div>
        <div className="mt-4 flex items-center gap-2">
          <button 
            onClick={printBook} 
            className="bg-amber-600 text-white px-4 py-2 rounded-xl hover:bg-amber-700 transition-colors inline-flex items-center gap-2"
          >
            <Icon.Book/>Print / Save as PDF
          </button>
          <span className="text-xs text-amber-600">
            Use your browser's Print → Save as PDF for best results.
          </span>
        </div>
      </div>

      {/* Print Preview */}
      <div className={`${BookTheme.page} rounded-2xl p-4 shadow-sm print:block`}>
        <div className="book-cover mb-6">
          <HandwrittenHeading className="book-title">Teen Memory Book</HandwrittenHeading>
          <div className="book-subtitle">A curated book of your teenage years</div>
        </div>
        
        <div className="space-y-6 print:space-y-4">
          {[...selection].map((id, index) => {
            const m = list.find(m=>m.id===id);
            if (!m) return null;
            
            return (
              <div key={m.id} className="memory-entry">
                {/* Memory Header */}
                <div className="memory-title">{m.title || '(untitled)'}</div>
                <div className="memory-date">
                  {fmtDateFull(m.date)} · {m.type}
                  {m.isFavoriteDay && <span className="ml-2">⭐ Favorite Day</span>}
                  {m.isFavoriteMonth && <span className="ml-2">🌟 Favorite Month</span>}
                </div>
                
                {/* Memory Content */}
                {m.text && (
                  <div className="memory-text">
                    {m.text}
                  </div>
                )}
                
                {/* Memory Media */}
                {m.dataUrl && (
                  <div className="memory-media">
                    {m.type === 'photo' ? (
                      <PolaroidFrame caption={m.title || 'Memory'}>
                        <img 
                          src={m.dataUrl} 
                          alt={m.title || 'Memory'} 
                          className="rounded-lg max-h-80 object-contain w-full"
                          style={{ maxWidth: '100%', height: 'auto' }}
                        />
                      </PolaroidFrame>
                    ) : m.type === 'video' ? (
                      <div className="video-placeholder">
                        <div className="bg-gray-200 rounded-lg p-8 text-center border-2 border-dashed border-gray-400">
                          <Icon.Play className="w-16 h-16 mx-auto text-gray-500 mb-2"/>
                          <div className="text-gray-600 font-medium">Video: {m.title || 'Memory'}</div>
                          <div className="text-sm text-gray-500 mt-1">
                            Note: Videos are represented as placeholders in the PDF
                          </div>
                        </div>
                      </div>
                    ) : m.type === 'audio' ? (
                      <div className="audio-placeholder">
                        <div className="bg-gray-200 rounded-lg p-6 text-center border-2 border-dashed border-gray-400">
                          <Icon.Play className="w-12 h-12 mx-auto text-gray-500 mb-2"/>
                          <div className="text-gray-600 font-medium">Audio: {m.title || 'Memory'}</div>
                          <div className="text-sm text-gray-500 mt-1">
                            Note: Audio files are represented as placeholders in the PDF
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="file-placeholder">
                        <div className="bg-gray-200 rounded-lg p-4 text-center border-2 border-dashed border-gray-400">
                          <Icon.Download className="w-8 h-8 mx-auto text-gray-500 mb-2"/>
                          <div className="text-gray-600 font-medium">File: {m.title || 'Memory'}</div>
                          <div className="text-sm text-gray-500 mt-1">
                            Note: Files are represented as placeholders in the PDF
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
                
                {/* Memory Tags */}
                {m.tags?.length>0 && (
                  <div className="memory-tags">
                    {m.tags.map((t,i)=>(
                      <span key={i} className="tag">#{t}</span>
                    ))}
                  </div>
                )}
                
                {/* Page Break for better PDF layout */}
                {index < selection.size - 1 && <div className="page-break"></div>}
              </div>
            );
          })}
          
          {selection.size===0 && (
            <div className="text-center py-8 text-amber-600">
              <Icon.Book className="w-12 h-12 mx-auto mb-2 opacity-50"/>
              <p className="text-lg font-medium">Select entries on the left</p>
              <p className="text-sm">to preview your memory book</p>
            </div>
          )}
        </div>
        
        {/* Print Instructions */}
        <div className="no-print mt-8 p-4 bg-amber-50 rounded-lg border border-amber-200">
          <div className="font-medium text-amber-800 mb-2">📖 Printing Tips:</div>
          <ul className="text-sm text-amber-700 space-y-1">
            <li>• Use "Print to PDF" for best results</li>
            <li>• Videos and audio will show as placeholders</li>
            <li>• Each memory gets its own section</li>
            <li>• Photos are displayed in polaroid-style frames</li>
            <li>• Choose "Landscape" orientation for wider layouts</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
