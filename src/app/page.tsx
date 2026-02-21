/* eslint-disable @typescript-eslint/no-unused-vars */
"use client"
import MobileCategoryList from "@/components/common/MobileCategoryList";
import RecentlyViewed from "@/components/common/viewProduct";
import ProductTabs from "@/components/HomeUi/CategoryProduct";
import CategorySection from "@/components/HomeUi/CategoryWithData";
import CategoryWithData from "@/components/HomeUi/CategoryWithData";
import CombinedCategoriesProductsPage from "@/components/HomeUi/CategoryWithProduct";

import DailyBestSell from "@/components/HomeUi/DailyBestSell";
import DealsOfTheDay from "@/components/HomeUi/DealsOftheDay";
import { Slider } from "@/components/HomeUi/Header";
import HeaderCard from "@/components/HomeUi/HeaderCard";
import OfferedModal from "@/components/HomeUi/OfferedModal";
import Offer from "@/components/HomeUi/Offers";
import Shops from "@/components/HomeUi/Shops";
import SponsorLogos from "@/components/HomeUi/SponserLogo";
import FeatureCard from "@/components/HomeUi/State";
import PopularForYouItem from "@/components/HomeUi/TrendingItem";
import HomeGroups from "@/components/sideBar/HomeCateGory";
import { initializeCart } from "@/store/slices/cartSlice";
import {fetchInitialData, fetchShops, fetchSliders} from "@/store/slices/homeSlice";
import { AppDispatch, RootState } from "@/store/store";
import {useEffect, useState} from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import Maintenance from "../components/common/Maintance";


export default function Home() {
    const dispatch = useDispatch<AppDispatch>();
    const locationState = useSelector((state: RootState) => state.location);
    const {
        groups, shops, sliders, featureProducts,featureProductsHome, forYouProductsHome,
        popularProductsHome,  trendingProductsHome,newarrivalProducts,
        brands, offers, loading, error, loadingStates
    } = useSelector((state: RootState) => state.data);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [activeTab, setActiveTab] = useState("forYou");

    useEffect(() => {
        const is_redirect = localStorage.getItem('is_redirect');
        let timesec = is_redirect ? 0: 800;
        console.log(is_redirect,'is_redirect');

        const timeout = setTimeout(() => {
            const prevCountry = localStorage.getItem('selectedCountry');
            const countryChanged = prevCountry !== locationState.country;
            // console.log(countryChanged,'countryChanged');

            if (!groups.length || is_redirect || !brands.length) {
                dispatch(fetchInitialData());
                if(is_redirect){
                    localStorage.removeItem('is_redirect');
                }
            }

            if(locationState.country) {
                localStorage.setItem('selectedCountry', locationState.country);
            }

        }, timesec);

        return () => clearTimeout(timeout);
    }, [groups.length]);

    useEffect(() => {
        if(!sliders.length){
            dispatch(fetchSliders());
        }
    }, [dispatch, sliders.length]);

    useEffect(() => {
        if (locationState.lat && locationState.lng) {
            dispatch(fetchShops({
                is_rest: true,
                page: 1,
                per_page: 10,
                // lat: locationState.lat,
                // lng: locationState.lng,
                // country: locationState?.country
            }));
        }
    }, [dispatch]);




    return (
    <div >
    
      {/* <OfferedModal offerProduct={featureProducts}></OfferedModal> */}

      <div >
        {/* <div className="hidden md:block ml-3">
          <HomeGroups groups={groups}></HomeGroups>
        </div> */}

        <div className="md:h-[500px] lg:flex gap-2 mx-2 md:ml-2">
          <Slider sliders={sliders}></Slider>
          <HeaderCard offers={offers}></HeaderCard>
        </div>
      </div>
            {/* <Maintenance></Maintenance> */}
      <CategorySection categories={groups}></CategorySection>
        <CombinedCategoriesProductsPage></CombinedCategoriesProductsPage>
      <RecentlyViewed></RecentlyViewed>

      <PopularForYouItem
        forYouProducts={forYouProductsHome}
        popularProducts={popularProductsHome}
      ></PopularForYouItem>
      <div className={`${offers.length===0 && "hidden"}`}>
          <Offer offers={offers}></Offer>
      </div>
     
      <MobileCategoryList categories={groups}></MobileCategoryList>

      <DailyBestSell featureProducts={featureProductsHome}></DailyBestSell>

      <DealsOfTheDay trendingProducts={trendingProductsHome} ></DealsOfTheDay>

      <ProductTabs
        featureProducts={featureProductsHome}
        trendingProducts={trendingProductsHome}
        newarrivalProducts={newarrivalProducts}
      ></ProductTabs>

      {/* <FeatureCard></FeatureCard> */}

      <SponsorLogos brands={brands}></SponsorLogos>
      {/* <Shops shops={shops}></Shops> */}
    </div>
  );
}