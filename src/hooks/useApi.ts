import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { refreshToken } from '../services/api/auth';

export function useApi() {
	// Headers pour les requêtes (type JSON: format données et CORS: autorisation de requêtes)
	const headers = {
		'Content-Type': 'application/json',
		'Access-control-Allow-Origin': '*',
	};

	// Création de l'instance axios
	const api: AxiosInstance = axios.create({
		baseURL: import.meta.env.VITE_API_BASE_URL,
		headers,
	});

	// Fonction pour vérifier si la réponse est un token de rafraîchissement
	// function isRefreshTokenResponse(result: AxiosResponse<any, any>): boolean {
	// 	return (
	// 		result &&
	// 		result.data &&
	// 		result.data.data &&
	// 		typeof result.data.data.access_token === 'string' &&
	// 		typeof result.data.data.refresh_token === 'string'
	// 	);
	// }

	// Intercepteur pour ajouter le token d'authentification aux requêtes
	api.interceptors.request.use((config) => {
		// Récupération du token d'authentification dans le local storage
		const token = localStorage.getItem('accessToken');
		// console.log('🧙🏽‍♂️ ~ api.interceptors.request.use ~ token:', token); // ! dev tool

		// Ajout du token dans les headers si il existe
		if (token) {
			config.headers['Authorization'] = `Bearer ${token}`;
		}
		return config;
	});

	// Intercepteur pour gérer les erreurs et rafraîchir les tokens si nécessaire
	// api.interceptors.response.use(
	// 	(response: any) => response,
	// 	async (error: any) => {
	// 		// Condition pour vérifier si l'erreur est une erreur 401 (non autorisé)
	// 		if (error.response && error.response.status === 401) {
	// 			const originalRequest = error.config;
	// 			// Condition pour vérifier si la requête a déjà été réessayée
	// 			if (!originalRequest._retry) {
	// 				originalRequest._retry = true;
	// 			} else return Promise.reject(error);
	// 			// Récupération du token de rafraîchissement dans le local storage
	// 			const refresh_token = localStorage.getItem('refresh_token');
	// 			// Condition pour vérifier si le token de rafraîchissement existe
	// 			if (refresh_token) {
	// 				try {
	// 					const result = await refreshToken(refresh_token);
	// 					// Condition pour vérifier si la réponse est un token de rafraîchissement et si oui, mettre à jour les tokens
	// 					if (result && isRefreshTokenResponse(result)) {
	// 						const { access_token, refresh_token: new_refresh_token } =
	// 							result.data.data;

	// 						localStorage.setItem('access_token', access_token);
	// 						localStorage.setItem('refresh_token', new_refresh_token);

	// 						originalRequest.headers['Authorization'] = `Bearer ${access_token}`;

	// 						return api(originalRequest);
	// 					} else {
	// 						throw new Error('Invalid refresh token response');
	// 					}
	// 				} catch (error) {
	// 					localStorage.removeItem('access_token');
	// 					localStorage.removeItem('refresh_token');
	// 					return Promise.reject(error);
	// 				}
	// 			} else {
	// 				localStorage.removeItem('access_token');
	// 				localStorage.removeItem('refresh_token');
	// 			}
	// 		}
	// 		// Condition pour vérifier si l'erreur est une erreur 500 (erreur interne du serveur)
	// 		if (error.response && error.response.status === 500) {
	// 			location.href = '/';
	// 		}
	// 		// Attendre la promesse de l'erreur pour la renvoyer
	// 		return Promise.reject(error);
	// 	}
	// );

	return api;
}
