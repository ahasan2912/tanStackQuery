import LoadingSpiner from '../components/LoadingSpiner';
import { useQuery } from '@tanstack/react-query';
import { fetchProduct } from '../api/products';
import { useParams } from 'react-router-dom';

const ProductDetails = () => {
    const { id } = useParams();
    const { data: product = [], isLoading, error } = useQuery({
        queryKey: ['products', id],
        queryFn: fetchProduct,
    });

    if (isLoading) {
        return <LoadingSpiner />;
    }

    if (error) {
        return <div>{error?.message}</div>
    }
    return (
        <div className="p-6 bg-white bg-opacity-20 backdrop-blur-lg rounded-lg shadow-xl cursor-pointer">
            <div className="relative flex flex-col items-center">
                <div className='max-w-3xl mx-auto'>
                    <img src={product.thumbnail} alt="iPhone 9" className="w-full rounded-lg mb-4" />
                </div>
                <div className="text-center">
                    <h2 className="text-2xl font-semibold text-white mb-2">{product.title}</h2>
                    <p className="text-sm text-gray-300 mb-4">{product.description}</p>
                    <div className="flex justify-between text-white text-sm">
                        <span className="font-bold">${product.price}</span>
                        <span>⭐ 4.69</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;