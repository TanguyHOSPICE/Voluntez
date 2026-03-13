import { useState } from 'react';
import { List, ListItem, Typography, IconButton } from '@material-tailwind/react';
import ArrowIcon from '../../services/utils/ArrowIcon';
import { ProfileUserDb } from '../../services/interfaces/ProfileUser';

interface ProfileUserInfoProps {
	// Modèle de données des informations personnelles de l'utilisateur
	userPersonal: Partial<ProfileUserDb>;
}

export default function ProfileUserInfos({ userPersonal }: ProfileUserInfoProps) {
	// console.log('🧙🏽‍♂️ ~ ProfileUserInfos ~ userPersonal:', userPersonal); // ! dev tool
	const [arrowClicked, setArrowClicked] = useState(false);

	const renderField = (label: string, value: any) => (
		<ListItem>
			<div>
				<Typography
					variant="h6"
					className="font-semibold font-poppins text-Vblack-900">
					{label}
				</Typography>
				<Typography
					variant="small"
					color="gray"
					className="font-normal font-poppins text-Vblue-400">
					{value ? value : 'Veuillez compléter ce champ.'}
				</Typography>
			</div>
		</ListItem>
	);

	return (
		<>
			<div
				className="flex justify-between items-center"
				onClick={(): void => setArrowClicked((prev) => !prev)}>
				<List>
					{renderField('Nom', userPersonal.lastname)}
					{renderField('Prénom', userPersonal.firstname)}
					{renderField(
						'Date de naissance',

						new Date(userPersonal.birthdate).toLocaleDateString('fr-FR')
					)}
					{renderField('Numéro de téléphone', userPersonal.phone)}
					{renderField(
						'Adresse',
						`${userPersonal.address}, ${
							userPersonal.zip
						}, ${userPersonal.city?.toUpperCase()}`
					)}
				</List>
				<div
					id="arrowBtn"
					className={`mr-5 ${arrowClicked ? 'clicked' : ''}`}>
					<IconButton
						variant="text"
						color="blue-gray">
						<ArrowIcon />
					</IconButton>
				</div>
			</div>
		</>
	);
}
