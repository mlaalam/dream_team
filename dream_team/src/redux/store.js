import { configureStore } from "@reduxjs/toolkit"
import { auth } from "./services/auth"
import { serviceApi } from "./services/servicesApi";



export const store = configureStore({
    reducer: {
    
      [auth.reducerPath]: auth.reducer,
      [serviceApi.reducerPath]: serviceApi.reducer,
        
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(auth.middleware).concat(serviceApi.middleware),
});