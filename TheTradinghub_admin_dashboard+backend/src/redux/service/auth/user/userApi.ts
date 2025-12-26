/* eslint-disable @typescript-eslint/no-explicit-any */
//@typescript-eslint/no-explicit-any
import baseApi from "@/redux/api/baseApi";
const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // add order api
    addUser: builder.mutation({
      query: (body) => ({
        url: "/customer-add",
        method: "POST",
        body,
      }),
      invalidatesTags: ["User"],
    }),

    // get all status
    getAllUser: builder.query({
      query: () => ({
        url: "/customer-add",
        method: "GET",
      }),
      providesTags: ["User"],
    }),

    updateUserOrder: builder.mutation({
      query: (body) => ({
        url: `/customer-add`,
        method: "PUT",
        body: {
          ...body,
        },
      }),
      invalidatesTags: ["User"],
    }),

    updateUserName: builder.mutation({
      query: ({ body, id }) => ({
        url: `/customer-add/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["User"],
    }),

    // post notification
    addNotification: builder.mutation({
      query: (body) => ({
        url: "/notification",
        method: "POST",
        body,
      }),
      invalidatesTags: ["User"],
    }),

    // add dropdown
    addDropDown: builder.mutation({
      query: (body) => ({
        url: "/connectaccount-dropdown",
        method: "POST",
        body,
      }),
      invalidatesTags: ["User"],
    }),

    addDropDownNo: builder.mutation({
      query: (body) => ({
        url: "/connectaccount-dropdown/box-number",
        method: "POST",
        body,
      }),
      invalidatesTags: ["User"],
    }),

    //  get economi events
    getDropDown: builder.query({
      query: () => ({
        url: `/connectaccount-dropdown`,
        method: "GET",
      }),
      providesTags: ["User"],
    }),

    updateDropDown: builder.mutation({
      query: ({ body }) => ({
        url: `/connectaccount-dropdown/update-ordering-index`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["User"],
    }),

    deleteDropdown: builder.mutation({
      query: (id) => ({
        url: `/connectaccount-dropdown/${id}`,
        method: "DeLETE",
      }),
      invalidatesTags: ["User"],
    }),

    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/customer-add/${id}`,
        method: "DeLETE",
      }),
      invalidatesTags: ["User"],
    }),

    //  get economi events
    getNewsEvent: builder.query({
      query: () => ({
        url: `/google-sheet/news-event-today`,
        method: "GET",
      }),
      providesTags: ["User"],
    }),
    //  get trade prediction
    getTradePrediction: builder.query({
      query: () => ({
        url: `/google-sheet/trade-prediction`,
        method: "GET",
      }),
      providesTags: ["User"],
    }),
    newPassword: builder.mutation({
      query: (data: any) => ({
        url: `/set-new-password`,
        method: "POST",
        body: data
      }),
      invalidatesTags: ["User"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useAddUserMutation,
  useGetAllUserQuery,
  useAddNotificationMutation,
  useAddDropDownMutation,
  useGetDropDownQuery,
  useDeleteDropdownMutation,
  useAddDropDownNoMutation,
  useDeleteUserMutation,
  useUpdateDropDownMutation,
  useUpdateUserOrderMutation,
  useUpdateUserNameMutation,
  useNewPasswordMutation
} = userApi;

export default userApi;
