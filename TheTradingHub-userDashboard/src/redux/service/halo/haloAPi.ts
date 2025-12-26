//@typescript-eslint/no-explicit-any 
import baseApi from "@/redux/api/baseApi";
const haloApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // add order api 
   

    // get all status
    getAllStatus: builder.query({
      query: () => ({
        url: "/googlesheet/status",
        method: "GET",
     
      }),
      providesTags: ['Halo'],
    }),

    //  get economi events
    getEcoNewsEvent: builder.query({
      query: () => ({
        url: `/googlesheet/event-today`,
        method: "GET",

      }),
      providesTags: ['Halo'],
    }),

    //  get economi events
    getNewsEvent: builder.query({
      query: () => ({
        url: `/googlesheet/news`,
        method: "GET",

      }),
      providesTags: ['Halo'],
    }),
    //  get trade prediction
    getTradePrediction: builder.query({
      query: () => ({
        url: `/googlesheet/trade-prediction`,
        method: "GET",

      }),
      providesTags: ['Halo'],
    }),
    

  


   
  }),
  overrideExisting: false,
});

export const {
    useGetAllStatusQuery,
    useGetEcoNewsEventQuery,
    useGetNewsEventQuery,
    useGetTradePredictionQuery

} = haloApi;

export default haloApi;
