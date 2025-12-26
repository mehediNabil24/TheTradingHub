//@typescript-eslint/no-explicit-any 
import baseApi from "@/redux/api/baseApi";
const contactApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
 

    //
     getThankyou: builder.query({
      query: () => ({
        url: `/contact-for-customer`,
        method: "GET",
      }),
      providesTags: ["Contact"],
    }),


   

   
  }),
  overrideExisting: true,
});

export const {
    useGetThankyouQuery
  
} = contactApi;

export default contactApi;
