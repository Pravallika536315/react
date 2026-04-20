import React from 'react';

const AlbumCard = ({ album, onPlay, isPlaying, currentSong }) => {
  const isCurrentAlbum = currentSong?.album?.id === album.id;

  return (
    <div
      className={`group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 transition-all duration-300 hover:bg-white/10 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20 cursor-pointer ${
        isCurrentAlbum ? 'ring-2 ring-blue-500/50 shadow-lg shadow-blue-500/25' : ''
      }`}
      onClick={() => onPlay(album.songs[0])} // Play first song of album
    >
      <div className="relative overflow-hidden rounded-lg mb-4">
        <img
          src={album.cover}
          alt={album.title}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <button
          className={`absolute bottom-4 right-4 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white text-xl transition-all duration-300 transform ${
            isCurrentAlbum && isPlaying ? 'scale-110 shadow-lg shadow-green-500/50' : 'scale-0 group-hover:scale-100'
          }`}
          onClick={(e) => {
            e.stopPropagation();
            onPlay(album.songs[0]);
          }}
        >
          {isCurrentAlbum && isPlaying ? '⏸️' : '▶️'}
        </button>
      </div>
      <h3 className="text-white font-semibold text-lg mb-1 truncate">{album.title}</h3>
      <p className="text-gray-400 text-sm">{album.artist}</p>
    </div>
  );
};

export default AlbumCard;