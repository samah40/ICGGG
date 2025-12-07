import React from "react";
import { Play, Image as ImageIcon } from "lucide-react";
import type { MediaMessage as MediaMessageType } from "../../services/messages";

interface MediaMessageProps {
  message: MediaMessageType;
  onPreview: () => void;
}

const MediaMessage: React.FC<MediaMessageProps> = ({ message, onPreview }) => {
  const isVideo = message.type === "video";
  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div
      className="rounded-3xl overflow-hidden cursor-pointer hover:opacity-90 transition-opacity shadow-[0_12px_30px_-20px_rgba(17,17,26,0.4)] group"
      onClick={onPreview}
    >
      <div className="relative w-full max-w-sm">
        {isVideo ? (
          <>
            <video
              src={message.mediaUrl}
              className="w-full h-64 object-cover bg-[#F3F5F9]"
              preload="metadata"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
              <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                <Play className="w-8 h-8 text-[#FF6FD8] fill-current" />
              </div>
            </div>
          </>
        ) : (
          <div className="relative">
            <img
              src={message.mediaUrl}
              alt={message.fileName}
              className="w-full h-64 object-cover bg-[#F3F5F9]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
              <div className="bg-white/90 rounded-full px-4 py-2 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-[#FF6FD8]" />
                <span className="text-sm font-medium text-[#1C1C1E]">View</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* File info */}
      <div className="bg-[#F3F5F9] px-4 py-3">
        <p className="text-sm font-medium text-[#1C1C1E] truncate">
          {message.fileName}
        </p>
        <p className="text-xs text-[#8F8F8F]">
          {formatFileSize(message.fileSize)}
        </p>
      </div>
    </div>
  );
};

export default MediaMessage;
