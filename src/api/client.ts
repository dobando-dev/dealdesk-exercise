import axios, { AxiosError } from 'axios';
import { getAccessToken } from './auth';
import type { ApiError } from '../types';

export const apiClient = axios.create({
  baseURL: '/api',
  timeout: 10_000,
});

apiClient.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${getAccessToken()}`;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiError>) => {
    const apiError: ApiError = {
      message: error.response?.data?.message ?? error.message ?? 'Unexpected error',
      code: error.response?.data?.code ?? String(error.response?.status ?? 'NETWORK'),
    };
    return Promise.reject(apiError);
  },
);
