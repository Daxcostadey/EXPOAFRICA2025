import React, { useState } from 'react';
import { Upload, Image as ImageIcon, X, Check, AlertCircle } from 'lucide-react';

interface ImageUploaderProps {
  onImageUploaded: (url: string) => void;
  currentImage?: string;
  label: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ 
  onImageUploaded, 
  currentImage, 
  label 
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const uploadToImgur = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch('https://api.imgur.com/3/image', {
      method: 'POST',
      headers: {
        'Authorization': 'Client-ID 546c25a59c58ad7', // Client ID public Imgur
      },
      body: formData
    });

    if (!response.ok) {
      throw new Error('Erreur lors de l\'upload');
    }

    const data = await response.json();
    return data.data.link;
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Vérifier le type de fichier
    if (!file.type.startsWith('image/')) {
      setUploadError('Veuillez sélectionner une image');
      return;
    }

    // Vérifier la taille (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setUploadError('L\'image doit faire moins de 10MB');
      return;
    }

    setIsUploading(true);
    setUploadError(null);
    setUploadSuccess(false);

    try {
      const imageUrl = await uploadToImgur(file);
      onImageUploaded(imageUrl);
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 3000);
    } catch (error) {
      setUploadError('Erreur lors de l\'upload. Réessayez.');
      console.error('Upload error:', error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      
      {/* Image actuelle */}
      {currentImage && (
        <div className="mb-3">
          <img 
            src={currentImage} 
            alt={label} 
            className="w-full h-32 object-cover rounded-lg border border-gray-200"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
      )}

      {/* Zone d'upload */}
      <div className="relative">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          disabled={isUploading}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
        />
        
        <div className={`
          border-2 border-dashed rounded-lg p-6 text-center transition-colors
          ${isUploading ? 'border-blue-300 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}
        `}>
          {isUploading ? (
            <div className="flex flex-col items-center space-y-2">
              <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-sm text-blue-600">Upload en cours...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-2">
              <Upload className="w-8 h-8 text-gray-400" />
              <p className="text-sm text-gray-600">
                Cliquez pour uploader une image JPG/PNG
              </p>
              <p className="text-xs text-gray-500">
                Max 10MB - Format JPG, PNG, GIF
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Messages de statut */}
      {uploadError && (
        <div className="mt-3 flex items-center space-x-2 text-red-600">
          <AlertCircle className="w-4 h-4" />
          <span className="text-sm">{uploadError}</span>
        </div>
      )}

      {uploadSuccess && (
        <div className="mt-3 flex items-center space-x-2 text-green-600">
          <Check className="w-4 h-4" />
          <span className="text-sm">Image uploadée avec succès !</span>
        </div>
      )}

      {/* URL manuelle */}
      <div className="mt-4">
        <label className="block text-xs font-medium text-gray-600 mb-1">
          Ou collez une URL d'image :
        </label>
        <input
          type="url"
          placeholder="https://exemple.com/image.jpg"
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          onBlur={(e) => {
            if (e.target.value.trim()) {
              onImageUploaded(e.target.value.trim());
              e.target.value = '';
            }
          }}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              const target = e.target as HTMLInputElement;
              if (target.value.trim()) {
                onImageUploaded(target.value.trim());
                target.value = '';
              }
            }
          }}
        />
      </div>
    </div>
  );
};