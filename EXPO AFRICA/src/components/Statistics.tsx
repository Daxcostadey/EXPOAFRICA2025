import React from 'react';
import { Users, Palette, Music, Camera, Eye, UserPlus } from 'lucide-react';

interface StatisticsProps {
  stats: {
    total: number;
    stylistes: number;
    artistes: number;
    mannequins: number;
    visiteurs: number;
  };
}

export const Statistics: React.FC<StatisticsProps> = ({ stats }) => {
  const statItems = [
    { label: 'Total', value: stats.total, icon: Users, color: 'from-blue-500 to-blue-600' },
    { label: 'Stylistes', value: stats.stylistes, icon: Palette, color: 'from-purple-500 to-purple-600' },
    { label: 'Artistes', value: stats.artistes, icon: Music, color: 'from-green-500 to-green-600' },
    { label: 'Mannequins', value: stats.mannequins, icon: Camera, color: 'from-pink-500 to-pink-600' },
    { label: 'Visiteurs', value: stats.visiteurs, icon: Eye, color: 'from-amber-500 to-amber-600' },
  ];

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-amber-200">
      <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center space-x-2">
        <UserPlus className="w-5 h-5" />
        <span>Statistiques d'inscription</span>
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {statItems.map((item, index) => (
          <div key={index} className="text-center">
            <div className={`w-12 h-12 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center mx-auto mb-2`}>
              <item.icon className="w-6 h-6 text-white" />
            </div>
            <p className="text-2xl font-bold text-gray-800">{item.value}</p>
            <p className="text-xs text-gray-600">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};