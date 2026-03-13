import { Input, Button, Typography } from '@material-tailwind/react';
import * as Yup from 'yup';
import { userSignin } from '../../services/interfaces/userLogin';
import { useState } from 'react';
import { useFormik } from 'formik';
import { signin } from '../../services/api/auth';
import { useNavigate } from 'react-router-dom';
// import { EnumRole } from '@prisma/client';
import { EnumRole } from '../../services/utils/enum/enum';

export function SignInForm() {
	const validationSchema = Yup.object({
		email: Yup.string().email("Format d'email invalide").required("L'email est requis."),
		password: Yup.string().required('Veuillez écrire un mot de passe.'),
	});

	const [userData, setUserData] = useState<userSignin>({
		email: '',
		password: '',
		role: EnumRole.VOLUNTEER,
	});

	const navigate = useNavigate();

	const formik = useFormik({
		initialValues: userData,
		validationSchema: validationSchema,
		onSubmit: async (values) => {
			setUserData(values);
			try {
				// console.log('Form values:', values); // ! dev tool
				const response = await signin(values);
				// console.log('API response:', response); // ! dev tool

				// Vérifiez si la réponse contient les informations nécessaires
				if (response && response.data && response.data.user) {
					const { access_token, refresh_token, user } = response.data;

					// Stocker les tokens dans localStorage
					localStorage.setItem('accessToken', access_token);
					localStorage.setItem('refreshToken', refresh_token);

					// Redirection vers le profil de l'utilisateur
					navigate(`/profile/${user.id}`);
				} else {
					console.error("La réponse de l'API n'est pas valide.", response); // ! dev tool
				}
			} catch (error) {
				console.error('Erreur lors de la soumission du formulaire:', error); // ! dev tool
			}
		},
	});
	return (
		<>
			<form
				onSubmit={formik.handleSubmit}
				className="flex flex-col mx-auto mt-36 w-80 max-w-screen-lg sm:w-96">
				<div className="mb-1 flex flex-col gap-6">
					<Typography
						variant="h6"
						color="blue-gray"
						className="-mb-3 font-poppins">
						Email
					</Typography>
					<Input
						name="email"
						onChange={formik.handleChange}
						value={formik.values.email}
						type="email"
						size="lg"
						placeholder="name@mail.com"
						className=" !border-t-blue-gray-200 focus:!border-t-gray-900 font-poppins"
						labelProps={{
							className: 'before:content-none after:content-none',
						}}
					/>
					<Typography
						variant="h6"
						color="blue-gray"
						className="-mb-3 font-poppins">
						Mot de passe
					</Typography>
					<Input
						name="password"
						onChange={formik.handleChange}
						value={formik.values.password}
						type="password"
						size="lg"
						placeholder="********"
						className=" !border-t-blue-gray-200 focus:!border-t-gray-900 font-poppins"
						labelProps={{
							className: 'before:content-none after:content-none',
						}}
					/>
				</div>
				<Button
					type="submit"
					className="mt-6 bg-Vblue-700 text-white font-poppins"
					fullWidth>
					Se connecter
				</Button>
				<Typography
					color="gray"
					className="mt-4 text-center font-poppins font-light">
					{' '}
					<a
						href="/signup"
						className="font-medium text-gray-900">
						Pas encore membre ?
					</a>
				</Typography>
				<Typography
					color="gray"
					className="mt-4 text-center font-normal font-poppins">
					{' '}
					<a
						href="/signin/forgot_password"
						className="text-gray-900">
						Mot de passe oublié
					</a>
				</Typography>
			</form>
		</>
	);
}
