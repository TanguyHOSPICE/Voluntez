import { Input, Button, Typography, ListItem } from '@material-tailwind/react';
import { useFormik } from 'formik';
import { useState } from 'react';
import { ProfileUserDb } from '../../services/interfaces/ProfileUser';
import * as Yup from 'yup';

interface ProfileAvatarFormProps {
	avatarData: Partial<ProfileUserDb>;
	handleAvatarClicked: (avatarData: Partial<ProfileUserDb>, avatarClicked: boolean) => void;
}

export default function ProfileAvatarForm(props: ProfileAvatarFormProps) {
	const { avatarData, handleAvatarClicked } = props;

	let avatarSchema = Yup.object().shape({
		avatar: Yup.string().url(),
	});

	const formikAvatar = useFormik({
		// Utiliser l'état de l'avatar
		initialValues: { avatar: avatarData.avatar },
		validationSchema: avatarSchema,

		onSubmit: (values) => {
			// console.log('🧙🏽‍♂️ ******************** Avatar ~ onSubmit ~'); // ! dev tool

			// Fermer le formulaire
			handleAvatarClicked(values, false);
		},
	});

	// console.log('formikAvatar values avatar:', formikAvatar.values.avatar); // ! dev tool
	// console.log('formikAvatar errors:', formikAvatar.errors); // ! dev tool

	return (
		<form
			id="formAvatar"
			className="w-80 max-w-screen-lg sm:w-96"
			onSubmit={formikAvatar.handleSubmit}>
			<ListItem>
				<div className="mb-4 flex flex-col gap-3 w-72 h-full">
					<Typography
						variant="h6"
						color="blue-gray"
						className="-mb-3 font-semibold font-poppins text-Vblack-900">
						Avatar
					</Typography>
					<Input
						size="lg"
						placeholder="Rentrer l'URL de l'image"
						className="!border-t-blue-gray-200 focus:!border-t-gray-900"
						onChange={formikAvatar.handleChange}
						// Gérer la nouvelle URL d'avatar
						value={formikAvatar.values.avatar || ''}
						name="avatar"
						type="text"
						id="avatar"
					/>

					<small className="text-red-500">{formikAvatar.errors.avatar}</small>
				</div>
			</ListItem>
			<Button
				form="formAvatar"
				className="ml-3 mt-3 bg-Vblue-700 w-72 h-12"
				fullWidth
				type="submit">
				Valider
			</Button>
		</form>
	);
}
