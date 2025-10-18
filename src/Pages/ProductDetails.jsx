import React from 'react';
import { useParams } from 'react-router';
import useProducts from '../hooks/useProducts';
import { addToDB } from '../Layout.jsx/addToDB';
import { toast } from 'react-toastify';

const ProductDetails = () => {
    const {id}=useParams()
    const[products,error,loading]=useProducts();
    const product=products.find(p=> p.id===Number(id))
    if(loading) return <span className="loading loading-infinity loading-xl"></span>
    if(error) return <p className="text-center text-red-500">Failed to load the product</p>
    if(!product) return <p className="text-center">Product not found</p>
   const{name,image,price,category,material,dimensions,stock,description}=product;
   const handleWishlist=(id)=>{
    addToDB(id);
   
   
   }
    return (
        <div className="max-w-6xl mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white shadow-md rounded-2xl p-6">

        {/* 🖼️ Product Image */}
        <div className="flex justify-center items-center">
          <img
            src={image}
            alt={name}
            className="rounded-xl shadow-lg w-full h-auto object-cover"
          />
        </div>

        {/* 📝 Product Info */}
        <div className="flex flex-col justify-center space-y-4">
          <h1 className="text-3xl font-bold text-gray-800">{name}</h1>
          <p className="text-gray-600">{description}</p>

          <div className="space-y-2 text-gray-700">
            <p><span className="font-semibold">Category:</span> {category}</p>
            <p><span className="font-semibold">Material:</span> {material}</p>
            <p><span className="font-semibold">Dimensions:</span> {dimensions}</p>
            <p>
              <span className="font-semibold">Availability:</span>{" "}
              {stock ? (
                <span className="text-green-600 font-medium">In Stock</span>
              ) : (
                <span className="text-red-600 font-medium">Out of Stock</span>
              )}
            </p>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <p className="text-2xl font-bold text-[#23BE0A]">${price}</p>
            <button onClick={()=>handleWishlist(product.id)} className="px-6 py-2 bg-[#23BE0A] text-white font-semibold rounded-lg hover:bg-[#1a9007] transition">
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
    );
};

export default ProductDetails;