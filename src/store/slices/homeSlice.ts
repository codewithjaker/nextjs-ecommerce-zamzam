/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-expressions */
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { apiService } from '@/services/api.service';
import { ProductQueryParams, SellerRequestParams, shopParams, StoreState } from '@/types/home';

const initialState: StoreState = {
    groups: [],
    categories: [],
    products: [],
    related_products: [],
    shops: [],
    sliders: [],
    featureProducts: [],
    featureProductsHome: [],
    newarrivalProductsHome: [],
    forYouProducts: [],
    forYouProductsHome: [],
    popularProducts: [],
    popularProductsHome: [],
    newarrivalProducts: [],
    trendingProducts: [],
    groupShops: [],
    brands: [],
    offers: [],
    singleProduct: null,
    single_group: null,
    loading: false,
    error: null,
    status_code: null,
    loadingStates: {
        groups: true,
        categories: true,
        products: true,
        shops: true,
        sliders: true,
        featureProducts: true,
        featureProductsHome: true,
        forYouProducts: true,
        forYouProductsHome: true,
        popularProducts: true,
        popularProductsHome: true,
        newarrivalProducts: true,
        trendingProducts: true,
        trendingProductsHome: true,
        single_group: true,
        newArrival: true,
        trending: true,
        groupShops: true,
        brands: true,
        offers: true,
        singleProduct: true,
        singleGroup: true,
        createSeller: false,
        getFaq: false,
        faq: false
    },
    trendingProductsHome: [],
    faq_list: []
};
// Sequential data fetching thunk
export const fetchInitialData = createAsyncThunk(
    'data/fetchInitialData',
    async (_, { dispatch }) => {
        try {
            // Fetch essential data first
            await dispatch(fetchOffers()).unwrap();
            await dispatch(fetchGroups()).unwrap();
            // await dispatch(fetchSliders()).unwrap();
            // await dispatch(fetchCategories()).unwrap();



            // Fetch product data in parallel after essential data
            const productParams = { page: 1, per_page: 12,country:null};
            // await Promise.all([
                // await dispatch(fetchForYouProducts(productParams)).unwrap(),
                // await dispatch(fetchPopularProducts(productParams)).unwrap(),
                await dispatch(fetchTrendingNowProducts(productParams)).unwrap(),
                await dispatch(fetchNewArrivalProducts(productParams)).unwrap(),
                await dispatch(fetchNewArrivalProductsHome(productParams)).unwrap();
            await dispatch(fetchFeatureProducts(productParams)).unwrap(),
            await dispatch(fetchFeatureProductsHome(productParams)).unwrap(),
            await dispatch(fetchForYouProductsHome(productParams)).unwrap();
            await dispatch(fetchPopularProductsHome(productParams)).unwrap();
            await dispatch(fetchTrendingNowProductsHome(productParams)).unwrap();
            // ]);
            // Fetch Last data
            await dispatch(fetchBrands()).unwrap();



            return 'completed';
        } catch (error) {
            throw error;
        }
    }
);

export const fetchNewArrivalProductsHome = createAsyncThunk(
    'data/fetchNewArrivalProductsHome',
    async ({ page, per_page, country }: { page: number, per_page: number, country: string | null }) => {
        const response = await apiService.getNewArrivalProducts(page, per_page, country);
        return response;
    }
);



export const fetchGroups = createAsyncThunk(
    'data/fetchGroups',
    async () => {
        const response = await apiService.getGroups();
        return response;
    }
);
export const fetchRelatedProducts = createAsyncThunk(
    'data/fetchRelatedProducts',
    async (params: ProductQueryParams) => {
        const response = await apiService.getRelatedProducts(params);
        return response;
    }
);

export const fetchCategories = createAsyncThunk(
    'data/fetchCategories',
    async () => {
        const response = await apiService.getCategories();
        return response;
    }
);

export const fetchProducts = createAsyncThunk(
    'data/fetchProducts',
    async (params: ProductQueryParams) => {
        const response = await apiService.getProducts(params);
        return response;
    }
);

export const fetchShops = createAsyncThunk(
    'data/fetchShops',
    async (params: shopParams) => {
        const response = await apiService.getShops(params);
        return response;
    },
);

export const fetchFeatureProducts = createAsyncThunk(
    'data/fetchFeatureProducts',
    async ({ page, per_page, country }: { page: number, per_page: number, country: string | null }) => {
        const response = await apiService.getFeatureProducts(page, per_page, country);
        return response;
    },
);


export const fetchFeatureProductsHome = createAsyncThunk(
    'data/fetchFeatureProductsHome',
    async ({ page, per_page, country }: { page: number, per_page: number, country: string | null }) => {
        const response = await apiService.getFeatureProducts(page, per_page, country);
        return response;
    },
);

export const fetchForYouProducts = createAsyncThunk(
    'data/fetchForYouProducts',
    async ({ page, per_page, country }: { page: number, per_page: number, country: string | null }) => {
        const response = await apiService.getForYouProducts(page, per_page, country);
        return response;
    },
);
export const fetchForYouProductsHome = createAsyncThunk(
    'data/fetchForYouProductsHome',
    async ({ page, per_page, country }: { page: number, per_page: number, country: string | null }) => {
        const response = await apiService.getForYouProducts(page, per_page, country);
        return response;
    },
);

export const fetchPopularProducts = createAsyncThunk(
    'data/fetchPopularProducts',
    async ({ page, per_page, country }: { page: number, per_page: number, country: string | null }) => {
        const response = await apiService.getPopularProducts(page, per_page, country);
        return response;
    },
);
export const fetchPopularProductsHome = createAsyncThunk(
    'data/fetchPopularProductsHome',
    async ({ page, per_page, country }: { page: number, per_page: number, country: string | null }) => {
        const response = await apiService.getPopularProducts(page, per_page, country);
        return response;
    },
);

export const fetchSliders = createAsyncThunk(
    'data/fetchSliders',
    async () => {
        const response = await apiService.getSliders();
        return response;
    }
);
export const fetchBrands = createAsyncThunk(
    'data/fetchBrands',
    async () => {
        const response = await apiService.getBrands();
        return response;
    }
);
export const fetchOffers = createAsyncThunk(
    'data/fetchOffers',
    async () => {
        const response = await apiService.getOffers();
        return response;
    }
);
export const fetchNewArrivalProducts = createAsyncThunk(
    'data/fetchNewArrivalProducts',
    async ({ page, per_page, country }: { page: number, per_page: number, country: string | null }) => {
        const response = await apiService.getNewArrivalProducts(page, per_page, country);
        return response;
    }
);
export const fetchTrendingNowProducts = createAsyncThunk(
    'data/fetchTrendingNowProducts',
    async ({ page, per_page, country }: { page: number, per_page: number, country: string | null }) => {
        const response = await apiService.getTrendingProducts(page, per_page, country);
        return response;
    }
);
export const fetchTrendingNowProductsHome = createAsyncThunk(
    'data/fetchTrendingNowProductsHome',
    async ({ page, per_page, country }: { page: number, per_page: number, country: string | null }) => {
        const response = await apiService.getTrendingProducts(page, per_page, country);
        return response;
    }
);
export const fetchGroupShops = createAsyncThunk(
    'data/fetchGroupShops',
    async ({ id, lat, lng }: { id: string, lat?: number, lng?: number }) => {
        try {
            const response = await apiService.getGroupShops(id, lat, lng);
            return response;
        } catch (error) {
            throw error;
        }
    }
);
export const fetchSingleProduct = createAsyncThunk(
    'data/fetchSingleProduct',
    async (params: ProductQueryParams) => {
        try {
            const response = await apiService.findSingleProduct(params);

            return response;
        } catch (error) {
            throw error;
        }
    }
);
export const singleGroup = createAsyncThunk(
    "fetch/singleGroup",
    async ({ id }: { id: number | string | null }) => {
        try {
            const response = await apiService.findGroup(id);
            return response;
        } catch (error) {
            throw error;
        }
    }
);

export const getFaq = createAsyncThunk(
    "fetch/getFaq",
    async () => {
        try {
            const response = await apiService.getFaq();
            return response;
        } catch (error) {
            throw error;
        }
    }
);


export const storeSeller = createAsyncThunk(
    "fetch/storeSeller",
    async (params: SellerRequestParams) => {
        try {
            const response = await apiService.storeSeller(params);
            return response;
        } catch (error) {
            throw error;
        }
    }
);

const homeSlice = createSlice({
    name: 'data',
    initialState,
    reducers: {
        resetState: (state) => {
            return { ...initialState };
        },
        clearError: (state) => {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Groups
            .addCase(fetchGroups.pending, (state) => {
                state.loadingStates.groups = true;
            })
            .addCase(fetchGroups.fulfilled, (state, action) => {
                state.groups = action.payload;
                state.loadingStates.groups = false;
            })
            .addCase(fetchGroups.rejected, (state, action) => {
                state.loadingStates.groups = false;
                state.error = action.error.message || '';
            })
            // Categories
            .addCase(fetchCategories.pending, (state) => {
                state.loadingStates.categories = true;
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.categories = action.payload;
                state.loadingStates.categories = false;
            })
            .addCase(fetchCategories.rejected, (state, action) => {
                state.loadingStates.categories = false;
                state.error = action.error.message || '';
            })
            // Products
            .addCase(fetchProducts.pending, (state) => {
                state.loadingStates.products = true;
                state.products = [];
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.products = action.payload;
                state.loadingStates.products = false;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loadingStates.products = false;
                state.products = [];
                state.error = action.error.message || '';
            })
            .addCase(fetchRelatedProducts.pending, (state) => {
                state.loading = true;
                state.related_products = []
            })
            .addCase(fetchRelatedProducts.fulfilled, (state, action) => {
                state.related_products = action.payload;
                state.loading = false

            })
            .addCase(fetchRelatedProducts.rejected, (state, action) => {
                state.loading = false;
                state.related_products = []
                state.error = action.error.message || ""
            })

            // Shops
            .addCase(fetchShops.pending, (state) => {
                state.loadingStates.shops = true;
            })
            .addCase(fetchShops.fulfilled, (state, action) => {
                state.shops = action.payload;
                state.loadingStates.shops = false;
            })
            .addCase(fetchShops.rejected, (state, action) => {
                state.loadingStates.shops = false;
                state.error = action.error.message || '';
            })
            // slider
            .addCase(fetchSliders.pending, (state) => {
                state.loadingStates.sliders = true;
            })
            .addCase(fetchSliders.fulfilled, (state, action) => {
                state.sliders = action.payload;
                state.loadingStates.sliders = false;
            })
            .addCase(fetchSliders.rejected, (state, action) => {
                state.loadingStates.sliders = false;
                state.error = action.error.message || '';
            })
            // FeatureProduct
            .addCase(fetchFeatureProducts.pending, (state) => {
                state.loadingStates.featureProducts = true;
            })

            .addCase(fetchFeatureProducts.fulfilled, (state, action) => {
                state.featureProducts = action.payload.data;
                state.loadingStates.featureProducts = false;
            })
            .addCase(fetchFeatureProducts.rejected, (state, action) => {
                state.loadingStates.featureProducts = false;
                state.error = action.error.message || '';
            }).addCase(fetchNewArrivalProductsHome.pending, (state) => {
            state.loadingStates.newarrivalProductsHome = true;
                }).addCase(fetchNewArrivalProductsHome.fulfilled, (state, action) => {
                    state.newarrivalProductsHome = action.payload.data;
                    state.loadingStates.newarrivalProductsHome = false;
                })
            .addCase(fetchNewArrivalProductsHome.rejected, (state, action) => {
                state.loadingStates.newarrivalProductsHome = false;
                state.error = action.error.message || '';
            })
            // fetch feature product  home
            .addCase(fetchFeatureProductsHome.pending, (state) => {
                state.loadingStates.featureProductsHome = true;
            })

            .addCase(fetchFeatureProductsHome.fulfilled, (state, action) => {
                state.featureProductsHome = action.payload.data;
                state.loadingStates.featureProductsHome = false;
            })
            .addCase(fetchFeatureProductsHome.rejected, (state, action) => {
                state.loadingStates.featureProductsHome = false;
                state.error = action.error.message || '';
            })
            // Brands
            .addCase(fetchBrands.pending, (state) => {
                state.loadingStates.brands = true;
            })
            .addCase(fetchBrands.fulfilled, (state, action) => {
                state.brands = action.payload;
                state.loadingStates.brands = false;
            })
            .addCase(fetchBrands.rejected, (state, action) => {
                state.loadingStates.brands = false;
                state.error = action.error.message || '';
            })
            // ForYouProducts
            .addCase(fetchForYouProducts.pending, (state) => {
                state.loadingStates.forYouProducts = true;
            })
            .addCase(fetchForYouProducts.fulfilled, (state, action) => {
                state.forYouProducts = action.payload.data;
                state.loadingStates.forYouProducts = false;
            })
            .addCase(fetchForYouProducts.rejected, (state, action) => {
                state.loadingStates.forYouProducts = false;
                state.error = action.error.message || '';
            })

            // for-you product
            .addCase(fetchForYouProductsHome.pending, (state) => {
                state.loadingStates.forYouProductsHome = true;
            })
            .addCase(fetchForYouProductsHome.fulfilled, (state, action) => {
                state.forYouProductsHome = action.payload.data;
                state.loadingStates.forYouProductsHome = false;
            })
            .addCase(fetchForYouProductsHome.rejected, (state, action) => {
                state.loadingStates.forYouProductsHome = false;
                state.error = action.error.message || '';
            })
            // PopularProducts
            .addCase(fetchPopularProducts.pending, (state) => {
                state.loadingStates.popularProducts = true;
            })
            .addCase(fetchPopularProducts.fulfilled, (state, action) => {
                state.popularProducts = action.payload.data;
                state.loadingStates.popularProducts = false;
            })
            .addCase(fetchPopularProducts.rejected, (state, action) => {
                state.loadingStates.popularProducts = false;
                state.error = action.error.message || '';
            })
            .addCase(fetchPopularProductsHome.pending, (state) => {
                state.loadingStates.popularProductsHome = true;
            })
            .addCase(fetchPopularProductsHome.fulfilled, (state, action) => {
                state.popularProductsHome = action.payload.data;
                state.loadingStates.popularProductsHome = false;
            })
            .addCase(fetchPopularProductsHome.rejected, (state, action) => {
                state.loadingStates.popularProductsHome = false;
                state.error = action.error.message || '';
            })
            // Offers
            .addCase(fetchOffers.pending, (state) => {
                state.loadingStates.offers = true;
            })
            .addCase(fetchOffers.fulfilled, (state, action) => {
                state.offers = action.payload;
                state.loadingStates.offers = false;
            })
            .addCase(fetchOffers.rejected, (state, action) => {
                state.loadingStates.offers = false;
                state.error = action.error.message || '';
            })
            // New arrival product
            .addCase(fetchNewArrivalProducts.pending, (state) => {
                state.loadingStates.newarrivalProducts = true;
            })
            .addCase(fetchNewArrivalProducts.fulfilled, (state, action) => {
                state.newarrivalProducts = action.payload.data;
                state.loadingStates.newarrivalProducts = false;
            })
            .addCase(fetchNewArrivalProducts.rejected, (state, action) => {
                state.loadingStates.newarrivalProducts = false;
                state.error = action.error.message || '';
            })
            // trending product
                .addCase(fetchTrendingNowProducts.pending, (state) => {
                    state.loadingStates.trendingProducts = true;
                })

                .addCase(fetchTrendingNowProducts.fulfilled, (state, action) => {
                    state.trendingProducts = action.payload.data;
                    state.loadingStates.trendingProducts = false;
            })
            .addCase(fetchTrendingNowProducts.rejected, (state, action) => {
                state.loadingStates.trendingProducts = false;
                state.error = action.error.message || '';
            })
            // trending product
            .addCase(fetchTrendingNowProductsHome.pending, (state) => {
                state.loadingStates.trendingProductsHome = true;
            })

            .addCase(fetchTrendingNowProductsHome.fulfilled, (state, action) => {
                state.trendingProductsHome = action.payload.data;
                state.loadingStates.trendingProductsHome = false;
            })
            .addCase(fetchTrendingNowProductsHome.rejected, (state, action) => {
                state.loadingStates.trendingProductsHome = false;
                state.error = action.error.message || '';
            })
            // Group wise shop
            .addCase(fetchGroupShops.pending, (state) => {
                state.loadingStates.groupShops = true;
            })
            .addCase(fetchGroupShops.fulfilled, (state, action) => {
                state.groupShops = action.payload;
                state.loadingStates.groupShops = false;
            })
            .addCase(fetchGroupShops.rejected, (state, action) => {
                state.loadingStates.groupShops = false;
                state.error = action.error.message || '';
            })
            // Single Product
            .addCase(fetchSingleProduct.pending, (state) => {
                state.loadingStates.singleProduct = true;
                state.singleProduct = null;
            })
            .addCase(fetchSingleProduct.fulfilled, (state, action) => {
                state.singleProduct = action.payload;
                state.loadingStates.singleProduct = false;
            })
            .addCase(fetchSingleProduct.rejected, (state, action) => {
                state.loadingStates.singleProduct = false;
                state.singleProduct = null;
                state.error = action.error.message || '';
            })
            // Single singleGroup
            .addCase(singleGroup.pending, (state) => {
                state.loadingStates.single_group = true;
                state.single_group = null;
            })
            .addCase(singleGroup.fulfilled, (state, action) => {
                state.single_group = action.payload;
                state.loadingStates.single_group = false;
            })
            .addCase(singleGroup.rejected, (state, action) => {
                state.loadingStates.single_group = false;
                state.single_group = null;
                state.error = action.error.message || '';
            })
            .addCase(getFaq.pending, (state) => {
                state.loadingStates.faq = true;
                state.faq_list = [];
            })
            .addCase(getFaq.fulfilled, (state, action) => {
                state.faq_list = action.payload;
                state.loadingStates.faq = false;
            })
            .addCase(getFaq.rejected, (state, action) => {
                state.loadingStates.faq = false;
                state.error = action.error.message || '';
            })

            //create seller
            .addCase(storeSeller.pending, (state) => {
                state.loadingStates.createSeller = false;
        
            })
            .addCase(storeSeller.fulfilled, (state, action) => {
                console.log('test',action.payload);
                
                state.loadingStates.createSeller = true;
                state.status_code = action.payload.status_code;
            })
            .addCase(storeSeller.rejected, (state, action) => {
                state.loadingStates.createSeller = false;
                state.error = action.error.message || '';
            })
            ;

    },
});


export const { resetState, clearError } = homeSlice.actions;
export default homeSlice.reducer;