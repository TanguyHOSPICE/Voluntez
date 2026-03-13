import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
// Components import
import ProfileUserInfos from '../../components/Profile/ProfileUserInfos';
import ProfileAvatarInfos from '../../components/Profile/ProfileAvatarInfos';
import ProfileLogInInfos from '../../components/Profile/ProfileLogInInfos';
import ProfileDelAccount from '../../components/Profile/ProfileDelAccount';
import ProfileAssoPartOf from '../../components/Profile/ProfileAssoPartOf';
import ProfileUserForm from '../../components/Profile/ProfileUserForm';
import ProfileLogInForm from '../../components/Profile/ProfileLogInForm';
import ProfileAvatarForm from '../../components/Profile/ProfileAvatarForm';

// Interfaces import
import { ProfileUserDb } from '../../services/interfaces/ProfileUser';
import { del, getProfileById, update } from '../../services/api/profile';
import ProfileDelAccountModal from '../../components/Profile/ProfileDelAccountModal';

export default function ProfilePage() {
	const { userId } = useParams();
	const [clicked, setClicked] = useState(false);
	const [clickedAvatar, setClickedAvatar] = useState(false);
	const [clickedLogIn, setClickedLogIn] = useState(false);
	const [clickedDelAccount, setClickedDelAccount] = useState(false);
	const [selectedUser, setSelectedUser] = useState<ProfileUserDb | null>(null);
	const [loading, setLoading] = useState(false);
	// Utilisation de useNavigate pour la redirection de l'utilisateur
	const navigate = useNavigate();

	// Déclaration fonction pour récupérer les données de l'utilisateur depuis la base de données
	const fetchUser = async () => {
		try {
			// Appel de la fonction getProfileById pour récupérer les données de l'utilisateur
			const user = await getProfileById(Number(userId));
			// Mettre à jour les données de l'utilisateur sélectionné
			setSelectedUser(user as ProfileUserDb | null);
		} catch (error) {
			console.error('Error fetching user:', error);
			// Mettre à jour les données de l'utilisateur sélectionné
			setSelectedUser(null);
		}
	};
	// Utilisation de useEffect pour mettre à jour les données de l'utilisateur sélectionné au chargement de la page
	useEffect(() => {
		// récupération du token d'authentification dans le local storage
		const token = localStorage.getItem('accessToken');
		// Vérifier si le token est présent
		if (!token) {
			console.log('Pas de token, redirection sur sign in...'); // ! dev tool
			// Redirection si le token est absent
			navigate('/signin');
			return;
		}

		// Appel de la fonction fetchUser pour récupérer les données de l'utilisateur
		fetchUser();
		// setLoading(false);
	}, [userId, navigate]);

	//Déclaration de la fonction pour mettre à jour les données de l'utilisateur dans la base de données
	const updateUser = async (updatedData: Partial<ProfileUserDb>) => {
		if (selectedUser) {
			setLoading(true); // Changement à true pour indiquer que la requête est en cours
			const updatedUser = { ...selectedUser, ...updatedData, updated_at: new Date() };
			setSelectedUser(updatedUser);

			try {
				// Envoyer la requête de mise à jour à l'API
				const response = await update(selectedUser.id, updatedUser);

				// Mettre à jour les données utilisateur
				setSelectedUser(response.user);

				// Vérifier si l'email ou le mot de passe ont été mis à jour
				if (updatedData.password || updatedData.email) {
					const { accessToken, refreshToken } = response.tokens;
					console.log('🧙🏽‍♂️ ~ updateUser ~ response.tokens:', response.tokens); // !dev tool

					console.log('Nouveau token:', accessToken); // ! dev tool
					console.log('Nouveau refresh token:', refreshToken); // ! dev tool

					// Mettre à jour le localStorage avec les nouveaux tokens
					localStorage.setItem('accessToken', accessToken);
					localStorage.setItem('refreshToken', refreshToken);
					// setLoading(false);
				}
			} catch (error) {
				console.error('Erreur lors de la mise à jour du profil:', error);
			} finally {
				setLoading(false);
			}
		}
	};
	const handleDelete = async () => {
		setLoading(true);
		try {
			await del(Number(userId));
			setSelectedUser(null);
			// window.location.href = '/auth/signUp'; // ! dev tool
			navigate('/auth/signUp');
		} catch (error) {
			console.error('Erreur lors de la suppression du profil', error);
		} finally {
			setLoading(false);
		}
	};

	const handlePersonal = (personalUserData: Partial<ProfileUserDb>, clickedP: boolean) => {
		// console.log('🧙🏽‍♂️ ~ handlePersonal ~ personalUserData:', personalUserData); // ! devTool
		// console.log('🧙🏽‍♂️ ~ handlePersonal ~ personalUserData?.id:', personalUserData?.id); // ! devTool

		updateUser(personalUserData);

		setClicked(clickedP);
	};

	const handleUserAvatar = (avatarData: Partial<ProfileUserDb>, clickedA: boolean): void => {
		updateUser({ ...avatarData });
		setClickedAvatar(clickedA);
	};

	const handleUserLogIn = (logInData: Partial<ProfileUserDb>, clickedL: boolean): void => {
		// updateUser({ ProfileUserlogIn: logInData });
		updateUser({ ...logInData });
		setClickedLogIn(clickedL);
	};

	const handleCancelClicked = (delClicked: boolean): void => {
		setClickedDelAccount(delClicked);
	};
	// ? reste bloqué dans cet état:
	// if (loading || !selectedUser) {
	// 	return <div>Chargement...</div>;
	// }

	if (loading) {
		return <div>Chargement...</div>;
	} else if (!selectedUser) {
		return <div>Rafraichir la page...</div>;
	}

	return (
		<div className="profile__container mt-10 ml-10 font-poppins">
			<h1 className="text-2xl font-semibold text-Vblue-700">Gérer mon profil</h1>

			{/* Infos Perso */}
			<div
				id="infosPerso"
				className={`flex flex-col gap-1 min-w-[240px] p-2 mt-5 font-poppins text-base font-normal text-Vblue-700 `}
				onClick={() => setClicked(true)}>
				{clicked && selectedUser ? (
					<ProfileUserForm
						userPersonal={selectedUser}
						handlePersonalClicked={handlePersonal}
					/>
				) : (
					<ProfileUserInfos userPersonal={selectedUser} />
				)}
			</div>

			<br />

			{/* Avatar Infos */}
			<div
				id="avatarInfos"
				className={`flex flex-col gap-1 min-w-[240px] p-2 mt-2 font-poppins text-base font-normal text-Vblue-700 ${
					clickedAvatar ? 'clicked' : ''
				}`}
				onClick={() => setClickedAvatar(true)}>
				{clickedAvatar && selectedUser ? (
					<ProfileAvatarForm
						avatarData={selectedUser}
						handleAvatarClicked={handleUserAvatar}
					/>
				) : (
					<ProfileAvatarInfos avatarData={selectedUser} />
				)}
			</div>

			<br />

			{/* Asso/Orga */}
			<ProfileAssoPartOf />

			<br />

			{/* Infos Connexion */}
			<div
				id="logInInfos"
				className={`flex flex-col gap-1 min-w-[240px] p-2 mt-2 font-poppins text-base font-normal text-Vblue-700 `}
				onClick={() => setClickedLogIn(true)}>
				{clickedLogIn && selectedUser ? (
					<ProfileLogInForm
						logInData={selectedUser}
						handleLogInClicked={handleUserLogIn}
					/>
				) : (
					<ProfileLogInInfos />
				)}
			</div>

			<br />

			{/* Delete Account */}
			<div
				className="mt-5"
				onClick={() => setClickedDelAccount(true)}>
				{clickedDelAccount && selectedUser ? (
					<ProfileDelAccountModal
						delUser={handleDelete}
						cancel={handleCancelClicked}
					/>
				) : (
					<ProfileDelAccount />
				)}
			</div>
		</div>
	);
}
