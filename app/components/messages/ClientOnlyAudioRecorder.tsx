import React, { useEffect, useState } from 'react';

interface ClientOnlyAudioRecorderProps {
  onAudioReady: (blob: Blob, duration: string) => void;
  onCancel: () => void;
}

const ClientOnlyAudioRecorder: React.FC<ClientOnlyAudioRecorderProps> = (props) => {
  const [AudioRecorder, setAudioRecorder] = useState<React.ComponentType<any> | null>(null);

  useEffect(() => {
    // Only import and render AudioRecorder on the client side
    if (typeof window !== 'undefined') {
      import('./AudioRecorder').then((module) => {
        setAudioRecorder(() => module.default);
      });
    }
  }, []);

  if (!AudioRecorder) {
    // Show a loading state while the component is being loaded
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
          <div className="flex flex-col items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#FF6FD8] via-[#FC8C5E] to-[#FFB347] flex items-center justify-center animate-pulse">
              <div className="w-12 h-12 rounded-full bg-white/30" />
            </div>
            <p className="text-lg text-[#1C1C1E]">Initializing recorder...</p>
          </div>
        </div>
      </div>
    );
  }

  return <AudioRecorder {...props} />;
};

export default ClientOnlyAudioRecorder;

