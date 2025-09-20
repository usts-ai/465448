import React from 'react';
import { motion } from 'framer-motion';
import { popularCategories } from '../../data/workshopsData';

const PopularCategories: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="bg-white p-6 rounded-xl shadow-md"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Catégories populaires</h2>
        <button className="text-blue-600 text-sm hover:underline focus:outline-none">
          Toutes les catégories
        </button>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {popularCategories.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 + 0.1 }}
            whileHover={{ y: -5, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
            className="p-4 rounded-xl cursor-pointer flex flex-col items-center justify-center text-center"
          >
            <div className={`h-14 w-14 rounded-full ${category.color} flex items-center justify-center text-2xl mb-2`}>
              {category.icon}
            </div>
            <h3 className="font-medium text-gray-800">{category.name}</h3>
            <p className="text-sm text-gray-500 mt-1">{category.count} ateliers</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default PopularCategories;
