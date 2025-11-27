'use client';

import { useState, useRef, useEffect } from 'react';
import { Upload, Download, RotateCcw } from 'lucide-react';

export default function ImageResizerTool() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [resizedImage, setResizedImage] = useState<string | null>(null);
  const [width, setWidth] = useState<number>(800);
  const [height, setHeight] = useState<number>(600);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setOriginalImage(e.target?.result as string);
        setResizedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const resizeImage = () => {
    if (!originalImage) return;

    setIsProcessing(true);
    
    // Simulate processing delay
    setTimeout(() => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        canvas.width = width;
        canvas.height = height;
        
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          setResizedImage(canvas.toDataURL('image/jpeg', 0.9));
        }
        setIsProcessing(false);
      };
      
      img.src = originalImage;
    }, 1000);
  };

  const downloadImage = () => {
    if (!resizedImage) return;
    
    const link = document.createElement('a');
    link.download = `resized-image-${width}x${height}.jpg`;
    link.href = resizedImage;
    link.click();
  };

  const resetTool = () => {
    setOriginalImage(null);
    setResizedImage(null);
    setWidth(800);
    setHeight(600);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  if (!isClient) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-pulse">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Top Banner Ad */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 text-center mb-8">
        <div className="text-gray-500 text-sm mb-2">Advertisement</div>
        <div className="h-24 bg-gray-100 rounded flex items-center justify-center">
          <span className="text-gray-400">Top Banner Ad (970x250)</span>
        </div>
      </div>

      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Image Resizer
        </h1>
        <p className="text-lg text-gray-600">
          Resize your images to any dimension online for free
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Sidebar Ads - Desktop Only */}
        <div className="hidden lg:block space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-4 text-center sticky top-8">
            <div className="text-gray-500 text-sm mb-2">Advertisement</div>
            <div className="h-96 bg-gray-100 rounded flex items-center justify-center">
              <span className="text-gray-400 text-xs">Left Rail Ad<br />(160x600)</span>
            </div>
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
            <div className="text-gray-500 text-sm mb-2">Sponsored</div>
            <div className="h-48 bg-gray-100 rounded flex items-center justify-center">
              <span className="text-gray-400 text-xs">Square Ad<br />(300x250)</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
            {/* Upload Section */}
            {!originalImage ? (
              <div className="text-center py-12">
                <Upload className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Upload an Image
                </h3>
                <p className="text-gray-600 mb-6">
                  Select an image file to resize (JPG, PNG, WebP supported)
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors cursor-pointer inline-block"
                >
                  Choose File
                </label>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Dimensions Controls */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Width (px)
                    </label>
                    <input
                      type="number"
                      value={width}
                      onChange={(e) => setWidth(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      min="1"
                      max="5000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Height (px)
                    </label>
                    <input
                      type="number"
                      value={height}
                      onChange={(e) => setHeight(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      min="1"
                      max="5000"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={resizeImage}
                    disabled={isProcessing}
                    className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4" />
                        Resize Image
                      </>
                    )}
                  </button>
                  <button
                    onClick={resetTool}
                    className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </button>
                </div>

                {/* Results */}
                {resizedImage && (
                  <div className="border-t pt-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">
                      Resized Image ({width} × {height})
                    </h4>
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex-1">
                        <p className="text-sm text-gray-600 mb-2">Original</p>
                        <img
                          src={originalImage}
                          alt="Original"
                          className="w-full h-48 object-contain border border-gray-200 rounded-lg"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-600 mb-2">Resized</p>
                        <img
                          src={resizedImage}
                          alt="Resized"
                          className="w-full h-48 object-contain border border-gray-200 rounded-lg"
                        />
                      </div>
                    </div>
                    <button
                      onClick={downloadImage}
                      className="mt-4 bg-green-600 text-white py-2 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center gap-2 mx-auto"
                    >
                      <Download className="h-4 w-4" />
                      Download Resized Image
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* In-content Ad */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 text-center mb-8">
            <div className="text-gray-500 text-sm mb-2">Advertisement</div>
            <div className="h-24 bg-gray-100 rounded flex items-center justify-center">
              <span className="text-gray-400">Horizontal Ad (728x90)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Ads Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <div className="text-gray-500 text-sm mb-2">Advertisement</div>
          <div className="h-48 bg-gray-100 rounded flex items-center justify-center">
            <span className="text-gray-400">Medium Rectangle (300x250)</span>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <div className="text-gray-500 text-sm mb-2">Advertisement</div>
          <div className="h-48 bg-gray-100 rounded flex items-center justify-center">
            <span className="text-gray-400">Medium Rectangle (300x250)</span>
          </div>
        </div>
      </div>
    </div>
  );
}