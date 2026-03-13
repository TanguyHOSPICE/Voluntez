import { Input, Button, Typography, ListItem } from '@material-tailwind/react';
import { useFormik } from 'formik';
import { object, string } from 'yup';
import { useState } from 'react';
import { ProfileUserDb } from '../../services/interfaces/ProfileUser';

interface ProfileLogInFormProps {
	logInData: Partial<ProfileUserDb>;
	handleLogInClicked: (logInData: Partial<ProfileUserDb>, logInClicked: boolean) => void;
}

export default function ProfileLogInForm(props: ProfileLogInFormProps) {
	const { logInData, handleLogInClicked } = props;

	// Schema de validation
	const logInSchema = object({
		email: string()
			.email('Veuillez entrer un email valide')
			.required('Veuillez compléter ce champ'),
		password: string()
			.min(8, '⚠️ minimum 8 caractères')
			.matches(
				/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/,
				'Votre mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial.'
			)
			.required('Veuillez compléter ce champ'),
	});

	// Configuration de Formik
	const formikLogIn = useFormik({
		initialValues: {
			id: logInData.id,
			email: logInData.email,
			password: logInData.password,
		},
		validationSchema: logInSchema,
		onSubmit: (values) => {
			// setLogIn(values);
			handleLogInClicked(values, false);
		},
	});

	return (
		<form
			className="w-80 max-w-screen-lg sm:w-96"
			onSubmit={formikLogIn.handleSubmit}>
			<ListItem>
				<div className="mb-4 flex flex-col gap-3 w-72 h-full">
					<Typography
						variant="h6"
						color="blue-gray"
						className="-mb-3 font-semibold font-poppins text-Vblack-900">
						Email
					</Typography>
					<Input
						size="lg"
						placeholder="Rentrer votre email"
						className="!border-t-blue-gray-200 focus:!border-t-gray-900"
						onChange={formikLogIn.handleChange}
						name="email"
						type="email"
						id="email"
					/>
					{/* Affichage conditionnel des erreurs */}
					{formikLogIn.touched.email && formikLogIn.errors.email && (
						<small className="text-red-500">{formikLogIn.errors.email}</small>
					)}
				</div>
			</ListItem>
			<ListItem>
				<div className="mb-4 flex flex-col gap-3 w-72 h-full">
					<Typography
						variant="h6"
						color="blue-gray"
						className="-mb-3 font-semibold font-poppins text-Vblack-900">
						Mot de passe
					</Typography>
					<Input
						size="lg"
						placeholder="Rentrer votre mot de passe"
						className="!border-t-blue-gray-200 focus:!border-t-gray-900"
						onChange={formikLogIn.handleChange}
						name="password"
						type="password"
						id="password"
					/>
					{/* Affichage conditionnel des erreurs */}
					{formikLogIn.touched.password && formikLogIn.errors.password && (
						<small className="text-red-500">{formikLogIn.errors.password}</small>
					)}
				</div>
			</ListItem>

			<Button
				className="ml-3 mt-3 mb-10 bg-Vblue-700 w-72 h-12"
				fullWidth
				type="submit">
				Valider
			</Button>
		</form>
	);
}
