import baseApi from "@/redux/api/baseApi";

const appPassword = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // Example query (remove if not needed)
    getPassword: build.query({
      query: () => ({
        url: "/email-auth-chnage",
        method: "GET",
      }),
    }),

    // Example mutation (remove if not needed)
    updatedAppPassword: build.mutation({
      query: ({
        id,
        data,
      }: {
        id: string;
        data: { email: string; password: string };
      }) => ({
        url: `/email-auth-chnage/${id}`,
        method: "PATCH",
        body: data,
      }),
    }),
  }),
  overrideExisting: false,
});

export const { useGetPasswordQuery, useUpdatedAppPasswordMutation } =
  appPassword;
