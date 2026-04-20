import axios from "axios";

const APOLLO_BASE_URL = "https://api.apollo.io/v1";

export async function callApollo(endpoint: string, data: any) {
  try {
    const response = await axios.post(
      `${APOLLO_BASE_URL}/${endpoint}`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
          "X-Api-Key": process.env.APOLLO_API_KEY || ""
        }
      }
    );

    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Apollo API Error");
  }
}