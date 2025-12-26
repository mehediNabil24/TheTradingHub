import baseApi from "@/redux/api/baseApi";


const ReviewApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get Admin
  getReview: builder.query({
  query: () => ({
    url: `/testimonials`, // replace :id with actual admin id
    method: "GET",
  }),
  providesTags: ['Review'],
}),




    // Update Admin API (PATCH)
    updateReview: builder.mutation({
      query: ({body,id}) => ({
        url: `/testimonials/${id}`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['Review'],
    }),




    addReview: builder.mutation({
      query: (body) => ({
        url: "/testimonials",
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Review'],
    }),

    deleteReview: builder.mutation({
      query: (id) => ({
        url: `/testimonials/${id}`,
        method: 'DeLETE',
      }),
      invalidatesTags: ['Review'],
    }),
  }),
  overrideExisting: false,
});

export const {
    useGetReviewQuery,
    useUpdateReviewMutation,
    useAddReviewMutation,
    useDeleteReviewMutation
    

  

 
} = ReviewApi;

export default ReviewApi;
