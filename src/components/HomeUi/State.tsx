import { FaTags, FaShippingFast, FaDollarSign, FaThLarge, FaUndo } from 'react-icons/fa';

const features = [
    {
        icon: <FaTags className="text-green-500 text-3xl" />,
        title: 'Best prices & offers',
        subtitle: 'Orders $50 or more',
    },
    {
        icon: <FaShippingFast className="text-yellow-500 text-3xl" />,
        title: 'Free delivery',
        subtitle: '24/7 amazing services',
    },
    {
        icon: <FaDollarSign className="text-green-500 text-3xl" />,
        title: 'Great daily deal',
        subtitle: 'When you sign up',
    },
    {
        icon: <FaThLarge className="text-green-500 text-3xl" />,
        title: 'Wide assortment',
        subtitle: 'Mega Discounts',
    },
    {
        icon: <FaUndo className="text-green-500 text-3xl" />,
        title: 'Easy returns',
        subtitle: 'Within 30 days',
    },
];

const FeatureCard = () => {
    return (
        <div className=" max-w-[98%] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 ">
            {features.map((feature, idx) => (
                <div
                    key={idx}
                    className="flex items-center gap-3 bg-gray-100 rounded-lg shadow-sm p-4"
                >
                    {feature.icon}
                    <div>
                        <h4 className="text-sm font-semibold text-gray-800">{feature.title}</h4>
                        <p className="text-xs text-gray-500">{feature.subtitle}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default FeatureCard;
