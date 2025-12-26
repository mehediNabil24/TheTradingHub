//@typescript-eslint/no-explicit-any 
import baseApi from "@/redux/api/baseApi";
const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // add order api 
    addContact: builder.mutation({
      query: (body) => ({
        url: "/contact-for-customer",
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Contact'],
    }),

    //
     getNotification: builder.query<Notification[], string>({
      query: (email) => ({
        url: `/notification/${email}`,
        method: "GET",
      }),
      providesTags: ["Notification"],
    }),


        changePassword: builder.mutation({
      query: (user) => ({
        url: "/customer-add/auth/change-password",
        method: "POST",
        body: user,
      }),
      invalidatesTags: ["auth"],
    }),

    // get all status
    getMe: builder.query({
      query: () => ({
        url: "/customer-add/auth",
        method: "GET",
     
      }),
      providesTags: ['auth'],
    }),


      updateImage: builder.mutation({
      query: ({body,id}) => ({
        url: `/customer-add/${id}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['auth'],
    }),

     deleteNotification: builder.mutation({
      query: (id) => ({
        url: `/notification/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Notification'],
    }),

       getDropDown: builder.query({
      query: () => ({
        url: `/connectaccount-dropdown`,
        method: "GET",

      }),
      providesTags: ['auth'],
    }),

   // submit drop down from

      addDropDownForm: builder.mutation({
      query: (body) => ({
        url: "/connectaccount-dropdown/connectaccount-post",
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Contact'],
    }),

// social links 
  getPrivacy: builder.query({
  query: () => ({
    url: `/settings`, // replace :id with actual admin id
    method: "GET",
  }),
  providesTags: ['Privacy'],
}),

   
  }),
  overrideExisting: true,
});

export const {
    useAddContactMutation,
    useChangePasswordMutation,
    useGetNotificationQuery,
    useGetMeQuery,
    useUpdateImageMutation,
    useGetDropDownQuery,
    useAddDropDownFormMutation,
    useDeleteNotificationMutation,
    useGetPrivacyQuery

} = userApi;

export default userApi;
