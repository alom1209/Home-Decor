import React, { useState } from 'react';
import useProducts from '../hooks/useProducts';
import Card from '../Components/CardProducts.jsx/Card';

const Products = () => {
    const [products]=useProducts();
     const[search,setSearch]=useState('');
     const term=search.trim().toLocaleLowerCase()
     const searchedProducts= term? products.filter(product=>{
      const name = product.name.toLowerCase();
      const words = term.split(" "); 
      return words.every(word => name.includes(word));
    }) : products
     console.log(searchedProducts)
    return (
        <div>
             <div className='flex justify-between items-center py-2'>
                <h2 className='text-xl font-bold
                '>Featured Products <span>({searchedProducts.length})</span></h2>
                <label className="input">
  <input value={search} onChange={(e)=>setSearch(e.target.value)} type="search" placeholder="Search your products" />
</label>
            </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
              {
           searchedProducts.map(product=><Card key={product.id} product={product}></Card>)
          }
        </div>
        </div>
    );
};

export default Products;