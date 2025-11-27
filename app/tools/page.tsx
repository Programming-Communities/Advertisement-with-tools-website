import Link from 'next/link';
import { Minimize2, Expand, Crop, Palette, Download } from 'lucide-react';

const tools = [
  {
    name: 'Image Resizer',
    description: 'Resize images to any dimension while maintaining quality',
    icon: Expand,
    href: '/tools/image-tools/image-resizer',
    color: 'bg-blue-500'
  },
  {
    name: 'Image Compressor',
    description: 'Compress images to reduce file size without visible quality loss',
    icon: Minimize2,
    href: '/tools/image-tools/image-compressor',
    color: 'bg-green-500'
  },
  {
    name: 'Image Cropper',
    description: 'Crop images to remove unwanted areas or focus on specific parts',
    icon: Crop,
    href: '/tools/image-tools/image-cropper',
    color: 'bg-purple-500'
  },
  {
    name: 'Background Remover',
    description: 'Remove background from images automatically',
    icon: Palette,
    href: '/tools/image-tools/background-remover',
    color: 'bg-red-500'
  },
  {
    name: 'Format Converter',
    description: 'Convert images between JPG, PNG, WebP, and more formats',
    icon: Download,
    href: '/tools/image-tools/format-converter',
    color: 'bg-orange-500'
  },
];

export default function ImageToolsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Top Ad */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center mb-8">
          <div className="text-gray-500 text-sm mb-2">Advertisement</div>
          <div className="h-24 bg-gray-100 rounded flex items-center justify-center">
            <span className="text-gray-400">Horizontal Ad (728x90)</span>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Image Tools
          </h1>
          <p className="text-lg text-gray-600">
            Process and optimize your images with our free online tools
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {tools.map((tool) => (
            <Link
              key={tool.name}
              href={tool.href}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-center mb-4">
                <div className={`p-2 rounded-lg ${tool.color} mr-4`}>
                  <tool.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {tool.name}
                </h3>
              </div>
              <p className="text-gray-600 text-sm">
                {tool.description}
              </p>
            </Link>
          ))}
        </div>

        {/* Middle Ad */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 text-center mb-8">
          <div className="text-gray-500 text-sm mb-2">Sponsored</div>
          <div className="h-32 bg-gray-100 rounded flex items-center justify-center">
            <span className="text-gray-400">Sponsor Ad (468x60)</span>
          </div>
        </div>

        {/* Additional Tools Info */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Why Use Our Image Tools?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
            <div className="text-center">
              <div className="text-2xl mb-2">🚀</div>
              <p>Fast processing in your browser</p>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-2">🔒</div>
              <p>100% secure - files never leave your computer</p>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-2">💯</div>
              <p>Completely free with no watermarks</p>
            </div>
          </div>
        </div>

        {/* Bottom Ads */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
    </div>
  );
}