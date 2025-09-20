import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar }) => {
  const menuItems = [
    { name: 'Tableau de bord', icon: '📊', path: '#' },
    { name: 'Ateliers', icon: '🎨', path: '#' },
    { name: 'Réservations', icon: '📝', path: '#' },
    { name: 'Calendrier', icon: '📅', path: '#' },
    { name: 'Profil', icon: '👤', path: '#' },
    { name: 'Paramètres', icon: '⚙️', path: '#' },
  ];

  const [activeItem, setActiveItem] = useState(0);

  const sidebarVariants = {
    open: {
      width: '250px',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      },
    },
    closed: {
      width: '80px',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      },
    },
  };

  return (
    <motion.div
      className="h-screen fixed left-0 top-0 bg-blue-900 text-white z-10 overflow-hidden"
      initial="closed"
      animate={isOpen ? 'open' : 'closed'}
      variants={sidebarVariants}
    >
      <div className="flex flex-col h-full">
        <div className="p-4 flex items-center justify-between">
          {isOpen ? (
            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xl font-bold"
            >
              AtelierBook
            </motion.h2>
          ) : (
            <span className="text-xl font-bold">AB</span>
          )}
          <button 
            onClick={toggleSidebar} 
            className="text-white text-xl focus:outline-none"
          >
            {isOpen ? '◀' : '▶'}
          </button>
        </div>
        <div className="mt-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
              className={`flex items-center p-4 cursor-pointer 
                ${activeItem === index ? 'bg-blue-800' : ''}`}
              onClick={() => setActiveItem(index)}
            >
              <span className="text-lg mr-3">{item.icon}</span>
              {isOpen && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {item.name}
                </motion.span>
              )}
            </motion.div>
          ))}
        </div>
        <div className="mt-auto mb-4 p-4">
          {isOpen ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center"
            >
              <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white text-lg font-bold">
                JD
              </div>
              <div className="ml-3">
                <p className="font-medium">Jean Dupont</p>
                <p className="text-xs text-blue-200">Utilisateur Premium</p>
              </div>
            </motion.div>
          ) : (
            <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white text-lg font-bold">
              JD
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;
