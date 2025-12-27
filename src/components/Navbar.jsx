import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="bg-blue-500 p-4 shadow-md">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="text-white text-2xl font-bold">
                    MyApp
                </Link>

                {/* Navbar Links */}
                <div className="hidden md:flex space-x-6">
                    <Link to="/" className="text-white hover:text-gray-300">
                        Home
                    </Link>
                    <Link to="/product" className="text-white hover:text-gray-300">
                        Product
                    </Link>
                    <Link to="/add-product" className="text-white hover:text-gray-300">
                        Add Product
                    </Link>
                </div>

                {/* Mobile Menu */}
                <div className="md:hidden">
                    <button className="text-white">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
