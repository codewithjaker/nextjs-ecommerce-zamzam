import { FaShieldAlt, FaRocket, FaHeadset, FaChartLine, FaLightbulb, FaHandshake } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import EcommercePartnerSection from "@/components/ui/patnerSection";

const features = [
     {
          icon: <FaRocket className="mx-auto" size={40} />,
          title: "Fast Delivery",
          description: "Get your products delivered in record time with our optimized logistics network.",
     },
     {
          icon: <FaShieldAlt className="mx-auto" size={40} />,
          title: "Secure Payments",
          description: "Shop with confidence using our encrypted payment gateways.",
     },
     {
          icon: <FaHeadset className="mx-auto" size={40} />,
          title: "24/7 Support",
          description: "Our dedicated team is always ready to assist you with any queries.",
     },
];

const stats = [
     { value: "10M+", label: "Happy Customers" },
     { value: "200+", label: "Global Partners" },
     { value: "24/7", label: "Customer Support" },
     { value: "99%", label: "Satisfaction Rate" },
];

const team = [
     { name: "Alex Johnson", role: "CEO & Founder", icon: <FaHandshake size={24} /> },
     { name: "Sarah Miller", role: "Head of Operations", icon: <FaChartLine size={24} /> },
     { name: "David Chen", role: "CTO", icon: <FaLightbulb size={24} /> },
];

export default function AboutUs() {
     return (
          <div className="bg-white">
               {/* Hero Section */}
               <section className="pt-20 px-4 text-center bg-gradient-to-r from-green-50 to-white">
                    <div className="max-w-4xl mx-auto">
                         <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                              About Our Company
                         </h1>
                         <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                              We are committed to delivering excellence through innovation, quality, and customer satisfaction.
                         </p>
                    </div>
               </section>

               {/* Features Section */}
               <section className="py-8 px-4">
                    <div className="max-w-4xl mx-auto text-center mb-16">
                         <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What We Provide</h2>
                         <div className="w-24 h-1.5 mx-auto bg-gradient-to-r from-green-400 to-green-600 rounded-full mb-12"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                         {features.map((feature, index) => (
                              <div
                                   key={index}
                                   className="bg-white  p-8 shadow-lg hover:shadow-xl transition-shadow duration-200  border-gray-100"
                              >
                                   <div className="text-green-500 mb-6">{feature.icon}</div>
                                   <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                                   <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                                   <a href="#" className="inline-flex items-center text-green-600 font-semibold hover:text-green-800 transition-colors">
                                        Learn more <FiArrowRight className="ml-2" />
                                   </a>
                              </div>
                         ))}
                    </div>
               </section>

               {/* Stats Section */}
               <section className="py-16 px-4 bg-gray-50">
                    <div className="max-w-6xl mx-auto text-center">
                         <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">Our Impact</h2>
                         <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                              {stats.map((stat, index) => (
                                   <div key={index} className="p-6">
                                        <p className="text-4xl font-bold text-green-600 mb-2">{stat.value}</p>
                                        <p className="text-gray-600">{stat.label}</p>
                                   </div>
                              ))}
                         </div>
                    </div>
               </section>

               {/* Team Section */}
               <section className="py-16 px-4">
                    <div className="max-w-6xl mx-auto">
                         <div className="text-center mb-16">
                              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
                              <p className="text-gray-600 max-w-2xl mx-auto">
                                   A dedicated group of professionals committed to delivering the best experience.
                              </p>
                         </div>
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                              {team.map((member, index) => (
                                   <div key={index} className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
                                        <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600">
                                             {member.icon}
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                                        <p className="text-gray-500">{member.role}</p>
                                   </div>
                              ))}
                         </div>
                    </div>
               </section>

               {/* Partners Section */}
               <section className="py-16 px-4 bg-gray-50">
                    <div className="max-w-6xl mx-auto">
                         <EcommercePartnerSection />
                    </div>
               </section>
          </div>
     );
}