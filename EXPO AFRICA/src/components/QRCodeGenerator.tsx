import React from 'react';
import { QrCode, Share2 } from 'lucide-react';

interface QRCodeGeneratorProps {
  url: string;
  onShare: () => void;
}

export const QRCodeGenerator: React.FC<QRCodeGeneratorProps> = ({ url, onShare }) => {
  // Génération d'un QR code simple avec une API publique
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`;

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-amber-200 text-center">
      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center justify-center space-x-2">
        <QrCode className="w-5 h-5" />
        <span>Partager l'inscription</span>
      </h3>
      
      <div className="bg-white p-4 rounded-xl inline-block mb-4">
        <img 
          src={qrCodeUrl} 
          alt="QR Code pour l'inscription" 
          className="w-48 h-48 mx-auto"
        />
      </div>
      
      <p className="text-sm text-gray-600 mb-4">
        Scannez ce QR code pour accéder au formulaire d'inscription
      </p>
      
      <button
        onClick={onShare}
        className="flex items-center space-x-2 mx-auto px-4 py-2 bg-gradient-to-r from-amber-500 to-emerald-500 text-white rounded-lg hover:from-amber-600 hover:to-emerald-600 transition-all"
      >
        <Share2 className="w-4 h-4" />
        <span>Partager le lien</span>
      </button>
    </div>
  );
};