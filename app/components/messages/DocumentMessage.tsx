import React from 'react';
import { FileText, Download } from 'lucide-react';
import type { DocumentMessage as DocumentMessageType } from '../../types/messages';

interface DocumentMessageProps {
  message: DocumentMessageType;
}

const DocumentMessage: React.FC<DocumentMessageProps> = ({ message }) => {
  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const getFileIcon = (extension: string) => {
    const ext = extension.toLowerCase();
    if (ext === '.pdf') return '📄';
    if (ext === '.docx' || ext === '.doc') return '📝';
    if (ext === '.xlsx' || ext === '.xls') return '📊';
    return '📎';
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = message.documentUrl;
    link.download = message.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="rounded-3xl overflow-hidden shadow-[0_12px_30px_-20px_rgba(17,17,26,0.4)] max-w-sm">
      <div className="bg-[#F3F5F9] p-4">
        <div className="flex items-center gap-4">
          {/* File icon */}
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF6FD8] via-[#FC8C5E] to-[#FFB347] flex items-center justify-center flex-shrink-0 text-2xl">
            {getFileIcon(message.fileExtension)}
          </div>

          {/* File info */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#1C1C1E] truncate">
              {message.fileName}
            </p>
            <p className="text-xs text-[#8F8F8F]">
              {message.fileExtension.toUpperCase()} • {formatFileSize(message.fileSize)}
            </p>
          </div>

          {/* Download button */}
          <button
            type="button"
            onClick={handleDownload}
            className="w-10 h-10 rounded-full bg-white hover:bg-gradient-to-br hover:from-[#FF6FD8] hover:via-[#FC8C5E] hover:to-[#FFB347] flex items-center justify-center text-[#6B7280] hover:text-white shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6FD8]"
            aria-label="Download document"
          >
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DocumentMessage;

