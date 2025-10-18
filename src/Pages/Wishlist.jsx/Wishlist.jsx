import React, { useEffect, useState } from 'react';
import useProducts from '../../hooks/useProducts';
import { getProducts} from '../../Layout.jsx/addToDB';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';


const Wishlist = () => {
  const[sortOrder,setSortOrder]=useState('none')
    const[products,error,loading]=useProducts();
    const [wishlist,setWishlist]=useState([]);
    useEffect(()=>{
        const storedProducts=getProducts();
        const convertedProducts=storedProducts.map(id=>parseInt(id))
        const wishList=products.filter(p=>convertedProducts.includes(p.id))
        setWishlist(wishList);
    },[products])
   const handleRemove=(id)=>{
    const storedProducts=getProducts();
    let updatedProducts=storedProducts.filter(identity=> identity!==id)
    localStorage.setItem("wishlist",JSON.stringify(updatedProducts))
    setWishlist(prev => prev.filter(p => p.id !== id));
   }
    const sortedItem=(
      ()=>{
      if(sortOrder==='price-asc'){
        return [...wishlist.sort((a,b)=>a.price-b.price)]
      }else if(sortOrder==='price-dsc'){
        return [...wishlist.sort((a,b)=>b.price-a.price)]
      }else{
        return wishlist;
      }
    }
    )();
    const categoryData=wishlist.reduce((acc,item)=>{
      const category=item.category
      if(!acc[category]){
        acc[category]=0;
      }
      acc[category]+=item.price;
      return acc;

    },{});
    const chartData = Object.entries(categoryData).map(([category, totalPrice]) => ({
  category,
  totalPrice
}));

    return (
        <div>
            <div className='py-10'>
                   <ResponsiveContainer width="100%" height={300}>
  <BarChart data={chartData}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="category" />
    <YAxis />
    <Tooltip />
    <Legend />
    <Bar dataKey="totalPrice" fill="#8884d8" name="Total Price ($)" />
  </BarChart>
</ResponsiveContainer>
                 </div>
             <div className='flex justify-between items-center py-2'>
                <h2 className='text-xl font-bold
                '>Total Wishlist:{wishlist.length}</h2>
                <div className="dropdown dropdown-bottom dropdown-center">
  
  <label className='form-control w-full max-w-xs'>
    <select className='select select-bordered' value={sortOrder} onChange={e=>setSortOrder(e.target.value)}>
    <option value='none'>Sort by Price</option>
    <option value='price-asc'>Low-&gt;High</option>
    <option value='price-dsc'>High-&gt;Low</option>
  </select>
  </label>
</div>
                </div>

                <div className='space-y-6'>
                    {
                       wishlist.map(p=> <div key={p.id} className="card card-side bg-base-100 shadow-sm">
  <figure>
    <img
      src={p.image}
      className='h-[100px]'
      alt="Movie" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{p.name}</h2>
    <p>Price:<span className='font-bold'>{p.price}$</span></p>
    <div className="card-actions justify-end">
      <button onClick={()=>handleRemove(p.id)}
  className="btn btn-primary">Remove</button>
    </div>
  </div>
</div>
               )
                    }
                  </div>

               

        </div>
    );
};

export default Wishlist;