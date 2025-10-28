
import { useState, useRef, useCallback } from 'react';
import { generateSpeech } from '../services/geminiService';
import { decode, decodeAudioData } from '../utils/audio';

export const useTextToSpeech = (onPlaybackEnd?: () => void) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);

  const stop = useCallback(() => {
    if (audioSourceRef.current) {
      audioSourceRef.current.onended = null; // Prevent onended from firing on manual stop
      audioSourceRef.current.stop();
      audioSourceRef.current.disconnect();
      audioSourceRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close();
    }
    setIsPlaying(false);
  }, []);

  const play = useCallback(async (text: string) => {
    if (isPlaying) {
      stop();
    }
    
    setIsLoading(true);
    try {
      const base64Audio = await generateSpeech(text);
      if (!base64Audio) {
        throw new Error("Received empty audio data from API.");
      }

      const audioData = decode(base64Audio);
      
      const newAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = newAudioContext;

      const audioBuffer = await decodeAudioData(audioData, newAudioContext, 24000, 1);
      
      const source = newAudioContext.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(newAudioContext.destination);
      source.start();
      
      audioSourceRef.current = source;
      setIsPlaying(true);

      source.onended = () => {
        setIsPlaying(false);
        if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
          audioContextRef.current.close();
        }
        onPlaybackEnd?.();
      };

    } catch (error) {
      console.error("Error playing text-to-speech:", error);
      setIsPlaying(false);
    } finally {
      setIsLoading(false);
    }
  }, [isPlaying, stop, onPlaybackEnd]);

  return { play, stop, isLoading, isPlaying };
};
