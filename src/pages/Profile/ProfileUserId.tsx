import { useParams } from 'react-router-dom';

export default function ProfileUserId() {
	// Récupération du paramètre profileUserId de l'URL
	let { profileUserId } = useParams();
	return <div>Profile de l'utilisateur {profileUserId}</div>;
}
