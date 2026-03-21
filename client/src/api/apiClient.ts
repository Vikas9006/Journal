import axiosInstance from "@/api/axiosInstance";

export const apiClient = async <TResponse, TRequest = unknown>({
  url,
  method = "GET",
  data,
  params,
}: {
  url: string;
  method?: "GET" | "POST" | "PUT" | "DELETE";
  data?: TRequest;
  params?: any;
}): Promise<TResponse> => {
  const response = await axiosInstance({
    url: `${axiosInstance.defaults.baseURL}/${url}`,
    method,
    data,
    params,
  });

  return response.data;
};
