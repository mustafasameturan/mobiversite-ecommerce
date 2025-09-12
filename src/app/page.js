'use client';

import Button from '@/components/ui/Button';
import ProductCard from '@/components/products/ProductCard';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { handleGetFeaturedProducts } from '@/app/products/client-actions';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const slides = [
    {
      id: 1,
      title: "Summer Sale",
      subtitle: "Up to 50% off on selected items",
      image: "/images/banner1.png",
      showButton: true
    },
    {
      id: 2,
      title: "New Arrivals",
      subtitle: "Latest tech gadgets just landed",
      image: "/images/banner2.png",
      showButton: true
    },
    {
      id: 3,
      title: "Premium Accessories",
      subtitle: "Complete your style with our collection",
      image: "/images/banner3.png",
      showButton: true
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      setLoading(true);
      const result = await handleGetFeaturedProducts();
      if (result.success) {
        setFeaturedProducts(result.products);
      }
      setLoading(false);
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <div className="min-h-screen">
      <section className="relative h-[400px] md:h-[500px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-transform duration-500 ease-in-out ${
              index === currentSlide ? 'translate-x-0' : 
              index < currentSlide ? '-translate-x-full' : 'translate-x-full'
            }`}
          >
            <div 
              className="relative w-full h-full flex items-center justify-center bg-gray-200"
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            >
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="relative z-10 text-center text-white p-6 max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">{slide.title}</h2>
                <p className="text-lg md:text-xl mb-8 opacity-90">{slide.subtitle}</p>
                {slide.showButton && (
                  <Link href="/products">
                    <Button 
                      variant="primary" 
                      size="lg" 
                      className="font-semibold px-8 py-3"
                    >
                      Shop Now
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
        
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                index === currentSlide ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors flex items-center justify-center"
        >
          <span className="material-symbols-outlined text-xl leading-none">chevron_left</span>
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors flex items-center justify-center"
        >
          <span className="material-symbols-outlined text-xl leading-none">chevron_right</span>
        </button>
      </section>

      {/* Featured Products Section */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our handpicked selection of the most popular and trending products
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {loading ? (
              Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="animate-pulse bg-white p-4 rounded-lg shadow-sm">
                  <div className="bg-gray-200 aspect-square rounded-lg mb-4"></div>
                  <div className="bg-gray-200 h-4 rounded mb-2"></div>
                  <div className="bg-gray-200 h-4 rounded w-3/4 mb-2"></div>
                  <div className="bg-gray-200 h-6 rounded w-1/2 mb-2"></div>
                  <div className="flex justify-between items-center">
                    <div className="bg-gray-200 h-5 rounded w-1/3"></div>
                    <div className="bg-gray-200 h-8 rounded w-20"></div>
                  </div>
                </div>
              ))
            ) : featuredProducts.length > 0 ? (
              featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full text-center py-8">
                <p className="text-gray-500">No featured products available</p>
              </div>
            )}
          </div>

          <div className="text-center mt-12">
            <Link href="/products">
              <Button 
                variant="outline" 
                size="lg" 
                className="font-semibold px-8"
              >
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}