import { useState, useEffect } from 'react';
import type { CursorPosition } from '../types/types';

export const useCursorTracking = (): CursorPosition => {
  const [cursorPos, setCursorPos] = useState<CursorPosition>({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent): void => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return cursorPos;
};
