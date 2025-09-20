import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { monthlyBookings } from '../../data/workshopsData';

const BookingsChart: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const maxBookings = Math.max(...monthlyBookings.map(item => item.count));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Configuration du canvas pour s'adapter à la taille de son conteneur
    const resizeCanvas = () => {
      const container = canvas.parentElement;
      if (!container) return;
      
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
      
      drawChart();
    };
    
    const drawChart = () => {
      if (!ctx) return;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const width = canvas.width;
      const height = canvas.height;
      const barPadding = 30;
      const bottomPadding = 40;
      const barWidth = (width - barPadding) / monthlyBookings.length - barPadding;
      
      // Dessiner les barres
      monthlyBookings.forEach((data, i) => {
        const barHeight = (data.count / maxBookings) * (height - bottomPadding - 20);
        const x = barPadding + i * (barWidth + barPadding);
        const y = height - bottomPadding - barHeight;
        
        const gradient = ctx.createLinearGradient(x, y, x, height - bottomPadding);
        gradient.addColorStop(0, '#1a56db');
        gradient.addColorStop(1, '#3b82f6');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, 5);
        ctx.fill();
        
        // Ajouter le label du mois
        ctx.fillStyle = '#4b5563';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(data.month, x + barWidth / 2, height - 20);
        
        // Ajouter la valeur au-dessus de la barre
        if (data.count > 0) {
          ctx.fillStyle = '#1a56db';
          ctx.font = '12px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(data.count.toString(), x + barWidth / 2, y - 5);
        }
      });
      
      // Dessiner l'axe horizontal
      ctx.strokeStyle = '#e5e7eb';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(barPadding / 2, height - bottomPadding);
      ctx.lineTo(width - barPadding / 2, height - bottomPadding);
      ctx.stroke();
    };
    
    // Initialisation
    resizeCanvas();
    
    // Répondre aux changements de taille
    window.addEventListener('resize', resizeCanvas);
    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [maxBookings]);
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-white p-6 rounded-xl shadow-md h-80"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Évolution des réservations</h2>
        <div className="flex items-center">
          <button className="px-3 py-1 text-sm bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100">
            Année
          </button>
          <button className="px-3 py-1 text-sm text-gray-500 rounded-md hover:bg-gray-100 ml-2">
            Mois
          </button>
          <button className="px-3 py-1 text-sm text-gray-500 rounded-md hover:bg-gray-100 ml-2">
            Semaine
          </button>
        </div>
      </div>
      <div className="h-52 relative">
        <canvas ref={canvasRef} className="w-full h-full"></canvas>
      </div>
    </motion.div>
  );
};

export default BookingsChart;
