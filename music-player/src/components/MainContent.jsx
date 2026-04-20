import { motion } from 'framer-motion';
import AlbumCard from './AlbumCard';
import { albums } from '../data';

const MainContent = () => {
  return (
    <div className="flex-1 p-8 overflow-y-auto">
      <motion.h2
        className="text-3xl font-bold text-white mb-8 glow"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Featured Albums
      </motion.h2>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {albums.map((album) => (
          <AlbumCard key={album.id} album={album} />
        ))}
      </motion.div>
    </div>
  );
};

export default MainContent;