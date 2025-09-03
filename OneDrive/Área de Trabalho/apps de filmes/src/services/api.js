import axios from 'axios';

const API_KEY = '2655a0b4e5c580a2bc7a8d9b75851da8';
const BASE_URL = 'https://api.themoviedb.org/3';

const api = axios.create({
    baseURL: BASE_URL,
});

export const getMovies = async (query, page = 1) => {
    try {
        const response = await api.get('/search/movie', {
            params: {
                api_key: API_KEY,
                query,
                page,
                language: 'pt-BR',
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const getMovieDetails = async (movieId) => {
    try {
        const response = await api.get(`/movie/${movieId}`, {
            params: {
                api_key: API_KEY,
                language: 'pt-BR',
                append_to_response: 'credits',
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const getPopularMovies = async (page = 1) => {
    try {
        const response = await api.get('/movie/popular', {
            params: {
                api_key: API_KEY,
                page,
                language: 'pt-BR',
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

export default api;