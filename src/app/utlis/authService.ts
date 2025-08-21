import axios from "axios";
import { store } from "../redux/store";

const BASEURL = process.env.REACT_APP_API_URL

// import { refreshAccessToken } from "@/redux/features/auth/authThunks";

const customAxios = (contentType:any, dispatch?:any) => {
  const axiosInstance = axios.create({
    baseURL: BASEURL,
    headers: { "Content-Type": contentType },
  });

  axiosInstance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers["Authorization"] = `${token}`;
      }

      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  axiosInstance.interceptors.response.use(
    (response) => {
      return response;
    },
    async (error) => {
      const { config, response: { status } } = error;
      const originalRequest = config;

      if (status && ((status === 401))) {
        localStorage.clear();
        window.location.href = '/';
      }

      //   if ((status === 403 || status === 401) && !originalRequest._retry) {
      //     originalRequest._retry = true;
      //     return new Promise((resolve, reject) => {
      //     //   dispatch(refreshAccessToken())
      //         .then((response:any) => {
      //           const token = response.payload.data.accessToken;
      //           localStorage.setItem('token', token);
      //           axiosInstance.defaults.headers.common['Authorization'] = `${token}`;
      //           originalRequest.headers['Authorization'] = `${token}`;
      //           resolve(axiosInstance(originalRequest));
      //         })
      //         .catch((err:any) => {
      //           reject(err);
      //         })
      //     });
      //   }
      return Promise.reject(error);
    }
  );
  return axiosInstance;
};

export { customAxios };
