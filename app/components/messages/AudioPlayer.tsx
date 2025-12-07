import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';

interface AudioPlayerProps {
  audioUrl: string;
  duration: string;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ audioUrl, duration }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      setAudioDuration(audio.duration);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [audioUrl]);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '00:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const progress = audioDuration > 0 ? (currentTime / audioDuration) * 100 : 0;

  return (
    <div className="rounded-3xl px-6 py-4 bg-[#F3F5F9] shadow-[0_12px_30px_-20px_rgba(17,17,26,0.4)]">
      <audio ref={audioRef} src={audioUrl} preload="metadata" />
      
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={togglePlayPause}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#FF6FD8] shadow-[0_10px_25px_-18px_rgba(17,17,26,0.4)] focus:outline-none hover:bg-gradient-to-br hover:from-[#FF6FD8] hover:via-[#FC8C5E] hover:to-[#FFB347] hover:text-white transition-all"
          aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 fill-current" />
          ) : (
            <Play className="w-5 h-5 fill-current" />
          )}
        </button>

        <div className="flex-1 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#FF6FD8]" />
          <div className="flex-1 h-2 rounded-full bg-[#E8E8E8] relative overflow-hidden">
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#FF6FD8] via-[#FC8C5E] to-[#FFB347] transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="h-2 w-2 rounded-full bg-[#FFD1A9]" />
        </div>

        <span className="text-sm font-medium text-[#1C1C1E] min-w-[45px] text-right">
          {isPlaying ? formatTime(currentTime) : duration}
        </span>
      </div>
    </div>
  );
};

export default AudioPlayer;

