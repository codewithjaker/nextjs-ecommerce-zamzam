import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
// import TopNavbar from "@/components/shareUi/TopNavbar";
import Navbar from "@/components/shareUi/Navbar";
import MobileMenuBar from "@/components/shareUi/MobileMenuBar";
import ThirdNavbar from "@/components/shareUi/ThirdNavbar";
import { WebsiteSettingProvider } from "@/context/WebsiteSettingContext";
import { ReduxProvider } from "@/components/providers/ReduxProvider";
import { AuthProvider } from "@/context/AuthContext";
import { LocationProvider } from "@/context/LocationContext";
import { Toaster } from "react-hot-toast";
import Footer from "@/components/layout/Footer";
import Loader from "@/components/common/Loader";
import MobileSearchBar from "@/components/common/MobileSearchbar";
import TradeMark from "@/components/shareUi/TradeMark";

// import StickyCart from "@/components/common/sticky";



const quicksand = Inter({
  weight: ['300', '400', '500', '600', '700', "800", "900"],
  subsets: ['latin'],
  display: 'swap',
});



export async function generateMetadata(): Promise<Metadata> {
  const baseUrl ='https://www.mustaqbalzamzam.com';

  return {
    metadataBase: new URL(baseUrl),

    title: {
      default: 'Mustaqbal Zamzam',
      template: '%s | Mustaqbal Zamzam',
    },

    description:
      'Buy laptops, mobiles & electronics accessories in Dubai from Mustaqbal Zamzam. Genuine products, best prices & fast delivery across UAE.',

    alternates: {
      canonical: '/',
    },

    icons: {
      icon: '/favicon.ico',
      shortcut: '/favicon.ico',
      apple: '/favicon.ico',
    },

    openGraph: {
      type: 'website',
      locale: 'en_AE',
      url: baseUrl,
      siteName: 'Mustaqbal Zamzam',
      title: 'Mustaqbal Zamzam',
      description:
        'Shop laptops, mobiles & accessories online in Dubai. Best deals, genuine products & fast UAE delivery.',
      images: [
        {
          url: '/images/og-banner.jpg', 
          width: 1200,
          height: 630,
          alt: 'Mustaqbal Zamzam',
        },
      ],
    },

    twitter: {
      card: 'summary_large_image',
      title: 'Mustaqbal Zamzam | Dubai Electronics Store',
      description:
        'Buy laptops, mobiles & accessories online in Dubai. Best prices & fast delivery.',
      images: ['/images/og-banner.jpg'],
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}




export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" >
      <body
        className={`${quicksand.className}  antialiased`}
      >
        <WebsiteSettingProvider>
          <ReduxProvider>
            <AuthProvider>
              <LocationProvider>
                {/* <TopNavbar></TopNavbar> */}
                <Navbar></Navbar>
                {/* <StickyCart></StickyCart> */}
                <div className="sticky w-full z-50 top-0">
                  <MobileSearchBar></MobileSearchBar>

                </div>


                <div className="md:sticky w-full bg-white top-0 z-30 hidden md:block ">

                  <ThirdNavbar></ThirdNavbar>

                </div>
                <hr />
                <div className="min-h-screen mt-2">
                  <Loader></Loader>

                  {children}

                  <Toaster position="top-center" />
                </div>

                <Footer></Footer>
                <TradeMark></TradeMark>
                <MobileMenuBar></MobileMenuBar>

                {/* Tabby Scripts */}
                <script src="https://checkout.tabby.ai/tabby-promo.js" defer></script>
                <script src="https://checkout.tabby.ai/tabby-checkout.js" defer></script>

              </LocationProvider>


            </AuthProvider>


          </ReduxProvider>



        </WebsiteSettingProvider>


      </body>
    </html>
  );
}
