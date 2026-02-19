import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:3000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
  //   this allows cookies to send/received, backend uses httpOnly cookie for jwt
  withCredentials: true,
});

apiClient.interceptors.request.use(
  (config) => {
    console.log(`${config.method?.toLocaleUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

apiClient.interceptors.response.use(
  (response) => {
    console.log(`Response from ${response.config.url}`, response.data);
    return response;
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response;

      switch (status) {
        case 401:
          console.error("Unauthorized- Please login again");
          break;
        case 403:
          console.error("Forbidden- No access");
          break;
        case 404:
          console.error("Not Found");
          break;
        case 500:
          console.error("Server Error");
          break;
        default:
          console.error(`Error: ${data.message || "Unknown error"}`);
      }
    } else if (error.request) {
      console.error("No response form server");
    } else {
      console.error("Request setup error", error.message);
    }
    return Promise.reject(error);
  },
);

export default apiClient;
