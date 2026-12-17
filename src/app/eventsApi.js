import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_KEY = "Ruth";

export const eventsApi = createApi({
  reducerPath: "eventsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://adi-teacher-api.onrender.com",
    prepareHeaders: (headers) => {
      headers.set("x-api-key", API_KEY);
      return headers;
    },
  }),
  tagTypes: ["Events"],
  endpoints: (builder) => ({
    getEvents: builder.query({
      query: () => "/events",
      providesTags: ["Events"],
    }),
    addEvent: builder.mutation({
      query: (newEvent) => ({
        url: "/events",
        method: "POST",
        body: newEvent,
      }),
      invalidatesTags: ["Events"],
    }),
  }),
});

export const { useGetEventsQuery, useAddEventMutation } = eventsApi;
