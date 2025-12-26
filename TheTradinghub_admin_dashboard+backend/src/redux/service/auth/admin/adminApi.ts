import baseApi from "@/redux/api/baseApi";


const AdminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get Admin
  getAdmin: builder.query({
  query: () => ({
    url: `/admin`, // replace :id with actual admin id
    method: "GET",
  }),
  providesTags: ['Admin'],
}),






    addAdmin: builder.mutation({
      query: (body) => ({
        url: "/admin",
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Admin'],
    }),

     updateAdmin: builder.mutation({
      query: ({body,id}) => ({
        url: `/admin/${id}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Admin'],
    }),

  
   deleteAdmin: builder.mutation({
  query: (id) => ({
    url: `/admin/${id}`,
    method: 'DELETE', // must be uppercase
  }),
  invalidatesTags: ['Admin'],
}),

// get Home page 

getHome:builder.query(
  {
    query: ()=>({
      url:"/home-text-edite",
      method: "GET",
    }),
    providesTags: ["Admin"],

  }
),

// update home 

updateHome:builder.mutation ({
  query: ({body,id})=>({
  url:`/home-text-edite/${id}`,
  method: "PUT",
  body,
}),
invalidatesTags: ["Admin"]
}),


    addChooseList: builder.mutation({
      query: (body) => ({
        url: "/item-list-choose",
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Admin'],
    }),


getChooseList:builder.query(
  {
    query:()=>({
      url:"/item-list-choose",
      method:"GET",
    }),
    providesTags: ["Admin"],
  }
),

    updateChooseList: builder.mutation({
      query: ({body,id}) => ({
        url: `/item-list-choose/${id}`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['Admin'],
    }),


      deleteChooseList: builder.mutation({
  query: (id: string) => ({
    url: `/item-list-choose/${id}`,
    method: 'DELETE', // must be uppercase
  }),
  invalidatesTags: ['Admin'],
}),


     getThankyou: builder.query({
      query: () => ({
        url: `/email-template-text-change`,
        method: "GET",
      }),
      providesTags: ["Admin"],
    }),

    updateThankyou:builder.mutation ({
  query: ({body,id})=>({
  url:`/email-template-text-change/${id}`,
  method: "PUT",
  body,
}),
invalidatesTags: ["Admin"]
}),
     getHomeThankyou: builder.query({
      query: () => ({
        url: `/emailsend/email-template-edite`,
        method: "GET",
      }),
      providesTags: ["Admin"],
    }),

    updateHomeThankyou:builder.mutation ({
  query: ({body,id})=>({
  url:`/emailsend/email-template-edite/${id}`,
  method: "PUT",
  body,
}),
invalidatesTags: ["Admin"]
}),


  }),
  overrideExisting: false,
});

export const {
    useAddAdminMutation,
    useGetAdminQuery,
    useDeleteAdminMutation,
    useUpdateAdminMutation,
    useGetHomeQuery,
    useUpdateHomeMutation,
    useAddChooseListMutation,
    useGetChooseListQuery,
    useDeleteChooseListMutation,
    useUpdateChooseListMutation,
    useGetThankyouQuery,
    useUpdateThankyouMutation,
    useGetHomeThankyouQuery,
    useUpdateHomeThankyouMutation
} = AdminApi;

export default AdminApi;
