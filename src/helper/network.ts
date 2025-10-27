import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api/v1',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
}); 

api.defaults.withCredentials = true;

// api.interceptors.request.use(function(response){
//   // Add authorization token to headers
//   // const token = localStorage.getItem('token');
//   // if (token) {
//   //   response.headers['Authorization'] = `Bearer ${token}`;
//   // }
//   // return response;
// },function(error){
//   // Handle request error
//   const status = error.response ? error.response.status : 500;
//   const message = error.response ? error.response.data.message : 'Network Error';
//   switch (status) {
//     case 401:
//       // Handle unauthorized error
//       localStorage.removeItem('token');
//       window.location.href = '/login';  
//       break;
  
//     default:
//       break;
//   }
//   return Promise.reject(error);
// });

export const get = async <T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
  return api.get<T>(url, config);
};

export const post = async <T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
  return api.post<T>(url, data, config);
};

export const put = async <T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
  return api.put<T>(url, data, config);
};

export const del = async <T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
  return api.delete<T>(url, config);
};

export default {
  get,
  post,
  put,
  del,  
}