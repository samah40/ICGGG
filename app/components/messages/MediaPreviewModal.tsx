import React, { useEffect } from 'react';
import { X, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import type { MediaMessage } from '../../types/messages';

interface MediaPreviewModalProps {
  message: MediaMessage;
  onClose: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  hasNext?: boolean;
  hasPrevious?: boolean;
}

const MediaPreviewModal: React.FC<MediaPreviewModalProps> = ({
  message,
  onClose,
  onNext,
  onPrevious,
  hasNext = false,
  hasPrevious = false,
}) => {
  const isVideo = message.type === 'video';

  // Close on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
      if (e.key === 'ArrowRight' && hasNext && onNext) {
        onNext();
      }
      if (e.key === 'ArrowLeft' && hasPrevious && onPrevious) {
        onPrevious();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onNext, onPrevious, hasNext, hasPrevious]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = message.mediaUrl;
    link.download = message.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="fixed inset-0 bg-black/95 z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-black/50 backdrop-blur-sm">
        <div className="flex-1">
          <h3 className="text-white font-semibold text-lg truncate">
            {message.fileName}
          </h3>
          <p className="text-white/60 text-sm">
            {formatFileSize(message.fileSize)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
            aria-label="Download"
          >
            <Download className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Media content */}
      <div className="flex-1 flex items-center justify-center p-6 relative">
        {/* Previous button */}
        {hasPrevious && onPrevious && (
          <button
            type="button"
            onClick={onPrevious}
            className="absolute left-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors z-10"
            aria-label="Previous media"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Media display */}
        <div className="max-w-7xl max-h-full w-full h-full flex items-center justify-center">
          {isVideo ? (
            <video
              src={message.mediaUrl}
              controls
              autoPlay
              className="max-w-full max-h-full rounded-lg shadow-2xl"
            >
              Your browser does not support the video tag.
            </video>
          ) : (
            <img
              src={message.mediaUrl}
              alt={message.fileName}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            />
          )}
        </div>

        {/* Next button */}
        {hasNext && onNext && (
          <button
            type="button"
            onClick={onNext}
            className="absolute right-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors z-10"
            aria-label="Next media"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Footer hint */}
      <div className="px-6 py-4 text-center bg-black/50 backdrop-blur-sm">
        <p className="text-white/60 text-sm">
          Press <kbd className="px-2 py-1 bg-white/10 rounded">ESC</kbd> to close
          {(hasNext || hasPrevious) && (
            <> • Use <kbd className="px-2 py-1 bg-white/10 rounded">←</kbd> <kbd className="px-2 py-1 bg-white/10 rounded">→</kbd> to navigate</>
          )}
        </p>
      </div>
    </div>
  );
};

export default MediaPreviewModal;

