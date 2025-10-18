import React from 'react';
import { Link } from 'react-router';

const Card = ({product}) => {
    const{id,name,image,price,category,material,dimensions,stock,description}=product;
    return (
       <div className="card bg-base-100  shadow-sm hover:scale-103 transition ease-in-out">
  <figure className='h-48 overflow-hidden'>
    <img className='w-full object-cover'
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{name}</h2>
    <p className='font-medium text-[#627382]'>{
description}</p>
<p>Price:<span className='font-semibold'>{price}$</span></p>
<p>Category:<span className='font-semibold'>{category}</span></p>
    <div className="card-actions justify-end">
      <Link to={`/productdetails/${id}`} className="btn btn-primary">View Details</Link>
    </div>
  </div>
</div>
    );
};

export default Card;