export const mockAlbums = [
  {
    id: 1,
    title: "Midnight Vibes",
    artist: "Neon Dreams",
    cover: "https://via.placeholder.com/300x300/1a1a2e/00d4ff?text=Midnight+Vibes",
    color: "from-blue-500 to-purple-600",
    songs: [
      { id: 1, title: "Electric Nights", artist: "Neon Dreams", duration: 245 },
      { id: 2, title: "Cosmic Dance", artist: "Neon Dreams", duration: 198 },
      { id: 3, title: "Neon Lights", artist: "Neon Dreams", duration: 312 },
    ],
  },
  {
    id: 2,
    title: "Synthwave Sunset",
    artist: "Retro Future",
    cover: "https://via.placeholder.com/300x300/16213e/f72585?text=Synthwave+Sunset",
    color: "from-pink-500 to-red-600",
    songs: [
      { id: 4, title: "Retro Groove", artist: "Retro Future", duration: 267 },
      { id: 5, title: "Future Bass", artist: "Retro Future", duration: 289 },
      { id: 6, title: "Sunset Drive", artist: "Retro Future", duration: 334 },
    ],
  },
  {
    id: 3,
    title: "Dark Matter",
    artist: "Void Collective",
    cover: "https://via.placeholder.com/300x300/0f0f23/e91e63?text=Dark+Matter",
    color: "from-purple-500 to-pink-600",
    songs: [
      { id: 7, title: "Void Echo", artist: "Void Collective", duration: 278 },
      { id: 8, title: "Quantum Shift", artist: "Void Collective", duration: 301 },
      { id: 9, title: "Black Hole", artist: "Void Collective", duration: 356 },
    ],
  },
  {
    id: 4,
    title: "Cyber Punk",
    artist: "Digital Rebels",
    cover: "https://via.placeholder.com/300x300/1e1e2e/00ff88?text=Cyber+Punk",
    color: "from-green-500 to-blue-600",
    songs: [
      { id: 10, title: "Code Runner", artist: "Digital Rebels", duration: 223 },
      { id: 11, title: "Matrix Mode", artist: "Digital Rebels", duration: 256 },
      { id: 12, title: "Digital Dreams", artist: "Digital Rebels", duration: 298 },
    ],
  },
];

export const allSongs = mockAlbums.flatMap(album => album.songs.map(song => ({ ...song, album })));