import React from 'react';
import { Image, Video, FileText, Music, X } from 'lucide-react';

interface FileTypeSelectorProps {
  onSelectType: (type: 'photo' | 'video' | 'audio' | 'document') => void;
  onClose: () => void;
}

const FileTypeSelector: React.FC<FileTypeSelectorProps> = ({ onSelectType, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4" onClick={onClose}>
      <div 
        className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-[#1C1C1E]">
            Select File Type
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#F3F5F9] text-[#6B7280] focus:outline-none transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {/* Photo Option */}
          <button
            type="button"
            onClick={() => onSelectType('photo')}
            className="w-full flex items-center gap-4 p-4 rounded-2xl border-2 border-[#E5E7EB] hover:border-[#FF6FD8] hover:bg-[#FFF5FC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6FD8] transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF6FD8] to-[#FC8C5E] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Image className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-[#1C1C1E]">Photos</p>
              <p className="text-sm text-[#8F8F8F]">PNG, JPG</p>
            </div>
          </button>

          {/* Video Option */}
          <button
            type="button"
            onClick={() => onSelectType('video')}
            className="w-full flex items-center gap-4 p-4 rounded-2xl border-2 border-[#E5E7EB] hover:border-[#FF6FD8] hover:bg-[#FFF5FC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6FD8] transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FC8C5E] to-[#FFB347] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Video className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-[#1C1C1E]">Videos</p>
              <p className="text-sm text-[#8F8F8F]">MP4</p>
            </div>
          </button>

          {/* Audio Option */}
          <button
            type="button"
            onClick={() => onSelectType('audio')}
            className="w-full flex items-center gap-4 p-4 rounded-2xl border-2 border-[#E5E7EB] hover:border-[#FF6FD8] hover:bg-[#FFF5FC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6FD8] transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FFB347] to-[#FFAE3A] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Music className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-[#1C1C1E]">Audio Files</p>
              <p className="text-sm text-[#8F8F8F]">MP3, WAV</p>
            </div>
          </button>

          {/* Document Option */}
          <button
            type="button"
            onClick={() => onSelectType('document')}
            className="w-full flex items-center gap-4 p-4 rounded-2xl border-2 border-[#E5E7EB] hover:border-[#FF6FD8] hover:bg-[#FFF5FC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6FD8] transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF6FD8] to-[#FC8C5E] flex items-center justify-center group-hover:scale-110 transition-transform">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-[#1C1C1E]">Documents</p>
              <p className="text-sm text-[#8F8F8F]">PDF, DOCX, XLSX</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FileTypeSelector;

