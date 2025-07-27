import React from 'react';
import { X, FileText, Music, Image, File } from 'lucide-react';

interface FilePreviewProps {
  files: File[];
  onRemove: (index: number) => void;
  maxSize?: number; // en MB
}

export const FilePreview: React.FC<FilePreviewProps> = ({ files, onRemove, maxSize = 10 }) => {
  const getFileIcon = (file: File) => {
    if (file.type.startsWith('image/')) return <Image className="w-4 h-4" />;
    if (file.type.startsWith('audio/')) return <Music className="w-4 h-4" />;
    if (file.type === 'application/pdf') return <FileText className="w-4 h-4" />;
    return <File className="w-4 h-4" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const isFileTooLarge = (file: File) => {
    return file.size > maxSize * 1024 * 1024;
  };

  if (files.length === 0) return null;

  return (
    <div className="mt-4 space-y-2">
      <p className="text-sm font-medium text-gray-700">Fichiers sélectionnés:</p>
      {files.map((file, index) => (
        <div 
          key={index} 
          className={`flex items-center justify-between p-3 rounded-lg border ${
            isFileTooLarge(file) ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'
          }`}
        >
          <div className="flex items-center space-x-3">
            {getFileIcon(file)}
            <div>
              <p className={`text-sm font-medium ${isFileTooLarge(file) ? 'text-red-700' : 'text-gray-700'}`}>
                {file.name}
              </p>
              <p className={`text-xs ${isFileTooLarge(file) ? 'text-red-500' : 'text-gray-500'}`}>
                {formatFileSize(file.size)}
                {isFileTooLarge(file) && ` - Trop volumineux (max ${maxSize}MB)`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="text-red-500 hover:text-red-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};