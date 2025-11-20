import React, { useRef } from 'react';
import { UploadedImage } from '../types';
import { processFile } from '../utils/imageUtils';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  label: string;
  subLabel: string;
  image: UploadedImage | null;
  onImageUpload: (image: UploadedImage | null) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ label, subLabel, image, onImageUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const processed = await processFile(file);
        onImageUpload(processed);
      } catch (e) {
        console.error("Error processing file", e);
        alert("Failed to process image. Please try another file.");
      }
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onImageUpload(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col w-full group">
      <div 
        onClick={triggerUpload}
        className={`
          relative h-80 w-full rounded-2xl border-2 border-dashed transition-all duration-300 cursor-pointer overflow-hidden
          flex flex-col items-center justify-center text-center p-6
          ${image 
            ? 'border-transparent shadow-lg' 
            : 'border-gray-200 hover:border-gray-400 bg-gray-50 hover:bg-gray-100'
          }
        `}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/jpeg, image/png, image/webp"
          className="hidden"
        />

        {image ? (
          <>
            <img 
              src={image.previewUrl} 
              alt={label} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
            <button
              onClick={handleRemove}
              className="absolute top-4 right-4 p-2 bg-white/90 rounded-full shadow-sm hover:bg-white text-gray-700 transition-all"
              aria-label="Remove image"
            >
              <X size={18} />
            </button>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
              <p className="text-white font-serif text-lg">{label}</p>
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <div className="w-16 h-16 mx-auto bg-white rounded-full shadow-sm flex items-center justify-center text-gray-400">
              <ImageIcon size={32} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900 font-serif">{label}</h3>
              <p className="text-sm text-gray-500 mt-1">{subLabel}</p>
            </div>
            <div className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-600 shadow-sm group-hover:shadow hover:text-gray-900 transition-all inline-flex items-center gap-2">
              <Upload size={14} />
              <span>Select Photo</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUploader;