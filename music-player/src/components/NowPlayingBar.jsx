import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { currentSong } from '../data';

const NowPlayingBar = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const duration = currentSong.duration;

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return prev + (100 / duration);
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying, duration]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentTime = Math.floor((progress / 100) * duration);

  return (
    <div className="h-20 bg-black/30 backdrop-blur-md border-t border-white/10 px-6 flex items-center justify-between">
      {/* Song Info */}
      <div className="flex items-center space-x-4">
        <img
          src={currentSong.cover}
          alt={currentSong.title}
          className="w-12 h-12 rounded-lg object-cover"
        />
        <div>
          <h4 className="text-white font-medium">{currentSong.title}</h4>
          <p className="text-cyan-400 text-sm">{currentSong.artist}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center space-x-4">
        <motion.button
          className="text-white hover:text-cyan-400 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          ⏮️
        </motion.button>
        <motion.button
          className="text-white hover:text-cyan-400 transition-colors text-2xl"
          onClick={() => setIsPlaying(!isPlaying)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={{ rotate: isPlaying ? 0 : 180 }}
          transition={{ duration: 0.3 }}
        >
          {isPlaying ? '⏸️' : '▶️'}
        </motion.button>
        <motion.button
          className="text-white hover:text-cyan-400 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          ⏭️
        </motion.button>
      </div>

      {/* Progress */}
      <div className="flex items-center space-x-4 flex-1 max-w-md mx-8">
        <span className="text-white text-sm">{formatTime(currentTime)}</span>
        <div className="flex-1 bg-white/20 rounded-full h-1">
          <motion.div
            className="bg-gradient-to-r from-cyan-400 to-pink-500 h-1 rounded-full"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
        <span className="text-white text-sm">{formatTime(duration)}</span>
      </div>

      {/* Equalizer */}
      <div className="flex items-end space-x-1">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="w-1 bg-cyan-400 rounded-full"
            animate={{
              height: isPlaying ? Math.random() * 20 + 10 : 4,
            }}
            transition={{
              duration: 0.3,
              repeat: isPlaying ? Infinity : 0,
              repeatType: 'reverse',
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default NowPlayingBar;