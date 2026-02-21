
import { FaLaptop, FaShoppingBag, FaTag, FaTools } from "react-icons/fa";

export const cartData = [
    {
        id: 1,
        name: "Organic Apple",
        price: 20,
        quantity: 1,
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/15-min-1.jpg",
    },
    {
        id: 2,
        name: "Fresh Orange",
        price: 35,
        quantity: 2,
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/14-min.jpg",
    },
]


export const categories = [
    {
        id: 1,
        name: "Electronics",
        path: "/categories/electronics",
        icon: <FaLaptop />,
        subcategories: [
            {
                name: "Laptops",
                path: "/categories/electronics/laptops",
                subcategories: [
                    {
                        name: "Gaming Laptops",
                        path: "/categories/electronics/laptops/gaming",
                    },
                    {
                        name: "Ultrabooks",
                        path: "/categories/electronics/laptops/ultrabooks",
                    },
                ],
            },
            {
                name: "Smartphones",
                path: "/categories/electronics/smartphones",
            },
            {
                name: "Tablets",
                path: "/categories/electronics/tablets",
            },
            {
                name: "Headphones",
                path: "/categories/electronics/headphones",
            },
            {
                name: "Cameras",
                path: "/categories/electronics/cameras",
            },
        ],
    },
    {
        id: 2,
        name: "Fashion",
        path: "/categories/fashion",
        icon: <FaShoppingBag />,
        subcategories: [
            {
                name: "Men",
                path: "/categories/fashion/men",
                subcategories: [
                    { name: "Shirts", path: "/categories/fashion/men/shirts" },
                    { name: "Trousers", path: "/categories/fashion/men/trousers" },
                ],
            },
            {
                name: "Women",
                path: "/categories/fashion/women",
            },
            {
                name: "Kids",
                path: "/categories/fashion/kids",
            },
            {
                name: "Accessories",
                path: "/categories/fashion/accessories",
            },
        ],
    },
    {
        id: 3,
        name: "Home & Kitchen",
        path: "/categories/home-kitchen",
        icon: <FaTools />,
        subcategories: [
            {
                name: "Furniture",
                path: "/categories/home-kitchen/furniture",
            },
            {
                name: "Appliances",
                path: "/categories/home-kitchen/appliances",
            },
            {
                name: "Cookware",
                path: "/categories/home-kitchen/cookware",
                subcategories: [
                    { name: "Non-Stick", path: "/categories/home-kitchen/cookware/non-stick" },
                    { name: "Stainless Steel", path: "/categories/home-kitchen/cookware/stainless" },
                ],
            },
            {
                name: "Bedding",
                path: "/categories/home-kitchen/bedding",
            },
        ],
    },
    {
        id: 4,
        name: "Beauty",
        path: "/categories/beauty",
        icon: <FaTag />,
        subcategories: [
            {
                name: "Makeup",
                path: "/categories/beauty/makeup",
            },
            {
                name: "Skincare",
                path: "/categories/beauty/skincare",
                subcategories: [
                    { name: "Moisturizers", path: "/categories/beauty/skincare/moisturizers" },
                    { name: "Cleansers", path: "/categories/beauty/skincare/cleansers" },
                ],
            },
            {
                name: "Haircare",
                path: "/categories/beauty/haircare",
            },
            {
                name: "Fragrance",
                path: "/categories/beauty/fragrance",
            },
        ],
    },
];





export const homeCategory = [
    { name: "Grocery", items: 20, icon: "🛒", active: true },
    { name: "Foods & Drinks", items: 6, icon: "🥗", active: false },
    { name: "Office Elements", items: 8, icon: "📒", active: false },
    { name: "Home Appliance", items: 6, icon: "🔧", active: false },
    { name: "Beauty Products", items: 8, icon: "💄", active: false },
    { name: "Home Furnishings", items: 7, icon: "🛋", active: false },

    // Newly added based on image
    { name: "Restaurants", items: 10, icon: "🍽️", active: false },
    { name: "Flowers & Chocolates", items: 5, icon: "💐", active: false },
    { name: "Pharmacy", items: 9, icon: "💊", active: false },
    { name: "Health & Beauty", items: 12, icon: "🧴", active: false },
    { name: "Electronics", items: 15, icon: "📱", active: false },
    { name: "Toys, Kids & Baby", items: 10, icon: "🧸", active: false },
    { name: "Pets", items: 4, icon: "🐶", active: false },
    { name: "Home & Garden", items: 11, icon: "🌼", active: false },
    { name: "Books & Stationery", items: 6, icon: "📚", active: false },
    { name: "Home Decor", items: 8, icon: "🖼️", active: false },
    { name: "Sports & Outdoors", items: 9, icon: "🏀", active: false },
    { name: "Clothes & Accessories", items: 14, icon: "👗", active: false },
    { name: "Fashion", items: 13, icon: "🕶️", active: false },
];




export const products = [
    {
        id: 1,
        name: "Organic Apple",
        description: "Fresh and organic apples from local farms.",
        currentPrice: 2.99,
        previousPrice: 3.99,
        category: "Grocery",
        feature: "on-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/08/1-min-300x300.jpg",
    },
    {
        id: 2,
        name: "Whole Grain Bread",
        description: "Healthy whole grain bread with fiber-rich nutrients.",
        currentPrice: 3.49,
        previousPrice: 4.29,
        category: "Grocery",
        feature: "on-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/11-min-150x150.jpg",
    },
    {
        id: 3,
        name: "Notebook & Pen Set",
        description: "Premium quality notebook and pen for office use.",
        currentPrice: 7.99,
        previousPrice: 9.99,
        category: "Grocery",
        feature: "on-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/12-min-150x150.jpg",
    },
    {
        id: 11,
        name: "Organic Apple",
        description: "Fresh and organic apples from local farms.",
        currentPrice: 2.99,
        previousPrice: 3.99,
        category: "Grocery",
        feature: "on-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/08/1-min-300x300.jpg",
    },
    {
        id: 22,
        name: "Whole Grain Bread",
        description: "Healthy whole grain bread with fiber-rich nutrients.",
        currentPrice: 3.49,
        previousPrice: 4.29,
        category: "Grocery",
        feature: "on-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/11-min-150x150.jpg",
    },
    {
        id: 33,
        name: "Notebook & Pen Set",
        description: "Premium quality notebook and pen for office use.",
        currentPrice: 7.99,
        previousPrice: 9.99,
        category: "Grocery",
        feature: "on-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/12-min-150x150.jpg",
    },
    {
        id: 4,
        name: "Blender Machine",
        description: "High-speed blender with multiple speed options.",
        currentPrice: 45.99,
        previousPrice: 55.99,
        category: "Grocery",
        feature: "on-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/13-min-150x150.jpg",
    },
    {
        id: 5,
        name: "Grocery",
        description: "Hydrating cream for soft and glowing skin.",
        currentPrice: 12.99,
        previousPrice: 15.99,
        category: "Beauty Products",
        feature: "on-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/14-min-150x150.jpg",
    },
    {
        id: 6,
        name: "Wooden Coffee Table",
        description: "Elegant wooden coffee table with storage shelf.",
        currentPrice: 79.99,
        previousPrice: 89.99,
        category: "Home Furnishings",
        feature: "best-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/15-min-300x300.jpg",
    },
    {
        id: 7,
        name: "Almond Milk",
        description: "Dairy-free almond milk rich in vitamins.",
        currentPrice: 4.99,
        previousPrice: 6.49,
        category: "Foods & Drinks",
        feature: "best-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/08/2-min.jpg",
    },
    {
        id: 8,
        name: "LED Desk Lamp",
        description: "Energy-saving LED desk lamp for office use.",
        currentPrice: 22.99,
        previousPrice: 29.99,
        category: "Office Elements",
        feature: "best-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/4-min-300x300.jpg",
    },
    {
        id: 71,
        name: "Almond Milk",
        description: "Dairy-free almond milk rich in vitamins.",
        currentPrice: 4.99,
        previousPrice: 6.49,
        category: "Foods & Drinks",
        feature: "best-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/08/2-min.jpg",
    },
    {
        id: 81,
        name: "LED Desk Lamp",
        description: "Energy-saving LED desk lamp for office use.",
        currentPrice: 22.99,
        previousPrice: 29.99,
        category: "Office Elements",
        feature: "best-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/4-min-300x300.jpg",
    },
    {
        id: 17,
        name: "Almond Milk",
        description: "Dairy-free almond milk rich in vitamins.",
        currentPrice: 4.99,
        previousPrice: 6.49,
        category: "Foods & Drinks",
        feature: "best-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/08/2-min.jpg",
    },
    {
        id: 81,
        name: "LED Desk Lamp",
        description: "Energy-saving LED desk lamp for office use.",
        currentPrice: 22.99,
        previousPrice: 29.99,
        category: "Office Elements",
        feature: "best-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/4-min-300x300.jpg",
    },
    {
        id: 19,
        name: "Natural Honey",
        description: "Pure and organic honey, rich in antioxidants.",
        currentPrice: 9.99,
        previousPrice: 12.99,
        category: "Grocery",
        feature: "best-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/9-min-150x150.jpg",
    },
    {
        id: 10,
        name: "Fitness Protein Powder",
        description: "High-quality protein supplement for fitness lovers.",
        currentPrice: 29.99,
        previousPrice: 39.99,
        category: "Health & Fitness",
        feature: "best-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/8-min-150x150.jpg",
    },
    {
        id: 11,
        name: "Men's Casual Shoes",
        description: "Stylish and comfortable shoes for everyday wear.",
        currentPrice: 49.99,
        previousPrice: 59.99,
        category: "Fashion",
        feature: "trend",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/7-min-150x150.jpg",
    },
    {
        id: 12,
        name: "Wireless Bluetooth Speaker",
        description: "Portable and high-quality sound Bluetooth speaker.",
        currentPrice: 39.99,
        previousPrice: 49.99,
        category: "Electronics",
        feature: "trend",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/6-min-150x150.jpg",
    },
    {
        id: 13,
        name: "Laptop Backpack",
        description: "Durable and spacious backpack for daily use.",
        currentPrice: 27.99,
        previousPrice: 35.99,
        category: "Fashion",
        feature: "trend",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/08/5-min-150x150.jpg",
    },
    {
        id: 14,
        name: "Electric Kettle",
        description: "Fast boiling electric kettle with auto shut-off.",
        currentPrice: 19.99,
        previousPrice: 24.99,
        category: "Home Appliance",
        feature: "trend",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/5-min-150x150.jpg",
    },
    {
        id: 15,
        name: "Organic Green Tea",
        description: "Premium quality green tea leaves for a healthy lifestyle.",
        currentPrice: 5.99,
        previousPrice: 7.99,
        category: "Foods & Drinks",
        feature: "hot-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/3-min-150x150.jpg",
    },
    {
        id: 16,
        name: "Leather Wallet",
        description: "Elegant and stylish genuine leather wallet.",
        currentPrice: 14.99,
        previousPrice: 19.99,
        category: "Fashion",
        feature: "hot-sell",
        image: "https://demo.xpeedstudio.com/marketov2/grocery/wp-content/uploads/sites/12/2018/10/2-min-150x150.jpg",
    },
];


export const features = [
    {
        icon: '🏷️',
        title: 'Best Prices & Offers',
        description: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form',
    },
    {
        icon: '🤝',
        title: 'Wide Assortment',
        description: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form',
    },
    {
        icon: '📦💲',
        title: 'Free Delivery',
        description: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form',
    },
    {
        icon: '🔄',
        title: 'Easy Returns',
        description: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form',
    },
    {
        icon: '📬✅',
        title: '100% Satisfaction',
        description: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form',
    },
    {
        icon: '💥',
        title: 'Great Daily Deal',
        description: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form',
    },
];


 export const images = [
    "https://i.ibb.co.com/GTGBw03/image-323.png",
    "https://i.ibb.co.com/thxkk1x/image-320.png",
    "https://i.ibb.co.com/MckV93r/image-320.png",
    "https://i.ibb.co.com/ZGWRGDT/image-320.png"
]

export const colors = [
    { name: "black", class: "bg-black" },
    { name: "purple", class: "bg-purple-600" },
    { name: "red", class: "bg-red-600" },
    { name: "yellow", class: "bg-yellow-500" },
    { name: "gray", class: "bg-gray-200" }
]

export const storage = ["128GB", "256GB", "512GB", "1TB"]

export const address = [
    {
        id: 1,
        type: 'Home',
        name: 'Fahim Kazi',
        phone: '+880 1234 567890',
        address: '123/A, Dhanmondi, Dhaka, Bangladesh',
    },
    {
        id: 2,
        type: 'Office',
        name: 'Fahim Kazi',
        phone: '+880 1987 654321',
        address: 'Level 4, Gulshan Tech Park, Dhaka',
    },
]


export const dummyOrders = [
    {
        id: 'ORD12345',
        productName: 'Bluetooth Headphones',
        orderDate: '2024-04-12',
        status: 'Delivered',
        totalAmount: '৳2500',
    },
    {
        id: 'ORD12346',
        productName: 'Smart Watch',
        orderDate: '2024-04-18',
        status: 'Shipped',
        totalAmount: '৳4500',
    },
];


export const reviews = [
    {
        id: 1,
        name: 'John Doe',
        rating: 4,
        comment: 'Great product! Really satisfied with the quality.',
    },
    {
        id: 2,
        name: 'Jane Smith',
        rating: 5,
        comment: 'Amazing experience. Highly recommend!',
    },
]

export const faqs = [
    {
        question: "How do I place an order on MUSTAQBAL ZAMZAM?",
        answer: "You can place orders through our website or mobile app. Simply browse products, add to cart, proceed to checkout, select your payment method, and confirm your order."
    },
    {
        question: "What payment methods do you accept?",
        answer: "We accept Cash on Delivery (COD), ssl commarze, paypal, debit/credit cards (Visa, Mastercard), and bank transfers. All online payments are securely processed."
    },
    {
        question: "How long does delivery take?",
        answer: "Delivery times vary by location: \n- MUSTAQBAL ZAMZAM city: 1-2 business days \n- Other MUSTAQBAL ZAMZAM areas: 2-3 business days \n- Outside MUSTAQBAL ZAMZAM: 3-5 business days \nDelays may occur during holidays or unforeseen circumstances."
    },
    {
        question: "How can I track my order?",
        answer: "After placing your order, you'll receive a confirmation email/SMS with tracking details. You can also track orders through your MUSTAQBAL ZAMZAM account dashboard."
    },
    {
        question: "What is your return policy?",
        answer: "We accept returns within 7 days of delivery for most unused, unopened products with original packaging. Some items are non-returnable (see our Return Policy for details)."
    },
    {
        question: "How do I return a product?",
        answer: "1. Contact our customer service \n2. Provide order details and reason for return \n3. If approved, follow return instructions \n4. Pack item securely with all original contents \n5. Ship back or wait for pickup"
    },
    {
        question: "When will I receive my refund?",
        answer: "Refunds are processed within 3-5 business days after we receive your return. It may take additional 5-7 business days for the amount to reflect in your account, depending on your payment method."
    },
    {
        question: "Do you deliver outside MUSTAQBAL ZAMZAM?",
        answer: "Yes, we deliver across Bangladesh, but delivery times and charges vary. Please check your shipping options at checkout."
    },
    {
        question: "What should I do if I receive a damaged/wrong item?",
        answer: "Contact us immediately (within 24 hours) at support@mustaqbalzamzam.com with photos of the product and packaging. We'll arrange replacement/return at no extra cost."
    },
    {
        question: "Can I change/cancel my order?",
        answer: "You can request changes/cancellations within 1 hour of placing the order by contacting our customer service. After processing begins, changes may not be possible."
    },
    {
        question: "How do I contact customer service?",
        answer: "Reach us via:  \n- Email: support@mustaqbalzamzam.com \n- Live Chat (website/app) \n- Facebook Messenger \n- In-person at our MUSTAQBAL ZAMZAM office"
    },
    {
        question: "Are there any hidden charges?",
        answer: "No hidden charges. You'll see the final amount (product price + delivery fee if applicable) before payment. Additional charges may apply for special requests like gift wrapping."
    },
    {
        question: "Do you offer wholesale/bulk purchases?",
        answer: "Yes, we offer special pricing for bulk orders. Contact our business sales team at wholesale@mustaqbalzamzam.com for customized quotes."
    },
    {
        question: "How do I apply discount coupons?",
        answer: "Enter your coupon code in the designated field at checkout. Only one coupon can be used per order. Terms and conditions apply for each coupon."
    },
    {
        question: "Is my personal information secure?",
        answer: "Yes, we use industry-standard encryption and never share your data without consent. Read our Privacy Policy for details on data handling."
    }
];

export const blogPosts = [
    {
        title: "Augmented Reality Try-On: The Next Big Thing in Fashion E-Commerce",
        excerpt: "Discover how AR technology is revolutionizing the way customers shop for clothes online.",
        author: "James Carter",
        date: "May 12, 2023",
        readTime: "6 min read",
        category: "Technology",
        likes: 142,
        comments: 28,
        image: "https://picsum.photos/600/400?random=5",
        id: 1
    },
    {
        title: "Optimizing Your Product Pages for Higher Conversions",
        excerpt: "Proven strategies to turn browsers into buyers with effective product page design.",
        author: "Sarah Johnson",
        date: "May 8, 2023",
        readTime: "9 min read",
        category: "Marketing",
        likes: 98,
        comments: 15,
        image: "https://picsum.photos/600/400?random=6",
        id: 2
    },
    {
        title: "The Rise of Social Commerce: Selling Directly Through Social Media",
        excerpt: "How platforms like Instagram and TikTok are becoming the new storefronts.",
        author: "Michael Chen",
        date: "May 5, 2023",
        readTime: "7 min read",
        category: "Trends",
        likes: 156,
        comments: 42,
        image: "https://picsum.photos/600/400?random=7",
        id: 3
    },
    {
        title: "Sustainable Packaging Solutions for E-Commerce Businesses",
        excerpt: "Eco-friendly alternatives that don't compromise on product protection.",
        author: "Lisa Rodriguez",
        date: "April 30, 2023",
        readTime: "5 min read",
        category: "Sustainability",
        likes: 210,
        comments: 37,
        image: "https://picsum.photos/600/400?random=8",
        id: 4
    }
];

export const order_status = [
    {
        title: "Pending",
        value: "order-pending",
        color: "bg-yellow-500",
        description: "Order has been placed but not yet confirmed"
    },
    {
        title: "Processing",
        value: "order-processing",
        color: "bg-blue-500",
        description: "Order has been confirmed and is being prepared"
    },
    {
        title: "Completed",
        value: "order-completed",
        color: "bg-green-500",
        description: "Order has been delivered successfully"
    },
    {
        title: "Cancelled",
        value: "order-cancelled",
        color: "bg-red-500",
        description: "Order has been cancelled"
    },
    {
        title: "Refunded",
        value: "order-refunded",
        color: "bg-purple-500",
        description: "Payment has been refunded to customer"
    },
    {
        title: "Failed",
        value: "order-failed",
        color: "bg-red-600",
        description: "Order processing has failed"
    },
    {
        title: "At Local Facility",
        value: "order-at-local-facility",
        color: "bg-indigo-500",
        description: "Order is at the local delivery facility"
    },
    {
        title: "Out for Delivery",
        value: "order-out-for-delivery",
        color: "bg-teal-500",
        description: "Order is on its way to delivery"
    }
];

export const payment_status = [
    {
        title: "Pending",
        value: "payment-pending",
        color: "bg-yellow-500",
        description: "Payment is pending"
    },
    {
        title: "Processing",
        value: "payment-processing",
        color: "bg-blue-500",
        description: "Payment is being processed"
    },
    {
        title: "Success",
        value: "payment-success",
        color: "bg-green-500",
        description: "Payment completed successfully"
    },
    {
        title: "Failed",
        value: "payment-failed",
        color: "bg-red-500",
        description: "Payment transaction failed"
    },
    {
        title: "Reversal",
        value: "payment-reversal",
        color: "bg-purple-500",
        description: "Payment has been reversed"
    },
    {
        title: "Refunded",
        value: "payment-refunded",
        color: "bg-indigo-500",
        description: "Payment has been refunded"
    },
    {
        title: "Cash on Delivery",
        value: "payment-cash-on-delivery",
        color: "bg-orange-500",
        description: "Payment will be made upon delivery"
    },
    {
        title: "Cash",
        value: "payment-cash",
        color: "bg-emerald-500",
        description: "Paid with cash"
    },
    {
        title: "Wallet",
        value: "payment-wallet",
        color: "bg-cyan-500",
        description: "Paid using wallet balance"
    },
    {
        title: "Awaiting Approval",
        value: "payment-awaiting-for-approval",
        color: "bg-amber-500",
        description: "Payment pending approval"
    }
];


