
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { FaHeart, FaComment } from "react-icons/fa";

export default function BlogPage() {
     const blog = {
          title: "Augmented Reality Try-On: The Next Big Thing in Fashion E-Commerce",
          excerpt: "Discover how AR technology is revolutionizing the way customers shop for clothes online.",
          author: "James Carter",
          date: "May 12, 2023",
          readTime: "6 min read",
          category: "Technology",
          likes: 142,
          comments: 28,
          image: "https://picsum.photos/600/400?random=5",
     };

     return (
          <>
               <Head>
                    <title>{blog.title} | My Blog</title>
                    <meta name="description" content={blog.excerpt} />
               </Head>

               <div className="max-w-4xl mx-auto px-4 py-10">
                    <Link href={'/blogs/1'} >
                         <Image
                              height={500}
                              width={500}
                              src={blog.image}
                              alt={blog.title}
                              className="w-full h-80 object-cover rounded-xl"
                         />

                         <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
                              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
                                   {blog.category}
                              </span>
                              <span>{blog.date} · {blog.readTime}</span>
                         </div>

                         <h1 className="mt-4 text-4xl font-bold text-gray-800">{blog.title}</h1>

                         <p className="mt-4 text-lg text-gray-600">{blog.excerpt}</p>

                         <div className="mt-6 flex items-center justify-between text-gray-500 text-sm">
                              <span>By <span className="font-semibold text-gray-700">{blog.author}</span></span>
                              <div className="flex items-center gap-4">
                                   <span className="flex items-center gap-1">
                                        <FaHeart className="text-red-500" /> {blog.likes}
                                   </span>
                                   <span className="flex items-center gap-1">
                                        <FaComment className="text-blue-500" /> {blog.comments}
                                   </span>
                              </div>
                         </div>
                    </Link>
               </div>
          </>
     );
}
