import React from 'react';
import { fetchProducts } from '../api/products';
import { useQuery } from '@tanstack/react-query';
import LoadingSpiner from './LoadingSpiner';
import ProductCard from './ProductCard';

const Products = () => {
    const { data: products = [], isLoading, error } = useQuery({
        queryKey: ['products'],
        queryFn: fetchProducts,
        retry: false,
        // staleTime: 5000,
        // refetchInterval: 5000,
    });

    if (isLoading) {
        return <LoadingSpiner />;
    }

    if (error) {
        return <div>{error?.message}</div>
    }
    return (
        <div className="grid grid-cols-5 gap-2 h-screen">
            {
                products && products.map(product => <ProductCard key={product.id} product={product} />)
            }
        </div>
    );
};

export default Products;