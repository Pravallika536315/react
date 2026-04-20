import { motion } from 'framer-motion';

const Sidebar = () => {
  const menuItems = [
    { name: 'Home', icon: '🏠' },
    { name: 'Search', icon: '🔍' },
    { name: 'Library', icon: '📚' },
  ];

  return (
    <div className="w-64 h-full bg-black/20 backdrop-blur-md border-r border-white/10 p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-cyan-400 glow">MusicPlayer</h1>
      </div>
      <nav className="space-y-4">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.name}
            className="flex items-center space-x-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-white font-medium">{item.name}</span>
          </motion.div>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;