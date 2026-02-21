import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';

interface LocationState {
    region: string;
    name: string,
    phone: string,
    lat: number;
    lng: number;
    country: string;
    address: string;
    city: string;
}

interface Location {
    myLocation: LocationState[],
    country: string,
    lat: number,
    lng: number,
}

const initialState: Location = {
    myLocation: [],
    country: "Bangladesh",
    lat: 25.2854,
    lng: 51.5310,
};

// export const updateLocationAsync = createAsyncThunk(
//     'location/updateLocation',
//     async ({ lat, lng }: { lat: number; lng: number }) => {
//         return { lat, lng };
//     }
// );

const locationSlice = createSlice({
    name: 'location',
    initialState,
    reducers: {

        setLocationInRedux: (state, action: PayloadAction<LocationState>) => {
            const isExists = state.myLocation.some((location) => location.lat === action.payload.lat && location.lng === action.payload.lng)
            if (isExists) {
                toast.error("already this location selected")
                return;
            }

            if (!isExists) {
                state.myLocation.push(action.payload)
                toast.success("Successfully added")
            }
        },

        removeLocation: (state, action: PayloadAction<{ lat: number; lng: number }>) => {
            state.myLocation = state.myLocation.filter(
                loc => !(loc.lat === action.payload.lat && loc.lng === action.payload.lng)
            );
        },
    },
    // extraReducers: (builder) => {
    //     builder.addCase(updateLocationAsync.fulfilled, (state, action) => {
    //         state.lat = action.payload.lat;
    //         state.lng = action.payload.lng;
    //     });
    // }
});

export const { setLocationInRedux, removeLocation } = locationSlice.actions
export default locationSlice.reducer;