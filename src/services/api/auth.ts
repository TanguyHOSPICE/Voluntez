import { useApi } from '../../hooks/useApi';
import { userRegister, userSignin } from '../interfaces/userLogin';

const api = useApi();

// Sign in
export async function signin(body: userSignin) {
	try {
		const response = await api.post('auth/signin', body);
		// console.log('🧙🏽‍♂️ ~ signin ~ response:', response); // ! dev tool
		// console.log('🧙🏽‍♂️ ~ signin ~ response.data.user?.id:', response.data.user?.id); // ! dev tool

		return response;
	} catch (error) {
		console.error('Error', error);
	}
}

// Sign up
export async function signup(body: userRegister) {
	try {
		const response = await api.post('/auth/signup', body);
		// console.log('response', response); // ! dev tool
		// console.log('body', body); // ! dev tool
		return response;
	} catch (error) {
		console.error('Error', error);
	}
}

// Update login
export async function updateLogIn(body: userSignin) {
	try {
		const response = await api.put('auth/signin', body);
		// console.log('🧙🏽‍♂️ ~ updateLogIn ~ response:', response); // ! dev tool
		return response;
	} catch (error) {
		console.error('Error', error);
	}
}

// Refresh token
export async function refreshToken(refresh_token: string) {
	try {
		const response = await api.post('auth/refresh-token', { refresh_token });
		return response;
	} catch (error) {
		console.error('Error', error);
	}
}
