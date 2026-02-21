import { FaMapMarkerAlt } from 'react-icons/fa';

const categories = ['Restaurants', 'Groceries', 'Flowers & Chocolates', 'Pharmacy'];

const LocationAndFilters = () => {
    return (
        <div className="flex flex-wrap shadow-md container mx-auto mb-3 justify-center md:justify-evenly items-center py-4">
            {/* Location */}
            <div className="flex items-center space-x-2">
                <div className="bg-red-100 p-2 rounded-full">
                    <FaMapMarkerAlt className="text-red-500" />
                </div>
                <p className="text-sm font-semibold text-gray-800 truncate max-w-[160px]">
                    9R5C+4X4, O.R. Nizam Rd, Chit...
                </p>
            </div>

            {/* Category Filters */}
            <div className='hidden md:block'>
                <div className="flex flex-wrap gap-2 mt-2  sm:mt-0">
                    {categories.map((category, index) => (
                        <button
                            key={index}
                            className="bg-gray-100 cursor-pointer hover:bg-gray-200 text-sm font-semibold px-3 py-1 rounded-full"
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LocationAndFilters;
