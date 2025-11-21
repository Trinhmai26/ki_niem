import React, { useState } from 'react';
import { Heart, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface Photo {
  id: number;
  src: string;
  alt: string;
  caption?: string;
}

const PhotoAlbum: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  const photos: Photo[] = [
    { id: 1, src: "/album/z7244816647159_1ab9af230fdc2514e50422daa249f954.jpg", alt: "Kỷ niệm 1" },
    { id: 2, src: "/album/z7244816657021_ecbd332a7b0c2338628189a4ca910158.jpg", alt: "Kỷ niệm 2" },
    { id: 3, src: "/album/z7244816662459_c0dd1e6dba6c93f85ca4e9ae11bd5c9d.jpg", alt: "Kỷ niệm 3" },
    { id: 4, src: "/album/z7244816663863_8250cad788df7313ce33c14ac02a7fbb.jpg", alt: "Kỷ niệm 4" },
    { id: 5, src: "/album/z7244816673963_a1690356e7019aefb45f61d8eb6e19e0.jpg", alt: "Kỷ niệm 5" },
    { id: 6, src: "/album/z7244817036197_1a24ff149dbdcf999c14dd247ceedd45.jpg", alt: "Kỷ niệm 6" },
    { id: 7, src: "/album/z7244817047176_5a35565b2b916cec78a2404b4b69595a.jpg", alt: "Kỷ niệm 7" },
    { id: 8, src: "/album/z7244817047345_ce37a21873af536bd952bc48d055276e.jpg", alt: "Kỷ niệm 8" },
    { id: 9, src: "/album/z7244817055249_8915d7e179831cb34e7d072d82299ac1.jpg", alt: "Kỷ niệm 9" },
    { id: 10, src: "/album/z7244817061401_c37a07c1eebfc174f184c4cd73feb925.jpg", alt: "Kỷ niệm 10" },
    { id: 11, src: "/album/z7244817062965_05a67ed16b6cf291874d501cadc2d6ef.jpg", alt: "Kỷ niệm 11" },
    { id: 12, src: "/album/z7244817073628_f15a917cd78b5ea35bd641ba67f12a47.jpg", alt: "Kỷ niệm 12" },
    { id: 13, src: "/album/z7244817075213_7fff14e33154279e9a1838451d3f0b3c.jpg", alt: "Kỷ niệm 13" },
    { id: 14, src: "/album/z7244817088735_a8357ad20d8f29a8443bf46d6660d365.jpg", alt: "Kỷ niệm 14" },
    { id: 15, src: "/album/z7244817090068_892f4a40a636f09744f2a50e3bb1c5da.jpg", alt: "Kỷ niệm 15" },
    { id: 16, src: "/album/z7244817096567_ce7d3c16266ef63963b396965b291896.jpg", alt: "Kỷ niệm 16" },
    { id: 17, src: "/album/z7244817106962_9c4550330e1915fc559c1ca893d0beff.jpg", alt: "Kỷ niệm 17" },
    { id: 18, src: "/album/z7244817108859_4807e1740ed48792856ee7b3bef3c6f3.jpg", alt: "Kỷ niệm 18" },
    { id: 19, src: "/album/z7244817123479_f6184ec2362181d8fa5582c294a62494.jpg", alt: "Kỷ niệm 19" },
    { id: 20, src: "/album/z7244817124267_ea644ac9ca81706987f0b2a82bcff3be.jpg", alt: "Kỷ niệm 20" }
  ];

  const openLightbox = (photoId: number) => {
    setSelectedPhoto(photoId);
  };

  const closeLightbox = () => {
    setSelectedPhoto(null);
  };

  const nextPhoto = () => {
    if (selectedPhoto !== null) {
      const currentIndex = photos.findIndex(p => p.id === selectedPhoto);
      const nextIndex = (currentIndex + 1) % photos.length;
      setSelectedPhoto(photos[nextIndex].id);
    }
  };

  const prevPhoto = () => {
    if (selectedPhoto !== null) {
      const currentIndex = photos.findIndex(p => p.id === selectedPhoto);
      const prevIndex = currentIndex === 0 ? photos.length - 1 : currentIndex - 1;
      setSelectedPhoto(photos[prevIndex].id);
    }
  };

  const selectedPhotoData = photos.find(p => p.id === selectedPhoto);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-poppins">
            Album ký ức
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Những khoảnh khắc đẹp nhất của chúng ta được em lưu giữ trong ống kính và trái tim
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-pink-600 mx-auto rounded-full mt-4"></div>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="group relative overflow-hidden rounded-xl cursor-pointer transform transition-all duration-300 hover:-translate-y-2 hover:shadow-pink-md"
              onClick={() => openLightbox(photo.id)}
            >
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-pink-500 bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <Heart 
                    className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300" 
                    fill="currentColor" 
                  />
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedPhoto && selectedPhotoData && (
          <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              {/* Close button */}
              <button
                onClick={closeLightbox}
                className="absolute -top-12 right-0 text-white hover:text-pink-300 transition-colors duration-200"
              >
                <X className="w-8 h-8" />
              </button>

              {/* Navigation buttons */}
              <button
                onClick={prevPhoto}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-pink-300 transition-colors duration-200 bg-black bg-opacity-30 rounded-full p-2"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={nextPhoto}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-pink-300 transition-colors duration-200 bg-black bg-opacity-30 rounded-full p-2"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Photo */}
              <img
                src={selectedPhotoData.src}
                alt={selectedPhotoData.alt}
                className="max-w-full max-h-full object-contain rounded-lg"
              />


            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PhotoAlbum;