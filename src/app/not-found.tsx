

import Link from 'next/link';

const NotFoundPage = () => {
     return (
          <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center bg-white">
               <div className="text-6xl font-bold text-gray-700 flex items-center justify-center gap-2 mb-2">
                    <span>4</span>
                    <span className="text-5xl">🍪</span>
                    <span>4</span>
               </div>

               <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Page Not Found</h1>
               <p className="text-gray-500 mb-6 max-w-md">
                    The link you clicked may be broken or the page may have been removed. <br />
                    Visit the{' '}
                    <Link href="/" className="text-green-600 underline">
                         Homepage
                    </Link>{' '}
                    or{' '}
                    <a href="/contact" className="text-green-600 underline">
                         Contact us
                    </a>{' '}
                    about the problem
               </p>

               {/* Search Bar */}
        

               {/* Button */}
               <Link
                    href="/"
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md transition flex items-center gap-2"
               >
                    <svg
                         className="w-4 h-4 fill-current"
                         xmlns="http://www.w3.org/2000/svg"
                         viewBox="0 0 20 20"
                    >
                         <path d="M10 20v-6h4v6h5v-8h3L10 0 0 12h3v8z" />
                    </svg>
                    Back To Home Page
               </Link>
          </div>
     );
};

export default NotFoundPage;
