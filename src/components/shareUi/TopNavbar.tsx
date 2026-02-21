"use client"





export default function TopNavbar() {


   
    return (
        <div className="bg-gray-100 text-xs text-gray-600 border-b px-4 py-2">
            <div className=" flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0">
                {/* Left side links */}
                <div className="flex flex-wrap justify-center sm:justify-start items-center space-x-2">
                    Need help? Call Us:   <span className="text-green-600 font-semibold pl-2"> +0187546 900</span>
                </div>

                {/* Right side content */}
                <div className="flex flex-wrap justify-center sm:justify-end items-center space-x-2 text-center">

                    <div className="cursor-pointer">
                    
                        <span className="text-green-600 font-semibold px-2"> Order Tracking</span>
                    </div>
               
                 
                   
                   
                </div>
            </div>
        </div>
    );
}
