import { useApi } from '../../hooks/useApi';
import { ProfileUserDb } from '../interfaces/ProfileUser';

const api = useApi();

// Fonction pour récupérer le profil de l'utilisateur
export async function getProfileById(user_id: number) {
	try {
		const response = await api.get(`/user/${user_id}`);
		const userDatas: ProfileUserDb = response.data;

		// console.log('🧙🏽‍♂️ ~ getProfile ~ response:', response); // ! dev tool
		// console.log('🧙🏽‍♂️ ~ getProfile ~ response.data:', userDatas); // ! dev tool
		return userDatas;
	} catch (error) {
		console.error('🧙🏽‍♂️ ~ getProfile ~ error', error); // ! dev tool
		return error;
	}
}

// Fonction pour créer le profil de l'utilisateur
export async function create(data: ProfileUserDb) {
	try {
		const response = await api.post(`/user`, data);

		// console.log('🧙🏽‍♂️ ~ createProfile ~ response:', response); // ! dev tool
		// console.log('🧙🏽‍♂️ ~ createProfile ~ response.data:', response.data); // ! dev tool
		return response.data;
	} catch (error) {
		console.error('🧙🏽‍♂️ ~ createProfile ~ error', error); // ! dev tool
		return error;
	}
}

// Fonction pour update le profil de l'utilisateur
export async function update(user_id: number, data: Partial<ProfileUserDb>) {
	try {
		const response = await api.put(`user/${user_id}`, data);

		// console.log('🧙🏽‍♂️ ~ updateProfile ~ response:', response); // ! dev tool
		// console.log('🧙🏽‍♂️ ~ updateProfile ~ response.data:', response.data); // ! dev tool
		return response.data;
	} catch (error) {
		console.error('🧙🏽‍♂️ ~ updateProfile ~ error', error); // ! dev tool
		return error;
	}
}

// Fonction pour delete le profil de l'utilisateur
export async function del(user_id: number) {
	try {
		const response = await api.delete(`/user/${user_id}`);

		// console.log('🧙🏽‍♂️ ~ deleteProfile ~ response:', response); // ! dev tool
		// console.log('🧙🏽‍♂️ ~ deleteProfile ~ response.data:', response.data); // ! dev tool
		return response.data;
	} catch (error) {
		console.error('🧙🏽‍♂️ ~ deleteProfile ~ error', error); // ! dev tool
		return error;
	}
}
