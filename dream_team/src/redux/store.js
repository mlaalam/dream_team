import { configureStore } from "@reduxjs/toolkit"
import { auth } from "./services/auth"
import { serviceApi } from "./services/servicesApi";
import { projectApi } from "./services/projectApi";



export const store = configureStore({
    reducer: {
    
      [auth.reducerPath]: auth.reducer,
      [serviceApi.reducerPath]: serviceApi.reducer,
      [projectApi.reducerPath]: projectApi.reducer,
        
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(auth.middleware).concat(serviceApi.middleware).concat(projectApi.middleware),
});