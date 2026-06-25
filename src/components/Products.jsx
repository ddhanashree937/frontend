import React from 'react'
import { products } from '../data/productData'
import {Link} from 'react-router-dom'


export default function Products() {
  return (
   <>
   <h1>Products</h1>
   <div>
    {products.map((item)=>(
        <Link to={`/product/${item._id}`}>
        <div>
            <img src={item.image} alt={item.name}/>
            <h2>{item.name}</h2>
        </div>
        </Link>
    ))}
    
   </div>
   

   </>
  )
}
