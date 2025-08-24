import React from 'react';
import { Icon } from './Icon';

export default function MediaPreview({ m }) {
  if (m.type === 'photo') {
    return <img src={m.dataUrl} alt={m.title} className="mt-3 rounded-xl max-h-80 object-contain w-full"/>;
  }
  if (m.type === 'video') {
    return (
      <video controls className="mt-3 rounded-xl w-full max-h-80">
        <source src={m.dataUrl} type={m.mime || 'video/mp4'} />
      </video>
    );
  }
  if (m.type === 'audio') {
    return (
      <audio controls className="mt-3 w-full">
        <source src={m.dataUrl} type={m.mime || 'audio/mpeg'} />
      </audio>
    );
  }
  return (
    <a href={m.dataUrl} download className="mt-3 inline-flex items-center gap-2 text-sm text-slate-700 underline">
      <Icon.Download/>Download file
    </a>
  );
}
