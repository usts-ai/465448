import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { categoryDistribution } from '../../data/workshopsData';

const CategoryDistribution: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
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
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const radius = Math.min(centerX, centerY) - 20;
      
      let startAngle = 0;
      
      // Couleurs pour chaque catégorie
      const colors = [
        ['#FFCB05', '#FF9900'], // Cuisine
        ['#6CD4FF', '#0077CC'], // Bien-être
        ['#FC7676', '#E53E3E'], // Art
        ['#FFD166', '#F59E0B'], // Artisanat
        ['#90E0EF', '#0096C7'], // Sport
        ['#B5C8FF', '#4361EE'], // Technologie
      ];
      
      // Dessiner les portions du graphique en donut
      categoryDistribution.forEach((category, index) => {
        const endAngle = startAngle + (category.percentage / 100) * Math.PI * 2;
        
        // Créer un dégradé pour la tranche
        const gradient = ctx.createRadialGradient(centerX, centerY, radius * 0.5, centerX, centerY, radius);
        gradient.addColorStop(0, colors[index][0]);
        gradient.addColorStop(1, colors[index][1]);
        
        // Dessiner la tranche
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.fill();
        
        // Calculer la position pour le texte (en dehors du graphique)
        const middleAngle = (startAngle + endAngle) / 2;
        const textX = centerX + (radius + 30) * Math.cos(middleAngle);
        const textY = centerY + (radius + 30) * Math.sin(middleAngle);
        
        // Ajuster l'alignement du texte en fonction de sa position
        ctx.fillStyle = '#4B5563';
        ctx.font = '12px sans-serif';
        ctx.textAlign = textX < centerX ? 'right' : 'left';
        ctx.textBaseline = 'middle';
        
        // Tronquer le texte s'il est trop long
        const truncatedName = category.category.length > 10 
          ? category.category.substring(0, 10) + '...' 
          : category.category;
        
        // Ne pas afficher les étiquettes si l'écran est trop petit
        if (canvas.width > 400) {
          ctx.fillText(`${truncatedName} (${category.percentage}%)`, textX, textY);
        }
        
        startAngle = endAngle;
      });
      
      // Dessiner le trou central pour créer l'effet donut
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 0.5, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
    };
    
    // Initialisation
    resizeCanvas();
    
    // Répondre aux changements de taille
    window.addEventListener('resize', resizeCanvas);
    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-white p-6 rounded-xl shadow-md h-80"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Distribution par catégorie</h2>
        <button className="text-blue-600 text-sm hover:underline focus:outline-none">
          Voir détails
        </button>
      </div>
      <div className="h-60 relative">
        <canvas ref={canvasRef} className="w-full h-full"></canvas>
      </div>
    </motion.div>
  );
};

export default CategoryDistribution;
