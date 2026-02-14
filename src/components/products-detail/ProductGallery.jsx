import { useState } from "react";

const ProductGallery = ({ product }) => {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="space-y-3 mb-8 lg:mr-8">
      {/* عکس اصلی */}
      <div className="w-full max-w-[420px] aspect-square rounded-xl overflow-hidden shadow-md mx-auto">
        <img
          src={product.gallery[selectedImage]}
          alt={product.name}
          className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* تصاویر کوچک */}
      <div className="grid grid-cols-3 gap-2 max-w-[330px] mx-auto mt-5 justify-items-center">
        {product.gallery.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(index)}
            className={`aspect-square rounded-lg overflow-hidden border-2 transition-all duration-300 hover:scale-105 ${
              selectedImage === index
                ? "border-[#CB1B1B] shadow-lg"
                : "border-gray-200"
            }`}
          >
            <img
              src={image}
              alt={`${product.name} - ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductGallery;
