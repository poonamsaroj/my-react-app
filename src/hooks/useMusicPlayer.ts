import { useState, useRef } from 'react';

interface MusicPlayerReturn {
  musicPlaying: boolean;
  toggleMusic: () => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;
}

export const useMusicPlayer = (): MusicPlayerReturn => {
  const [musicPlaying, setMusicPlaying] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleMusic = (): void => {
    if (audioRef.current) {
      if (musicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setMusicPlaying(!musicPlaying);
    }
  };

  return { musicPlaying, toggleMusic, audioRef };
};
