import Image from "next/image";

export default function EcommercePartnerSection() {
     return (
          <section className="py-16 px-4 bg-white">
               <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
                    {/* Left: Images */}
                    <div className="flex gap-4 justify-center">
                         <div className=" gap-4">
                              <Image height={300} width={600}
                                   src="https://nest-frontend-v6.vercel.app/assets/imgs/page/about-5.png"
                                   alt="Team working"
                                   className="rounded-lg   object-cover"
                              />
                            
                         </div>
                    </div>

                    {/* Right: Text */}
                    <div>
                         <p className="text-gray-400 font-medium mb-2">Our Performance</p>
                         <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
                              Your Partner for E-commerce Grocery Solutions
                         </h2>
                         <p className="text-gray-600 mb-4">
                              We specialize in delivering scalable, efficient, and user-friendly e-commerce solutions tailored for the grocery industry. From seamless order processing to intuitive user experiences, we empower retailers to take their digital storefronts to the next level.
                         </p>
                         <p className="text-gray-600">
                              Our mission is to bridge the gap between technology and convenience by providing tools that simplify operations, boost customer engagement, and drive growth for grocery businesses of all sizes.
                         </p>
                    </div>
               </div>

               {/* Bottom 3 columns */}
               <div className="grid md:grid-cols-3 gap-8 mt-16 text-center max-w-6xl mx-auto">
                    <div>
                         <h3 className="text-xl font-semibold text-gray-900 mb-2">Who We Are</h3>
                         <p className="text-gray-600 text-sm">
                              We are a passionate team of developers, designers, and strategists dedicated to creating meaningful online shopping experiences tailored for the grocery industry.
                         </p>
                    </div>
                    <div>
                         <h3 className="text-xl font-semibold text-gray-900 mb-2">Our History</h3>
                         <p className="text-gray-600 text-sm">
                              With over a decade of experience in e-commerce solutions, we&apos;ve helped numerous grocery retailers adapt to digital transformation and thrive in an ever-evolving market.
                         </p>
                    </div>
                    <div>
                         <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Mission</h3>
                         <p className="text-gray-600 text-sm">
                              To provide modern, scalable, and intuitive grocery e-commerce platforms that enhance efficiency, increase reach, and deliver exceptional value to both businesses and their customers.
                         </p>
                    </div>
               </div>
          </section>
     );
}
