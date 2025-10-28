
import React, { useState, useEffect } from 'react';
import HomeScreen from './components/HomeScreen';
import StoryScreen from './components/StoryScreen';
import { stories } from './data/stories';
import type { Story } from './types';

const App: React.FC = () => {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [completedStories, setCompletedStories] = useState<Set<number>>(new Set());

  useEffect(() => {
    try {
      const storedCompleted = localStorage.getItem('completedStories');
      if (storedCompleted) {
        setCompletedStories(new Set(JSON.parse(storedCompleted)));
      }
    } catch (error) {
      console.error("Failed to parse completed stories from localStorage:", error);
      setCompletedStories(new Set());
    }
  }, []);

  const handleSelectStory = (story: Story) => {
    setSelectedStory(story);
  };

  const handleBackToHome = () => {
    setSelectedStory(null);
  };

  const handleCompleteStory = (storyId: number) => {
    setCompletedStories(prevCompleted => {
      const newCompleted = new Set(prevCompleted);
      newCompleted.add(storyId);
      try {
        localStorage.setItem('completedStories', JSON.stringify(Array.from(newCompleted)));
      } catch (error) {
        console.error("Failed to save completed stories to localStorage:", error);
      }
      return newCompleted;
    });
  };

  // SVG pattern for background, URL-encoded
  const africanPattern = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23a26338' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`;

  const backgroundStyle = selectedStory
    ? {
        backgroundColor: selectedStory.backgroundColor,
        backgroundImage: `url("${selectedStory.backgroundImageUrl}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : {
        backgroundColor: '#FFF8E1',
        backgroundImage: africanPattern,
      };

  return (
    <main 
      className="min-h-screen text-[#4E342E] transition-all duration-500"
      style={backgroundStyle}
    >
      <div className="container mx-auto max-w-4xl p-4">
        <header className="text-center my-6 md:my-10">
          <h1 className="text-4xl md:text-6xl font-extrabold text-[#D84315] [text-shadow:_2px_2px_4px_rgba(0,0,0,0.2)]">
            African Tales for Kids
          </h1>
          <p className="text-lg text-[#BF360C] mt-2">Discover the Magic of African Storytelling</p>
        </header>
        
        {selectedStory ? (
          <StoryScreen 
            story={selectedStory} 
            onBack={handleBackToHome}
            onCompleteStory={handleCompleteStory}
          />
        ) : (
          <HomeScreen 
            stories={stories} 
            onSelectStory={handleSelectStory}
            completedStories={completedStories}
          />
        )}

        <footer className="text-center text-xs text-[#8D6E63] py-6 mt-8">
          <p>&copy; 2024 African Tales for Kids. All Rights Reserved.</p>
        </footer>
      </div>
    </main>
  );
};

export default App;
