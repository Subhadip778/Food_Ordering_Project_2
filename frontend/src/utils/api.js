//centralized API setup

import axios from 'axios';

const envUrl = import.meta.env.VITE_API_URL;
const useExternalOrigin =
    import.meta.env.PROD &&
    envUrl &&
    !envUrl.includes('your-backend-url.com');

const serializeParams = (params) => {
    const searchParams = new URLSearchParams();
    if (!params) return '';
    Object.entries(params).forEach(([key, value]) => {
        if (value === undefined || value === null) return;
        if (Array.isArray(value)) {
            value.forEach((item) => {
                if (item !== undefined && item !== null) {
                    searchParams.append(key, String(item));
                }
            });
        } else {
            searchParams.append(key, String(value));
        }
    });
    return searchParams.toString();
};

const api = axios.create({
    baseURL: useExternalOrigin ? `${envUrl.replace(/\/$/, '')}/api` : '/api',
    withCredentials: true,
    paramsSerializer: serializeParams,
});

export default api;