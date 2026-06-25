import React from 'react'
import {useParams} from 'react-router-dom'
import {products} from '../data/productData';

export default function ProductDetails() {
    const {id} = useParams();
    const product = products.find((p)=>(p._id==id));
  return (
    <>
    <h1>{product.name}</h1>
    <img src={product.image} alt={product.name} height={100} width={100}/>
    <h1>Price: {product.price}</h1>
    <h1>Description: {product.description}</h1>
    <button>Add to cart</button>
    </>
    
  )
}
