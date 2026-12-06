import React, { useRef, useState } from 'react';
import { ImagePlus } from 'lucide-react';
import { ChapterId } from '../types/journal';

interface UploadDropzoneProps {
  section: ChapterId;
  promptHint: string;
  variant?: 'coastal' | 'cinema';
  compact?: boolean;
  onUploadFiles: (section: ChapterId, files: FileList) => void;
}

const ChapterArtwork: React.FC<{ variant: UploadDropzoneProps['variant'] }> = ({ variant }) => {
  if (variant === 'cinema') {
    return (
      <svg
        viewBox="0 0 120 72"
        className="w-24 h-14 mx-auto mb-4 text-[#D4AF37]/75"
        fill="none"
        aria-hidden="true"
      >
        <rect x="8" y="10" width="104" height="52" rx="3" stroke="currentColor" strokeWidth="1.2" />
        <rect x="16" y="18" width="88" height="36" rx="1" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.6" />
        <circle cx="60" cy="36" r="10" stroke="#BE123C" strokeWidth="1.3" />
        <polygon points="57,31 66,36 57,41" fill="#D4AF37" fillOpacity="0.85" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 72"
      className="w-24 h-14 mx-auto mb-4 text-[#1B5E7A]/75"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="84" cy="22" r="8" stroke="#D98A5F" strokeWidth="1.3" />
      <path d="M10 40 Q34 32 58 40 T110 40" stroke="currentColor" strokeWidth="1.3" />
      <path d="M14 50 Q40 43 66 50 T106 50" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
    </svg>
  );
};

export const UploadDropzone: React.FC<UploadDropzoneProps> = ({
  section,
  promptHint,
  variant = 'coastal',
  compact = false,
  onUploadFiles,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const isCinema = variant === 'cinema';

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUploadFiles(section, e.dataTransfer.files);
    }
  };

  if (compact) {
    return (
      <div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              onUploadFiles(section, e.target.files);
              e.target.value = '';
            }
          }}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 ${
            isCinema
              ? 'border border-[#D4AF37]/45 text-[#F2C94C] hover:bg-[#D4AF37]/15 focus-visible:ring-[#D4AF37]'
              : 'border border-[#0F3D56]/25 text-[#0F3D56] hover:bg-[#0F3D56] hover:text-[#FAF7F2] focus-visible:ring-[#0F3D56]'
          }`}
        >
          <ImagePlus className="w-3.5 h-3.5" />
          <span>Add Photographs</span>
        </button>
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`rounded-xl border border-dashed transition-colors duration-200 px-8 py-14 text-center ${
        isCinema
          ? isDragging
            ? 'border-[#D4AF37] bg-[#141E33]'
            : 'border-[#D4AF37]/30 bg-[#0F1729]/70 text-[#FAF7F2]'
          : isDragging
            ? 'border-[#1B5E7A] bg-[#D9E6EC]/35'
            : 'border-[#172632]/20 bg-[#F4EFE6]/60 text-[#172632]'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            onUploadFiles(section, e.target.files);
            e.target.value = '';
          }
        }}
      />

      <ChapterArtwork variant={variant} />

      <p
        className={`font-editorial text-2xl md:text-3xl font-medium text-balance max-w-xl mx-auto ${
          isCinema ? 'text-[#FAF7F2]' : 'text-[#0F3D56]'
        }`}
      >
        Your photographs belong here
      </p>

      <p
        className={`mt-2.5 text-sm max-w-md mx-auto leading-relaxed ${
          isCinema ? 'text-[#FAF7F2]/75' : 'text-[#526370]'
        }`}
      >
        {promptHint}
      </p>

      <div className="mt-7 flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={`inline-flex items-center gap-2.5 px-5 py-2.5 text-sm font-medium rounded-md transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
            isCinema
              ? 'bg-[#D4AF37] text-[#07090E] hover:bg-[#F2C94C] focus-visible:ring-[#F2C94C]'
              : 'bg-[#0F3D56] text-[#FAF7F2] hover:bg-[#1B5E7A] focus-visible:ring-[#1B5E7A]'
          }`}
        >
          <ImagePlus className="w-4 h-4" />
          <span>Select Photographs from Device</span>
        </button>
        <span
          className={`text-xs ${
            isCinema ? 'text-[#FAF7F2]/50' : 'text-[#526370]/80'
          }`}
        >
          Or drag and drop multiple photos directly into this frame
        </span>
      </div>
    </div>
  );
};
