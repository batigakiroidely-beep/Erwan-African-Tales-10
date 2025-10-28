
import React, { useState } from 'react';
import type { Story } from '../types';
import { useTextToSpeech } from '../hooks/useTextToSpeech';
import { BackIcon, LoadingSpinnerIcon, PlayIcon, StopIcon } from './icons';
import RewardModal from './RewardModal';

interface StoryScreenProps {
  story: Story;
  onBack: () => void;
  onCompleteStory: (storyId: number) => void;
}

const StoryScreen: React.FC<StoryScreenProps> = ({ story, onBack, onCompleteStory }) => {
  const [showReward, setShowReward] = useState(false);
  const storyText = story.content.map(part => part.text).join(' ');
  
  const handlePlaybackEnd = () => {
    onCompleteStory(story.id);
    setShowReward(true);
  };

  const fullStoryText = `${story.title}. By a storyteller from ${story.country}. ${storyText} The moral of the story is: ${story.moral}`;
  const { play, stop, isLoading, isPlaying } = useTextToSpeech(handlePlaybackEnd);

  const handleTogglePlay = () => {
    if (isPlaying) {
      stop();
    } else {
      play(fullStoryText);
    }
  };
  
  const handleBack = () => {
    stop();
    onBack();
  }

  return (
    <>
    <div className="bg-white/80 backdrop-blur-sm p-4 sm:p-8 rounded-3xl shadow-2xl animate-fade-in">
      <div className="relative mb-6">
        <button 
          onClick={handleBack}
          className="absolute top-2 left-2 bg-[#FF7043] text-white p-2 rounded-full shadow-md hover:bg-[#F4511E] transition-colors z-10"
          aria-label="Back to stories"
        >
          <BackIcon />
        </button>
        <img 
          src={story.illustrationUrl} 
          alt={story.title} 
          className="w-full h-48 sm:h-64 object-cover rounded-2xl shadow-lg"
        />
      </div>
      
      <div className="text-center mb-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#D84315]">{story.title}</h2>
        <p className="text-md sm:text-lg font-bold text-[#FF8A65]">{story.country}</p>
      </div>

      <div className="space-y-8 text-base sm:text-lg text-[#5D4037] mb-6">
        {story.content.map((part, index) => (
           <div 
              key={index} 
              className={`flex flex-col gap-4 items-center ${part.imageUrl ? (index % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse') : ''}`}
            >
              {part.imageUrl && (
                <img 
                  src={part.imageUrl} 
                  alt={part.alt} 
                  className="w-full sm:w-5/12 object-cover rounded-2xl shadow-lg animate-fade-in"
                />
              )}
              <p className={`text-justify ${part.imageUrl ? 'sm:flex-1' : 'text-center'}`}>
                {part.text}
              </p>
            </div>
        ))}
      </div>

      <div className="bg-[#FFF3E0] p-4 rounded-xl text-center border-l-4 border-[#FFA726] mt-8">
        <p className="font-bold text-[#E65100]">Moral of the story:</p>
        <p className="italic text-[#A1887F]">{story.moral}</p>
      </div>
      
      <div className="mt-8 text-center">
        <button 
          onClick={handleTogglePlay}
          disabled={isLoading}
          className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-br from-[#FFA726] to-[#F57C00] text-white font-bold text-lg rounded-full shadow-xl transform transition-transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <LoadingSpinnerIcon />
              <span>Generating Audio...</span>
            </>
          ) : isPlaying ? (
            <>
              <StopIcon />
              <span>Stop Reading</span>
            </>
          ) : (
            <>
              <PlayIcon />
              <span>Read Aloud</span>
            </>
          )}
        </button>
      </div>
    </div>
    {showReward && <RewardModal onClose={() => setShowReward(false)} />}
    </>
  );
};

export default StoryScreen;
