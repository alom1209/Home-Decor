import React from 'react';
import { Link } from 'react-router';
import Card from '../Components/CardProducts.jsx/Card';
import useProducts from '../hooks/useProducts';


const Home = () => {
    const [products,error,loading]= useProducts();
    const featuredProducts=products.slice(0,6)
    return (
        <div>
            <div className='flex justify-between items-center py-2'>
                <h2 className='text-xl font-bold
                '>Featured Products</h2>
                <Link to="/products" className='btn btn-primary'>Explore More</Link>
            </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
              {
            featuredProducts.map(product=><Card key={product.id} product={product}></Card>)
          }
        </div>
        </div>
    );
};

export default Home;