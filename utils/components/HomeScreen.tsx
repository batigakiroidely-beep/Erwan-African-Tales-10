
import React from 'react';
import type { Story } from '../types';
import { StarIcon } from './icons';

interface HomeScreenProps {
  stories: Story[];
  onSelectStory: (story: Story) => void;
  completedStories: Set<number>;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ stories, onSelectStory, completedStories }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {stories.map((story) => (
        <button
          key={story.id}
          onClick={() => onSelectStory(story)}
          className="group relative bg-white rounded-2xl shadow-lg overflow-hidden transform transition-transform duration-300 hover:-translate-y-2 focus:outline-none focus:ring-4 focus:ring-orange-300"
        >
          {completedStories.has(story.id) && (
            <div className="absolute top-2 right-2 bg-yellow-400 p-1 rounded-full shadow-lg z-10">
              <StarIcon />
            </div>
          )}
          <img 
            src={story.illustrationUrl} 
            alt={story.title} 
            className="w-full h-32 sm:h-40 object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="p-3 text-center">
            <h3 className="text-sm sm:text-base font-bold text-[#BF360C]">{story.title}</h3>
            <p className="text-xs sm:text-sm text-[#FF8A65]">{story.country}</p>
          </div>
        </button>
      ))}
    </div>
  );
};

export default HomeScreen;
