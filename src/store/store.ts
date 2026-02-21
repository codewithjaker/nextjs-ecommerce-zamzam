'use client';

import {  configureStore } from '@reduxjs/toolkit';
import homeReducer from './slices/homeSlice';
import cartReducer from './slices/cartSlice';
import authReducer from './slices/authSlice';
import locationReducer from './slices/locationSlice';
import viewReducer from './slices/viewSlice'
import websiteSettingReducer from './slices/websiteSlice';
import shopReducer from './slices/shopSlice';
import  searchReducer from "./slices/searchSlice";
import offerSlice from "./slices/offerSlice";
import {
    persistStore,
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage'; 
import compareReducer from './slices/compareslice'




const locationPersistConfig = {
    key: 'location',
    storage,
};
const viewPersistConfig = {
    key: 'view_zam_zam',
    storage,
};
const comparePersistConfig = {
    key: 'compare',
    storage,
};
const cartPersistConfig = {
    key: 'compare',
    storage,
};


const persistedReducerCart = persistReducer(cartPersistConfig, cartReducer);
const persistedReducer = persistReducer(locationPersistConfig, locationReducer);
const viewPersistedReducer = persistReducer(viewPersistConfig, viewReducer);
const comparePersistedReducer = persistReducer(comparePersistConfig, compareReducer);
export const store = configureStore({
    reducer: {
        data: homeReducer,
        cart: persistedReducerCart,
        auth: authReducer,
        view_zam_zam: viewPersistedReducer,
        location: persistedReducer,
        compare_zam_zam: comparePersistedReducer,
        website_setting_zam_zam: websiteSettingReducer,
        shop: shopReducer,
        search: searchReducer,
        offer: offerSlice
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});



export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;