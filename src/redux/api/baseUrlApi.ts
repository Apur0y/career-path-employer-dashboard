import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

// initialize an empty api service that we'll inject endpoints into later as needed
export const baseUrlApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: `${
      import.meta.env.VITE_BASE_API || "http://172.252.13.71:5005"
    }/api/v1`,
    credentials: "include",
    
    // baseUrl: "http://172.252.13.71:5005/api/v1",
    prepareHeaders: (headers) => {
      // const token  = localStorage.getItem("accessToken")
      const token = Cookies.get("accessToken");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: () => ({}),
  tagTypes: ["Candidates", "JobPosts", "MyJobPosts", "RecentAppliedCandidates"],
});
