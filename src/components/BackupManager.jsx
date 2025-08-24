import React, { useState } from 'react';
import { Icon } from './Icon';
import { backup } from '../utils/helpers';
import { BookTheme, HandwrittenHeading, DecorativeDivider } from './BookTheme';

export default function BackupManager({ onRestore }) {
  const [deletedMemories, setDeletedMemories] = useState(() => backup.getAll());
  const [showConfirm, setShowConfirm] = useState(null);

  function handleRestore(id) {
    const restoredMemory = backup.restore(id);
    if (restoredMemory) {
      onRestore(restoredMemory);
      setDeletedMemories(backup.getAll());
      setShowConfirm(null);
    }
  }

  function handleExport() {
    backup.export();
  }

  function handleClearAll() {
    if (confirm('Are you sure you want to permanently delete all backed up memories? This cannot be undone.')) {
      // Clear all backups
      localStorage.removeItem('teenlocker_backups');
      setDeletedMemories([]);
    }
  }

  return (
    <div className={`${BookTheme.page} rounded-2xl p-4 shadow-sm`}>
      <div className="flex items-center gap-2 mb-3">
        <Icon.Download/>
        <HandwrittenHeading className="text-xl">Deleted Memories</HandwrittenHeading>
      </div>
      
      <p className="text-sm text-amber-700 mb-4">
        When you delete memories, they're safely backed up here. You can restore them anytime or export them for safekeeping.
      </p>
      
      {deletedMemories.length === 0 ? (
        <div className="text-center py-8 text-amber-600">
          <Icon.Trash className="w-12 h-12 mx-auto mb-2 opacity-50"/>
          <p>No deleted memories to restore</p>
        </div>
      ) : (
        <div className="space-y-3">
          {deletedMemories.map((memory) => (
            <div key={memory.id} className="p-3 bg-amber-50 rounded-lg border border-amber-200">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="text-xs text-amber-600 mb-1">
                    Deleted on {new Date(memory.deletedAt).toLocaleDateString()}
                  </div>
                  <div className="font-medium text-amber-800">
                    {memory.title || '(untitled)'}
                  </div>
                  {memory.text && (
                    <div className="text-sm text-amber-700 mt-1 line-clamp-2">
                      {memory.text}
                    </div>
                  )}
                  <div className="text-xs text-amber-600 mt-1">
                    {memory.type} • {new Date(memory.date).toLocaleDateString()}
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowConfirm(memory.id)}
                    className="px-3 py-1.5 bg-amber-600 text-white text-sm rounded-lg hover:bg-amber-700 transition-colors"
                  >
                    Restore
                  </button>
                </div>
              </div>
              
              {/* Confirmation Dialog */}
              {showConfirm === memory.id && (
                <div className="mt-3 p-3 bg-white rounded-lg border border-amber-300">
                  <p className="text-sm text-amber-800 mb-2">
                    Restore "{memory.title || '(untitled)'}" to your timeline?
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleRestore(memory.id)}
                      className="px-2 py-1 bg-amber-600 text-white text-xs rounded hover:bg-amber-700 transition-colors"
                    >
                      Yes, Restore
                    </button>
                    <button
                      onClick={() => setShowConfirm(null)}
                      className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded hover:bg-gray-300 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      
      {/* Action Buttons */}
      <div className="flex items-center gap-3 mt-4 pt-4 border-t border-amber-200">
        <button
          onClick={handleExport}
          disabled={deletedMemories.length === 0}
          className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
        >
          <Icon.Download/>Export Backup
        </button>
        
        {deletedMemories.length > 0 && (
          <button
            onClick={handleClearAll}
            className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>
      
      <DecorativeDivider className="my-4" />
    </div>
  );
}
