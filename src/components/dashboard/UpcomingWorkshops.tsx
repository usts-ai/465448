import React from 'react';
import { motion } from 'framer-motion';
import { upcomingWorkshops } from '../../data/workshopsData';

const UpcomingWorkshops: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="bg-white p-6 rounded-xl shadow-md"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Ateliers à venir</h2>
        <button className="text-blue-600 text-sm hover:underline focus:outline-none">
          Voir tout
        </button>
      </div>
      
      <div className="space-y-4">
        {upcomingWorkshops.map((workshop, index) => (
          <motion.div
            key={workshop.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 + 0.2 }}
            whileHover={{ scale: 1.02, backgroundColor: 'rgba(243, 244, 246, 0.5)' }}
            className="flex items-center p-3 rounded-lg border border-gray-100 hover:shadow-sm transition-all"
          >
            <div className="h-16 w-16 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src={workshop.image}
                alt={workshop.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="ml-4 flex-grow">
              <h3 className="font-semibold text-gray-800">{workshop.title}</h3>
              <div className="flex flex-col sm:flex-row sm:items-center text-sm mt-1">
                <span className="text-gray-500 mr-3">
                  📅 {workshop.date} • {workshop.time}
                </span>
                <span className="text-gray-500">
                  👤 {workshop.instructor}
                </span>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <span className="text-blue-600 font-semibold">{workshop.price} €</span>
              <div className="text-xs text-gray-500 mt-1">
                {workshop.bookedSeats}/{workshop.capacity} places
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
      >
        <span className="mr-2">+</span> Ajouter une réservation
      </motion.button>
    </motion.div>
  );
};

export default UpcomingWorkshops;
