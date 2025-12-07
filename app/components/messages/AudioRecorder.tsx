import React, { useState, useEffect } from 'react';
import { Mic, Square, Send, X } from 'lucide-react';

interface AudioRecorderProps {
  onAudioReady: (blob: Blob, duration: string) => void;
  onCancel: () => void;
}

const AudioRecorder: React.FC<AudioRecorderProps> = ({ onAudioReady, onCancel }) => {
  const [recordingTime, setRecordingTime] = useState(0);
  const [isRecordingStarted, setIsRecordingStarted] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [audioChunks, setAudioChunks] = useState<Blob[]>([]);
  const [status, setStatus] = useState<'idle' | 'recording' | 'stopped'>('idle');

  useEffect(() => {
    // Only run in browser
    if (typeof window === 'undefined') return;

    // Start recording when component mounts
    const startRecording = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const recorder = new MediaRecorder(stream);
        
        recorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            setAudioChunks((chunks) => [...chunks, event.data]);
          }
        };

        recorder.onstop = () => {
          setStatus('stopped');
          stream.getTracks().forEach(track => track.stop());
        };

        recorder.start();
        setMediaRecorder(recorder);
        setStatus('recording');
        setIsRecordingStarted(true);
      } catch (error) {
        console.error('Error accessing microphone:', error);
        alert('Could not access microphone. Please check permissions.');
        onCancel();
      }
    };

    if (!isRecordingStarted) {
      startRecording();
    }

    return () => {
      if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
      }
    };
  }, [isRecordingStarted, onCancel]);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (status === 'recording') {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [status]);

  useEffect(() => {
    // Process audio chunks when recording stops
    if (status === 'stopped' && audioChunks.length > 0) {
      const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
      const duration = formatDuration(recordingTime);
      onAudioReady(audioBlob, duration);
      setAudioChunks([]);
    }
  }, [status, audioChunks, recordingTime, onAudioReady]);

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStop = () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
    }
  };

  const handleCancel = () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
    }
    setRecordingTime(0);
    setAudioChunks([]);
    onCancel();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
        <div className="flex flex-col items-center gap-6">
          {/* Recording indicator */}
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#FF6FD8] via-[#FC8C5E] to-[#FFB347] flex items-center justify-center animate-pulse">
              <Mic className="w-12 h-12 text-white" />
            </div>
            {status === 'recording' && (
              <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 animate-pulse border-4 border-white" />
            )}
          </div>

          {/* Recording status */}
          <div className="text-center">
            <h3 className="text-2xl font-semibold text-[#1C1C1E] mb-2">
              {status === 'recording' ? 'Recording...' : 'Processing...'}
            </h3>
            <p className="text-4xl font-bold text-[#FF6FD8] font-mono">
              {formatDuration(recordingTime)}
            </p>
          </div>

          {/* Action buttons */}
          {status === 'recording' && (
            <div className="flex items-center gap-4 w-full">
              <button
                type="button"
                onClick={handleCancel}
                className="flex-1 inline-flex items-center justify-center gap-2 h-14 rounded-2xl border-2 border-[#E5E7EB] text-[#6B7280] hover:bg-[#F3F5F9] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D1D5DB] transition-colors"
                aria-label="Cancel recording"
              >
                <X className="w-5 h-5" />
                <span className="font-semibold">Cancel</span>
              </button>

              <button
                type="button"
                onClick={handleStop}
                className="flex-1 inline-flex items-center justify-center gap-2 h-14 rounded-2xl bg-gradient-to-br from-[#FF6FD8] via-[#FC8C5E] to-[#FFB347] text-white shadow-[0_10px_25px_-18px_rgba(17,17,26,0.4)] hover:shadow-[0_15px_35px_-18px_rgba(17,17,26,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF6FD8] transition-all"
                aria-label="Send recording"
              >
                <Send className="w-5 h-5" />
                <span className="font-semibold">Send</span>
              </button>
            </div>
          )}

          {/* Hint text */}
          <p className="text-sm text-[#8F8F8F] text-center">
            {status === 'recording' 
              ? 'Speak clearly into your microphone' 
              : 'Preparing your audio...'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AudioRecorder;
