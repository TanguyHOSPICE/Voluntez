import { Card, Input, Button, Typography } from '@material-tailwind/react';
import { useFormik } from 'formik';
import { useState } from 'react';
import { userSignup } from '../../services/interfaces/userLogin';
import * as Yup from 'yup';
import { intervalToDuration } from 'date-fns';
import { AlertIsNotAdult } from '../Alert/AlertIsNotAdult';
import { signup } from '../../services/api/auth';

interface SignUpFormProps {
	handleClick: (btnClicked: boolean) => void;
}

export function SignUpForm(props: SignUpFormProps) {
	const { handleClick } = props;

	const [displayAlert, setDisplayAlert] = useState(false);

	const validationSchema = Yup.object({
		birthdate: Yup.date().required('La date de naissance est requise.'),
		email: Yup.string().email("Format d'email invalide").required("L'email est requis."),
		password: Yup.string()
			.matches(
				/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/,
				'Votre mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial.'
			)
			.required('Veuillez écrire un mot de passe.'),
		confirm_password: Yup.string()
			.label('Veuillez confirmer le mot de passe.')
			.required('La confirmation du mot de passe est requise.')
			.oneOf([Yup.ref('password')], 'Les mots de passe doivent correspondre.'),
	});

	const [userData, setUserData] = useState<userSignup>({
		birthdate: new Date(),
		email: '',
		password: '',
		confirm_password: '',
	});

	const isAdult = () => {
		const interval = intervalToDuration({
			start: new Date(formik.values.birthdate),
			end: new Date(),
		});
		// console.log(interval); // ! dev tool
		if (interval.years && interval.years >= 18) {
			return true;
		}
	};

	const formik = useFormik({
		initialValues: userData,
		validationSchema: validationSchema,
		onSubmit: async (values) => {
			const formattedBirthdate = new Date(formik.values.birthdate).toISOString();
			// console.log('🧙🏽‍♂️ ~ onSubmit: ~ formattedBirthdate:', formattedBirthdate); // ! dev tool

			if (isAdult()) {
				delete values.confirm_password;
				const formattedObj = {
					birthdate: formattedBirthdate,
					email: formik.values.email,
					password: formik.values.password,
					confirm_password: formik.values.confirm_password,
				};
				// console.log('🧙🏽‍♂️ ~ onSubmit: ~ formattedObj:', formattedObj); // ! dev tool
				const response = await signup(formattedObj);
				// console.log('🧙🏽‍♂️ ~ onSubmit: ~ response:', response); // ! dev tool

				if (response) {
					setUserData(formattedObj);

					handleClick(true);
				}
			} else {
				setDisplayAlert(true);
			}
		},
	});

	return (
		<Card
			color="transparent"
			shadow={false}
			className=" signUp_container ">
			<form
				onSubmit={formik.handleSubmit}
				className="flex flex-col mx-auto mt-10 w-80 max-w-screen-lg sm:w-96">
				<div className="mb-1 flex flex-col gap-6">
					<Typography
						variant="h6"
						color="blue-gray"
						className="-mb-3 font-poppins">
						Date de naissance
					</Typography>
					<Input
						name="birthdate"
						onChange={formik.handleChange}
						type="date"
						size="lg"
						placeholder="01/01/2000"
						className=" !border-t-blue-gray-200 focus:!border-t-gray-900 font-poppins"
						labelProps={{
							className: 'before:content-none after:content-none',
						}}
					/>
					{formik.touched.birthdate && formik.errors.birthdate && formik.errors ? (
						<>{formik.errors.birthdate}</>
					) : null}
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
					{formik.touched.email && formik.errors.email ? (
						<div>{formik.errors.email}</div>
					) : null}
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
					{formik.touched.password && formik.errors.password ? (
						<div>{formik.errors.password}</div>
					) : null}
					<Typography
						variant="h6"
						color="blue-gray"
						className="-mb-3">
						Confirmez le mot de passe
					</Typography>
					<Input
						name="confirm_password"
						type="password"
						onChange={formik.handleChange}
						value={formik.values.confirm_password}
						size="lg"
						placeholder="********"
						className=" !border-t-blue-gray-200 focus:!border-t-gray-900 font-poppins"
						labelProps={{
							className: 'before:content-none after:content-none',
						}}
					/>
					{formik.touched.confirm_password && formik.errors.confirm_password ? (
						<div>{formik.errors.confirm_password}</div>
					) : null}
				</div>
				<Button
					type="submit"
					className="mt-6 bg-Vblue-700 text-white font-poppins"
					fullWidth>
					S'inscrire
				</Button>
				<br />
				{displayAlert && <AlertIsNotAdult />}
				<Typography
					color="gray"
					className="mt-4 text-center font-normal font-poppins">
					{' '}
					<a
						href="/signin"
						className="font-medium text-gray-900">
						Déjà inscrit·e ?
					</a>
				</Typography>
			</form>
		</Card>
	);
}
