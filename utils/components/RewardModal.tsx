
import React from 'react';
import { StarIcon } from './icons';

interface RewardModalProps {
  onClose: () => void;
}

const RewardModal: React.FC<RewardModalProps> = ({ onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="reward-title"
    >
      <div 
        className="bg-gradient-to-br from-yellow-300 to-orange-400 p-8 rounded-3xl shadow-2xl text-center text-white transform scale-95 animate-modal-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <style>{`
          @keyframes modal-pop-in {
            0% { transform: scale(0.5); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
          }
          .animate-modal-pop-in {
            animation: modal-pop-in 0.3s ease-out forwards;
          }
        `}</style>
        <div className="mx-auto bg-white/30 p-4 rounded-full w-24 h-24 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
        </div>
        <h2 id="reward-title" className="text-3xl font-extrabold mt-4">Well Done!</h2>
        <p className="mt-2 text-lg">You've earned a star!</p>
        <button
          onClick={onClose}
          className="mt-6 px-8 py-3 bg-white text-orange-500 font-bold rounded-full shadow-lg transition-transform transform hover:scale-105"
        >
          Great!
        </button>
      </div>
    </div>
  );
};

export default RewardModal;
