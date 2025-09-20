import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const [scrolled, setScrolled] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const notifications = [
    { 
      id: 1, 
      message: "Nouvelle réservation confirmée pour \"Atelier de cuisine française\"",
      time: "Il y a 5 minutes",
      read: false
    },
    {
      id: 2,
      message: "Rappel: Votre atelier \"Yoga et méditation\" commence demain à 09:00",
      time: "Il y a 2 heures",
      read: false
    },
    {
      id: 3,
      message: "Paiement reçu pour \"Dégustation de vins\"",
      time: "Il y a 1 jour",
      read: true
    }
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={`fixed top-0 left-0 right-0 z-20 px-4 py-4 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
      style={{ paddingLeft: '80px' }}
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <button 
            onClick={toggleSidebar}
            className="mr-4 text-gray-700 hover:text-blue-600 focus:outline-none lg:hidden"
          >
            ☰
          </button>
          <motion.div
            initial={{ width: '200px' }}
            animate={{ width: searchFocused ? '300px' : '200px' }}
            className={`relative rounded-full overflow-hidden ${
              searchFocused ? 'ring-2 ring-blue-500' : 'ring-1 ring-gray-200'
            }`}
          >
            <input
              type="text"
              placeholder="Rechercher un atelier..."
              className="w-full py-2 pl-10 pr-4 text-sm bg-gray-50 border-none focus:outline-none"
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
            <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
          </motion.div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2 text-gray-700 hover:text-blue-600 focus:outline-none"
              onClick={() => setNotificationsOpen(!notificationsOpen)}
            >
              <span className="text-xl">🔔</span>
              <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                2
              </span>
            </motion.button>
            
            {notificationsOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg py-2 z-50"
              >
                <h3 className="text-gray-700 font-medium px-4 py-2 border-b">Notifications</h3>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map(notification => (
                    <div 
                      key={notification.id}
                      className={`px-4 py-3 border-b hover:bg-gray-50 cursor-pointer ${
                        !notification.read ? 'bg-blue-50' : ''
                      }`}
                    >
                      <p className="text-sm text-gray-800">{notification.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2 text-center">
                  <button className="text-blue-600 text-sm hover:underline">
                    Voir toutes les notifications
                  </button>
                </div>
              </motion.div>
            )}
          </div>
          
          <div className="hidden md:flex items-center space-x-1">
            <button className="px-4 py-2 rounded-full text-blue-700 hover:bg-blue-50 transition-colors">
              Aide
            </button>
            <button className="px-4 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors">
              Créer un atelier
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
