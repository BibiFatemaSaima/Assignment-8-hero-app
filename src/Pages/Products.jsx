import React from 'react';
import useProducts from '../hooks/useProducts';

const Products = () => {

    const { products } = useProducts('products')
    console.log(products);
    
  return <div>Products:{products.length}</div>
    
};

export default Products;