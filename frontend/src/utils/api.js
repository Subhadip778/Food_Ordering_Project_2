//centralized API setup

import axios from 'axios';
import qs from 'qs';

const envUrl = import.meta.env.VITE_API_URL;
const useExternalOrigin =
    import.meta.env.PROD &&
    envUrl &&
    !envUrl.includes('your-backend-url.com');

const api = axios.create({
    baseURL: useExternalOrigin ? `${envUrl.replace(/\/$/, '')}/api` : '/api',
    withCredentials: true,
    paramsSerializer: params => qs.stringify(params, { arrayFormat: 'repeat' }),
});

export default api;