import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { fetchProducts } from "../api/products";
import LoadingSpiner from "../components/LoadingSpiner";
import baseUrl from "../utils/axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const AddProducts = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        rating: '',
        thumbnail: '',
    });

    // useQuery
    const { data: products = [], isLoading } = useQuery({
        queryKey: ['products'],
        queryFn: fetchProducts,
        retry: false,
    });

    // useMutation
    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: async (newProduct) => await baseUrl.post(`/products`, newProduct),
        onSuccess: () => {
            queryClient.invalidateQueries(['products']);
        }
    })
    const navigate = useNavigate();

    if (isLoading) {
        return <LoadingSpiner />
    }

    const maxId = products.length ? Math.max(...products.map(product => parseInt(product.id))) : 0;

    // Handle form data change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        const productInfo = {
            ...formData,
            id: String(maxId + 1),
        }

        const response = await mutation.mutateAsync(productInfo);
        if (response) {
            toast.success('Successfully toasted!');
            navigate("/product");
        }

        // reset
        setFormData({
            title: '',
            description: '',
            price: '',
            rating: '',
            thumbnail: '',
        });
    };
    return (
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-xl mt-20">
            <h2 className="text-2xl font-bold text-center mb-6">Add New Product</h2>
            <form onSubmit={handleSubmit}>
                {/* Title Input */}
                <div className="mb-4">
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter product title"
                        required
                    />
                </div>

                {/* Description Input */}
                <div className="mb-4">
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter product description"
                        rows="4"
                        required
                    />
                </div>

                {/* Price Input */}
                <div className="mb-4">
                    <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price ($)</label>
                    <input
                        type="number"
                        id="price"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter product price"
                        required
                    />
                </div>

                {/* Rating Input */}
                <div className="mb-4">
                    <label htmlFor="rating" className="block text-sm font-medium text-gray-700">Rating</label>
                    <input
                        type="number"
                        id="rating"
                        name="rating"
                        value={formData.rating}
                        onChange={handleChange}
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter product rating"
                        step="0.1"
                        min="0"
                        max="5"
                        required
                    />
                </div>

                {/* Thumbnail Input */}
                <div className="mb-6">
                    <label htmlFor="thumbnail" className="block text-sm font-medium text-gray-700">Thumbnail URL</label>
                    <input
                        type="url"
                        id="thumbnail"
                        name="thumbnail"
                        value={formData.thumbnail}
                        onChange={handleChange}
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter product image URL"
                        required
                    />
                </div>

                {/* Submit Button */}
                <div className="flex justify-center">
                    <button
                        type="submit"
                        className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        Add Product
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddProducts;