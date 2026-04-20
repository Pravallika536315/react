import { motion } from 'framer-motion';

const AlbumCard = ({ album }) => {
  return (
    <motion.div
      className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4 hover:bg-white/20 transition-all duration-300 cursor-pointer group"
      whileHover={{ scale: 1.05, y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative overflow-hidden rounded-lg mb-3">
        <img
          src={album.cover}
          alt={album.title}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <h3 className="text-white font-semibold text-lg mb-1">{album.title}</h3>
      <p className="text-cyan-400 text-sm">{album.artist}</p>
    </motion.div>
  );
};

export default AlbumCard;