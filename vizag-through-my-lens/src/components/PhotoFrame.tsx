import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Pencil, Sparkles, Trash2 } from 'lucide-react';
import { ChapterId, JournalPhoto } from '../types/journal';

interface PhotoFrameProps {
  photo: JournalPhoto;
  index: number;
  total: number;
  variant?: 'coastal' | 'cinema';
  isCuratorMode: boolean;
  onOpenLightbox: (photo: JournalPhoto) => void;
  onUpdateMeta: (
    id: string,
    updates: { caption?: string; locationNote?: string; memoryNote?: string }
  ) => void;
  onDelete: (id: string) => void;
  onMove?: (id: string, direction: 'prev' | 'next') => void;
  onSetAsHero?: (photo: JournalPhoto) => void;
  className?: string;
}

export const PhotoFrame: React.FC<PhotoFrameProps> = ({
  photo,
  index,
  total,
  variant = 'coastal',
  isCuratorMode,
  onOpenLightbox,
  onUpdateMeta,
  onDelete,
  onMove,
  onSetAsHero,
  className = '',
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [captionDraft, setCaptionDraft] = useState(photo.caption ?? '');
  const [locationDraft, setLocationDraft] = useState(photo.locationNote ?? '');
  const [memoryDraft, setMemoryDraft] = useState(photo.memoryNote ?? '');

  const isCinema = variant === 'cinema';
  const frameNumber = String(index + 1).padStart(2, '0');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateMeta(photo.id, {
      caption: captionDraft.trim(),
      locationNote: locationDraft.trim(),
      memoryNote: memoryDraft.trim(),
    });
    setIsEditing(false);
  };

  return (
    <figure className={`group relative flex flex-col ${className}`}>
      {/* Preserves natural photo aspect ratio—never awkwardly cropped */}
      <div
        className={`relative overflow-hidden transition-transform duration-300 ${
          isCinema
            ? 'bg-[#05070B] border border-[#D4AF37]/25 rounded-sm'
            : 'bg-[#F4EFE6] rounded-lg border border-[#172632]/8'
        }`}
      >
        <button
          type="button"
          onClick={() => onOpenLightbox(photo)}
          aria-label={`Open photograph ${frameNumber}${photo.caption ? `: ${photo.caption}` : ''} in full view`}
          className="block w-full text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D98A5F]"
        >
          <div
            className="w-full overflow-hidden"
            style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
          >
            <img
              src={photo.dataUrl}
              alt={photo.caption || `Visakhapatnam photograph ${frameNumber}`}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
            />
          </div>
        </button>

        {/* Curator Quick Actions Overlay (only visible in Curator Mode) */}
        {isCuratorMode && (
          <div className="mt-2.5 pt-2.5 border-t border-current/10 flex flex-wrap items-center justify-between gap-2 px-1 pb-1">
            <div className="flex items-center gap-1.5">
              {onMove && index > 0 && (
                <button
                  type="button"
                  onClick={() => onMove(photo.id, 'prev')}
                  title="Move earlier"
                  aria-label="Move photograph earlier"
                  className={`p-1.5 rounded text-xs cursor-pointer transition-colors ${
                    isCinema
                      ? 'text-[#FAF7F2]/80 hover:bg-[#FAF7F2]/10'
                      : 'text-[#172632]/80 hover:bg-[#172632]/10'
                  }`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              )}
              {onMove && index < total - 1 && (
                <button
                  type="button"
                  onClick={() => onMove(photo.id, 'next')}
                  title="Move later"
                  aria-label="Move photograph later"
                  className={`p-1.5 rounded text-xs cursor-pointer transition-colors ${
                    isCinema
                      ? 'text-[#FAF7F2]/80 hover:bg-[#FAF7F2]/10'
                      : 'text-[#172632]/80 hover:bg-[#172632]/10'
                  }`}
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsEditing((prev) => !prev)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium cursor-pointer transition-colors ${
                  isCinema
                    ? 'text-[#F2C94C] hover:bg-[#D4AF37]/15'
                    : 'text-[#0F3D56] hover:bg-[#0F3D56]/10'
                }`}
              >
                <Pencil className="w-3 h-3" />
                <span>{isEditing ? 'Close' : 'Caption'}</span>
              </button>
              {photo.section === ChapterId.BeachDiaries && onSetAsHero && (
                <button
                  type="button"
                  onClick={() => onSetAsHero(photo)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium text-[#D98A5F] hover:bg-[#D98A5F]/10 cursor-pointer transition-colors"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Use as Cover</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => onDelete(photo.id)}
              aria-label="Remove photograph"
              className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs text-[#B91C1C] hover:bg-[#B91C1C]/10 cursor-pointer transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Remove</span>
            </button>
          </div>
        )}
      </div>

      {/* Inline Caption & Location Editor */}
      {isEditing && isCuratorMode && (
        <form
          onSubmit={handleSave}
          className={`mt-3 p-4 rounded-lg border text-sm space-y-3 ${
            isCinema
              ? 'bg-[#0F1729] border-[#D4AF37]/30 text-[#FAF7F2]'
              : 'bg-[#FAF7F2] border-[#172632]/15 text-[#172632]'
          }`}
        >
          <div>
            <label className="block text-xs font-medium opacity-75 mb-1">
              Optional Caption
            </label>
            <input
              type="text"
              value={captionDraft}
              onChange={(e) => setCaptionDraft(e.target.value)}
              placeholder="Write a caption or feeling for this photograph..."
              className={`w-full px-3 py-1.5 rounded border text-sm focus:outline-none focus:ring-2 ${
                isCinema
                  ? 'bg-[#07090E] border-[#FAF7F2]/20 text-[#FAF7F2] focus:ring-[#D4AF37]'
                  : 'bg-white border-[#172632]/20 text-[#172632] focus:ring-[#1B5E7A]'
              }`}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium opacity-75 mb-1">
                Location in Vizag (optional)
              </label>
              <input
                type="text"
                value={locationDraft}
                onChange={(e) => setLocationDraft(e.target.value)}
                placeholder="Where in Visakhapatnam..."
                className={`w-full px-3 py-1.5 rounded border text-sm focus:outline-none focus:ring-2 ${
                  isCinema
                    ? 'bg-[#07090E] border-[#FAF7F2]/20 text-[#FAF7F2] focus:ring-[#D4AF37]'
                    : 'bg-white border-[#172632]/20 text-[#172632] focus:ring-[#1B5E7A]'
                }`}
              />
            </div>
            <div>
              <label className="block text-xs font-medium opacity-75 mb-1">
                Short Story / Note (optional)
              </label>
              <input
                type="text"
                value={memoryDraft}
                onChange={(e) => setMemoryDraft(e.target.value)}
                placeholder="A brief memory behind the frame..."
                className={`w-full px-3 py-1.5 rounded border text-sm focus:outline-none focus:ring-2 ${
                  isCinema
                    ? 'bg-[#07090E] border-[#FAF7F2]/20 text-[#FAF7F2] focus:ring-[#D4AF37]'
                    : 'bg-white border-[#172632]/20 text-[#172632] focus:ring-[#1B5E7A]'
                }`}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-3 py-1.5 text-xs font-medium opacity-75 hover:opacity-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded text-xs font-medium cursor-pointer ${
                isCinema
                  ? 'bg-[#D4AF37] text-[#07090E]'
                  : 'bg-[#0F3D56] text-[#FAF7F2]'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              <span>Save Caption</span>
            </button>
          </div>
        </form>
      )}

      {/* Clean Unboxed Metadata & Optional Caption Below Photograph */}
      {(photo.caption || photo.locationNote || !isEditing) && (
        <figcaption className="mt-3 flex items-baseline justify-between gap-4 px-0.5">
          <div className="min-w-0">
            {photo.caption ? (
              <p
                className={`font-editorial text-lg leading-snug ${
                  isCinema ? 'text-[#FAF7F2]/95' : 'text-[#172632]'
                }`}
              >
                {photo.caption}
              </p>
            ) : isCuratorMode ? (
              <p
                className={`text-xs italic ${
                  isCinema ? 'text-[#FAF7F2]/45' : 'text-[#526370]/70'
                }`}
              >
                No caption added
              </p>
            ) : null}

            {photo.locationNote && (
              <p
                className={`text-xs mt-0.5 ${
                  isCinema ? 'text-[#D4AF37]/85' : 'text-[#526370]'
                }`}
              >
                {photo.locationNote}
                {photo.memoryNote ? ` · ${photo.memoryNote}` : ''}
              </p>
            )}
            {!photo.locationNote && photo.memoryNote && (
              <p
                className={`text-xs mt-0.5 ${
                  isCinema ? 'text-[#FAF7F2]/65' : 'text-[#526370]'
                }`}
              >
                {photo.memoryNote}
              </p>
            )}
          </div>

          <span
            className={`font-mono text-[11px] tabular-nums shrink-0 ${
              isCinema ? 'text-[#D4AF37]/75' : 'text-[#526370]/75'
            }`}
          >
            {frameNumber}
          </span>
        </figcaption>
      )}
    </figure>
  );
};
