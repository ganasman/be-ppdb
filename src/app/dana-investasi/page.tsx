'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X, Maximize2, ZoomIn } from 'lucide-react'

export default function ImageGallery() {
  const [selectedImage, setSelectedImage] = useState(null)

  const images = [
    { id: 1, src: '/images/DIA.png', name: 'DIA' },
    { id: 2, src: '/images/DISMA.png', name: 'DISMA' },
    { id: 3, src: '/images/DISMK.png', name: 'DISMK' },
    { id: 4, src: '/images/DISMP.png', name: 'DISMP' }
  ]

  const openFullscreen = (image) => {
    setSelectedImage(image)
  }

  const closeFullscreen = () => {
    setSelectedImage(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4 tracking-tight">
            Galeri Foto
          </h1>
          <p className="text-purple-200 text-lg">
            Klik foto untuk melihat dalam layar penuh
          </p>
        </div>

        {/* Grid Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-purple-500/50"
            >
              {/* Image Container */}
              <div className="aspect-square bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center p-8 relative">
                <Image
                  src={image.src}
                  alt={image.name}
                  fill
                  className="object-contain p-8"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
              </div>

              {/* Overlay with Button */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end p-6">
                <h3 className="text-white font-semibold text-xl mb-3">
                  {image.name}
                </h3>
                <button
                  onClick={() => openFullscreen(image)}
                  className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full font-medium transition-all duration-200 transform hover:scale-110 shadow-lg"
                >
                  <Maximize2 size={18} />
                  Lihat Full Screen
                </button>
              </div>

              {/* Quick View Icon */}
              <button
                onClick={() => openFullscreen(image)}
                className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-purple-600"
              >
                <ZoomIn className="text-white" size={20} />
              </button>
            </div>
          ))}
        </div>

        {/* Fullscreen Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-300"
            onClick={closeFullscreen}
          >
            {/* Close Button */}
            <button
              onClick={closeFullscreen}
              className="absolute top-6 right-6 bg-white/10 hover:bg-red-600 p-4 rounded-full transition-all duration-200 group z-10"
            >
              <X className="text-white" size={28} />
            </button>

            {/* Image Name */}
            <div className="absolute top-6 left-6 bg-black/50 backdrop-blur-sm px-6 py-3 rounded-full">
              <h2 className="text-white text-2xl font-bold">{selectedImage.name}</h2>
            </div>

            {/* Full Screen Image */}
            <div
              className="max-w-5xl max-h-[90vh] relative w-full h-full animate-in zoom-in duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage.src}
                alt={selectedImage.name}
                fill
                className="object-contain rounded-lg shadow-2xl"
                sizes="90vw"
                quality={100}
                priority
              />
            </div>

            {/* Close instruction */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/50 backdrop-blur-sm px-6 py-3 rounded-full">
              <p className="text-white text-sm">Klik di luar gambar atau tombol ✕ untuk menutup</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}