// app/about/page.jsx
import Image from "next/image";
import {
  FaUsers,
  FaTrophy,
  FaShoppingCart,
  FaShippingFast,
  FaHeadset,
  FaStar,
  FaStore,
  FaQuoteLeft,
  FaQuoteRight,
  FaFire,
  FaBolt,
  FaRocket,
  FaChartLine,
  FaAward,
  FaLightbulb,
  FaHandshake,
  FaGlobeAsia,
  FaHeart,
  FaSmile,
  FaMagic,
  FaCrown,
} from "react-icons/fa";

export default function AboutPage() {
  // E-commerce stats
  const stats = [
    {
      id: 1,
      value: "1M+",
      label: "Happy Customers",
      icon: FaUsers,
      color: "text-blue-400",
    },
    {
      id: 2,
      value: "100K+",
      label: "Products",
      icon: FaShoppingCart,
      color: "text-green-400",
    },
    {
      id: 3,
      value: "99.9%",
      label: "Uptime",
      icon: FaBolt,
      color: "text-yellow-400",
    },
    {
      id: 4,
      value: "2H",
      label: "Fast Delivery",
      icon: FaShippingFast,
      color: "text-red-400",
    },
    {
      id: 5,
      value: "5M+",
      label: "Orders",
      icon: FaRocket,
      color: "text-purple-400",
    },
  ];

  // Company values
  const companyValues = [
    {
      icon: FaHeart,
      title: "Customer First",
      description: "Every decision starts with our customers' needs",
      color: "text-red-400",
    },
    {
      icon: FaBolt,
      title: "Lightning Fast",
      description: "Speed and efficiency in everything we do",
      color: "text-yellow-400",
    },
    {
      icon: FaAward,
      title: "Quality Excellence",
      description: "Never compromising on quality and standards",
      color: "text-blue-400",
    },
    {
      icon: FaLightbulb,
      title: "Innovation Driven",
      description: "Constantly evolving and improving",
      color: "text-green-400",
    },
  ];

  // Passionate CEO Section
  const ceo = {
    name: "Mr. Shahriar Ahmed",
    title: "Founder & CEO",
    nickname: "The Visionary",
    passionLevel: "Limitless",
    favoritePhrase: "Let's build something amazing together!",
    signatureQuote: "When customers smile, we succeed.",
    background:
      "Visionary entrepreneur with 15+ years transforming e-commerce in Bangladesh",
    superpower: "Turns challenges into opportunities",
    achievements: [
      "Built Bangladesh's most loved e-commerce platform",
      "Pioneered 2-hour delivery revolution",
      "Forbes 30 Under 30 Asia",
      "Best E-commerce CEO Award 2023",
      "Customer Satisfaction Award 3 years running",
      "Built a team of 300+ passionate experts",
    ],
    leadershipPhilosophy: [
      {
        principle: "Empowerment",
        description: "Trust and empower our team to do their best work",
      },
      {
        principle: "Innovation",
        description: "Encourage creative thinking and bold ideas",
      },
      {
        principle: "Customer Love",
        description: "Build genuine relationships with every customer",
      },
      {
        principle: "Continuous Growth",
        description: "Always learning, always improving",
      },
    ],
    inspiringMoments: [
      {
        story:
          "Launched 24/7 customer support when others said it wasn't possible",
        outcome: "Industry benchmark for support",
        impact: "⭐ 4.9/5 satisfaction",
      },
      {
        story:
          "Invested in AI recommendations when everyone focused on discounts",
        outcome: "Personalized shopping experience",
        impact: "↑ 50% repeat purchases",
      },
      {
        story: "Started free delivery when competitors charged high fees",
        outcome: "Customer loyalty skyrocketed",
        impact: "↑ 70% retention",
      },
    ],
    dailyRoutine: [
      "5 AM: Morning gratitude and planning",
      "7 AM: Team breakfast and motivation",
      "9 AM: Customer feedback review",
      "11 AM: Innovation brainstorming",
      "2 PM: Team mentoring sessions",
      "4 PM: Product testing and feedback",
      "7 PM: Industry trend analysis",
      "9 PM: Reflection and planning",
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-200 via-yellow-100 to-white opacity-90"></div>
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 p-2 rounded-full">
                                          <div className="bg-white p-6 rounded-full">
                {/* <Image src="https://i.postimg.cc/9F2wQPFz/1355265743.png" alt="Logo" width={100} height={100} /> */}
                    <FaStore className="h-16 w-16 text-yellow-600" />
                  </div>
                </div>
              </div>
            </div>
            <h1 className="text-6xl tracking-tight font-bold text-gray-900 sm:text-7xl md:text-8xl">
              <span className="block">Welcome to</span>
              <span className="block text-yellow-500">Mostaqbal ZamZam</span>
            </h1>
            <p className="mt-8 max-w-3xl mx-auto text-xl text-gray-600">
              Where shopping dreams come true. Built with passion, powered by
              innovation, and dedicated to making every customer smile.
            </p>

            {/* Stats Grid */}
            <div className="mt-20 grid grid-cols-2 md:grid-cols-5 gap-6">
              {stats.map((stat) => (
                <div key={stat.id} className="relative group">
                  <div className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-yellow-100">
                    <div className="flex justify-center">
                      <stat.icon className={`h-10 w-10 ${stat.color}`} />
                    </div>
                    <div className="mt-4 text-4xl font-bold text-gray-900">
                      {stat.value}
                    </div>
                    <div className="mt-2 text-sm font-medium text-gray-600">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section - Passionate & Visionary */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* CEO Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-100 to-yellow-50 rounded-full mb-6 border border-yellow-200">
              <FaCrown className="h-5 w-5 mr-2 text-yellow-600" />
              <span className="font-bold text-yellow-800">
                MEET OUR VISIONARY LEADER
              </span>
            </div>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              The Heart & Soul of{" "}
              <span className="text-yellow-500">Mostaqbal ZamZam</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A leader who believes that business success comes from making
              customers genuinely happy
            </p>
          </div>

          {/* Main CEO Card */}
          <div className="bg-gradient-to-br from-white to-yellow-50 rounded-3xl shadow-2xl overflow-hidden border border-yellow-200">
            <div className="md:flex">
              {/* CEO Visual Section */}
              <div className="md:w-2/5 relative">
                <div className="p-10">
                  {/* CEO Image with Beautiful Frame */}
                  <div className="relative mx-auto">
                    {/* Decorative Frame */}
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 rounded-full animate-pulse-slow">
                      <div className="absolute inset-2 bg-white rounded-full"></div>
                    </div>

                    {/* CEO Image Container */}
                    <div className="relative w-64 h-64 mx-auto rounded-full overflow-hidden border-8 border-white shadow-2xl">
                      {/* Add your CEO image here */}
                      <div className="h-full w-full bg-gradient-to-br from-yellow-400 to-yellow-200 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-6xl mb-4">👑</div>
                          <div className="font-bold text-yellow-800 text-xl">
                            OUR VISIONARY
                          </div>
                          <div className="text-yellow-600 mt-2">
                            Always Smiling
                          </div>
                        </div>
                      </div>

                      {/* Status Badge */}
                      <div className="absolute top-6 right-6">
                        <div className="flex items-center bg-green-500 px-3 py-1 rounded-full shadow">
                          <FaSmile className="h-4 w-4 text-white mr-2" />
                          <span className="text-xs font-bold text-white">
                            INSPIRING
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -top-4 -left-4 bg-yellow-100 text-yellow-600 p-4 rounded-full shadow">
                      <FaAward className="h-6 w-6" />
                    </div>
                    <div className="absolute -bottom-4 -right-4 bg-yellow-100 text-yellow-600 p-4 rounded-full shadow">
                      <FaHeart className="h-6 w-6" />
                    </div>
                  </div>

                  {/* CEO Quick Stats */}
                  <div className="mt-12 grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-xl p-4 text-center shadow border border-yellow-100">
                      <div className="text-3xl font-bold text-yellow-600">
                        8+
                      </div>
                      <div className="text-sm text-gray-600">
                        Years of Passion
                      </div>
                    </div>
                    <div className="bg-white rounded-xl p-4 text-center shadow border border-yellow-100">
                      <div className="text-3xl font-bold text-yellow-600">
                        300+
                      </div>
                      <div className="text-sm text-gray-600">Team Members</div>
                    </div>
                    <div className="bg-white rounded-xl p-4 text-center shadow border border-yellow-100">
                      <div className="text-3xl font-bold text-yellow-600">
                        1M+
                      </div>
                      <div className="text-sm text-gray-600">
                        Smiles Created
                      </div>
                    </div>
                    <div className="bg-white rounded-xl p-4 text-center shadow border border-yellow-100">
                      <div className="text-3xl font-bold text-yellow-600">
                        50+
                      </div>
                      <div className="text-sm text-gray-600">Awards Won</div>
                    </div>
                  </div>

                  {/* Leadership Style */}
                  <div className="mt-8 bg-yellow-50 rounded-2xl p-6 border border-yellow-200">
                    <h4 className="text-lg font-bold mb-4 text-center text-yellow-800">
                      Leadership Style
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <div className="h-10 w-10 bg-yellow-100 rounded-full flex items-center justify-center mr-3">
                          <FaHandshake className="h-5 w-5 text-yellow-600" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800">
                            Collaborative
                          </div>
                          <div className="text-sm text-gray-600">
                            Works with the team
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <div className="h-10 w-10 bg-yellow-100 rounded-full flex items-center justify-center mr-3">
                          <FaSmile className="h-5 w-5 text-yellow-600" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800">
                            Positive
                          </div>
                          <div className="text-sm text-gray-600">
                            Always optimistic
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CEO Information Section */}
              <div className="md:w-3/5 p-8 md:p-12">
                {/* Name and Title */}
                <div className="mb-8">
                  <div className="flex items-center mb-2">
                    <h3 className="text-4xl font-bold text-gray-900">
                      {ceo.name}
                    </h3>
                    <div className="ml-4 bg-gradient-to-r from-yellow-400 to-yellow-500 px-4 py-1 rounded-full text-sm font-bold text-white">
                      {ceo.nickname}
                    </div>
                  </div>
                  <div className="text-2xl text-yellow-600 mb-2">
                    {ceo.title}
                  </div>
                  <div className="text-gray-600">{ceo.background}</div>
                </div>

                {/* Signature Quote */}
                <div className="mb-10 relative">
                  <div className="absolute -top-6 -left-6 text-yellow-300">
                    <FaQuoteLeft className="h-12 w-12" />
                  </div>
                  <div className="bg-gradient-to-r from-yellow-50 to-white p-8 rounded-2xl border-l-4 border-yellow-400">
                    <p className="text-2xl italic text-gray-800 font-semibold">
                      "{ceo.favoritePhrase}"
                    </p>
                    <div className="flex justify-end mt-4">
                      <div className="text-right">
                        <div className="font-bold text-gray-900">
                          {ceo.name}
                        </div>
                        <div className="text-sm text-gray-600">
                          Daily Inspiration
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -bottom-6 -right-6 text-yellow-300">
                    <FaQuoteRight className="h-12 w-12" />
                  </div>
                </div>

                {/* Achievements */}
                <div className="mb-10">
                  <h4 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <FaTrophy className="h-6 w-6 text-yellow-500 mr-3" />
                    Awards & Achievements
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {ceo.achievements.map((achievement, index) => (
                      <div
                        key={index}
                        className="flex items-start bg-white p-4 rounded-xl shadow border border-gray-100"
                      >
                        <div className="flex-shrink-0 mt-1">
                          <div className="h-5 w-5 bg-yellow-100 rounded-full flex items-center justify-center">
                            <FaStar className="h-3 w-3 text-yellow-500" />
                          </div>
                        </div>
                        <p className="ml-3 text-gray-700">{achievement}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inspiring Moments */}
                <div className="mb-10">
                  <h4 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <FaMagic className="h-6 w-6 text-yellow-500 mr-3" />
                    Moments That Made History
                  </h4>
                  <div className="space-y-6">
                    {ceo.inspiringMoments.map((moment, index) => (
                      <div
                        key={index}
                        className="bg-gradient-to-r from-yellow-50 to-white rounded-xl p-6 border border-yellow-100"
                      >
                        <div className="flex items-start">
                          <div className="flex-shrink-0">
                            <div className="h-12 w-12 bg-yellow-100 rounded-full flex items-center justify-center">
                              <div className="text-xl">✨</div>
                            </div>
                          </div>
                          <div className="ml-4 flex-1">
                            <div className="font-bold text-gray-900 mb-2">
                              {moment.story}
                            </div>
                            <div className="text-gray-700 mb-3">
                              {moment.outcome}
                            </div>
                            <div className="bg-green-50 text-green-700 px-4 py-2 rounded-lg inline-block font-bold">
                              {moment.impact}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-yellow-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Our <span className="text-yellow-500">Core Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide every decision and action at Mostaqbal ZamZam
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyValues.map((value, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
                  <div
                    className={`h-16 w-16 ${value.color} mb-6 flex items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-50 to-white`}
                  >
                    <value.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CEO's Daily Routine */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-3xl p-8 md:p-12 text-white">
            <div className="md:flex items-center">
              <div className="md:w-1/3 mb-8 md:mb-0">
                <div className="relative h-48 w-48 mx-auto">
                  <div className="h-full w-full rounded-full overflow-hidden border-4 border-white shadow-2xl">
                    {/* CEO Small Picture */}
                    <div className="h-full w-full bg-gradient-to-br from-yellow-400 to-yellow-200 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-4xl mb-2">😊</div>
                        <div className="font-bold">ALWAYS INSPIRING</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:w-2/3 md:pl-12">
                <h2 className="text-3xl font-bold mb-6">
                  A Day in the Life of Our CEO
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ceo.dailyRoutine.map((activity, index) => (
                    <div
                      key={index}
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
                    >
                      <div className="font-bold text-yellow-200 mb-1">
                        {activity.split(":")[0]}
                      </div>
                      <div className="text-white/90">
                        {activity.split(":")[1]}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 text-yellow-100 italic">
                  "Every day is an opportunity to make a difference"
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-yellow-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Ready to Experience{" "}
            <span className="text-yellow-500">Happy Shopping</span>?
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Join our family of 1 million+ happy customers who shop with
            confidence and joy
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            {/* <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-bold py-4 px-10 rounded-full hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-2xl text-lg">
              Start Shopping Now 🛒
            </button>
            <button className="bg-white text-yellow-600 font-bold py-4 px-10 rounded-full border-2 border-yellow-500 hover:bg-yellow-50 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl text-lg">
              Meet Our Team 👥
            </button> */}
          </div>
          <div className="mt-12 flex justify-center">
            <div className="flex items-center space-x-2 text-gray-600">
              <FaHeart className="h-5 w-5 text-red-400 animate-pulse" />
              <span>Built with ❤️ by passionate people</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Add custom animation to tailwind.config.js
// Add this to your tailwind.config.js file:
/*
module.exports = {
  theme: {
    extend: {
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      }
    }
  }
}
*/
