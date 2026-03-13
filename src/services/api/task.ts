import { useApi } from '../../hooks/useApi';

const api = useApi();

async function getAllTasks() {
	try {
		const response = await api.get(`/tasks`);
		return response.data;
	} catch (error) {
		return error;
	}
}
