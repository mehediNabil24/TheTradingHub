//@typescript-eslint/no-explicit-any 
import baseApi from "@/redux/api/baseApi";
const performanceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // add order api 
    addBlog: builder.mutation({
      query: (body) => ({
        url: "/blog/create",
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Halo'],
    }),

    // get all account 
    getAllUserId: builder.query({
      query: (userId) => ({
        url: `/account/number`,
        method: "GET",
        params:{userId}
     
      }),
      providesTags: ['Performance'],
    }),

    getSingleAccount: builder.query({
      query: ({ id, accountNumber, date }) => {
        // 🔹 Debug: log the params
        console.log("getSingleAccount params:", { id, accountNumber, date });

        return {
          url: `/account/find`,
          method: "GET",
          params: { id, accountNumber, date },
        };
      },
      providesTags: ["Performance"],
    }),

 
    

  


   
  }),
  overrideExisting: false,
});

export const {
    useGetAllUserIdQuery,
    useGetSingleAccountQuery
  

} = performanceApi;

export default performanceApi;
