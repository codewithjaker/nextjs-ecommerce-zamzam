
import Image from "next/image";
import { FaHeart, FaRegCommentDots } from "react-icons/fa";

const BlogDetails = () => {
     const blog = {
          id: "1",
          title: "Augmented Reality Try-On: The Next Big Thing in Fashion E-Commerce",
          excerpt:
               "Discover how AR technology is revolutionizing the way customers shop for clothes online.",
          author: "James Carter",
          date: "May 12, 2023",
          readTime: "6 min read",
          category: "Technology",
          likes: 142,
          comments: 28,
          image: "https://picsum.photos/600/400?random=5",
     };

     return (
          <div className="max-w-5xl mx-auto px-4 py-10">
               {/* Blog Image */}
               <div className="overflow-hidden rounded-2xl shadow-lg mb-6">
                    <Image
                         height={200}
                         width={200}
                         loading="lazy"
                         src={blog.image}
                         alt={blog.title}
                         className="w-full h-64 sm:h-80 object-cover transition-transform duration-300 hover:scale-105"
                    />
               </div>

               {/* Category */}
               <span className="text-sm inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full mb-4">
                    {blog.category}
               </span>

               {/* Title */}
               <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-snug">
                    {blog.title}
               </h1>

               {/* Blog Meta */}
               <div className="flex flex-wrap items-center text-gray-500 text-sm gap-4 mb-6">
                    <p>👤 {blog.author}</p>
                    <p>📅 {blog.date}</p>
                    <p>⏱️ {blog.readTime}</p>
                    <div className="flex items-center gap-1">
                         <FaHeart className="text-red-500" />
                         <span>{blog.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                         <FaRegCommentDots />
                         <span>{blog.comments}</span>
                    </div>
               </div>

               {/* Excerpt / Content */}
               <p className="text-lg text-gray-700 leading-relaxed">
                    {blog.excerpt}
               </p>

               {/* Placeholder for full content */}
               <p className="mt-6 text-gray-600">
                    {/* Extend this with real content later */}
                    In the evolving landscape of fashion e-commerce, AR try-on features allow users to visualize products in real time, enhancing their confidence and reducing return rates. Brands that adopt AR technology stand to gain a significant competitive edge.
               </p>
          </div>
     );
};

export default BlogDetails;

export async function generateStaticParams() {
     return [
          { id: "1" }
     ]
}