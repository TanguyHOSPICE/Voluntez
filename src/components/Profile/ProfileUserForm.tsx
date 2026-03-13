import { Input, Button, ListItem } from '@material-tailwind/react';
import { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { intervalToDuration } from 'date-fns';

// Interface import
import { ProfileUserDb } from '../../services/interfaces/ProfileUser';
import { AlertIsNotAdult } from '../Alert/AlertIsNotAdult';

interface ProfilePersonalFormProps {
	// modele de données des informations personnelles de l'utilisateur
	userPersonal: Partial<ProfileUserDb>;
	// fonction pour mettre à jour les données de l'utilisateur  et fermer le formulaire
	handlePersonalClicked: (
		updatedUserData: Partial<ProfileUserDb>,
		personalClicked: boolean
	) => void;
}

export default function ProfileUserForm(props: ProfilePersonalFormProps) {
	const { handlePersonalClicked, userPersonal } = props;
	// Déclenche l'affichage de l'alerte si l'utilisateur n'est pas majeur
	const [displayAlert, setDisplayAlert] = useState(false);

	// Définition du schéma de validation
	let personalSchema = Yup.object().shape({
		lastname: Yup.string()
			.min(2, 'Le nom doit comporter au moins 2 caractères')
			.required('Veuillez compléter ce champ'),
		firstname: Yup.string()
			.min(2, 'Le prénom doit comporter au moins 2 caractères')
			.required('Veuillez compléter ce champ'),
		birthdate: Yup.date().required('Veuillez entrer une date de naissance valide'),
		phone: Yup.string()
			.matches(/^[0-9]{10}$/, 'Le numéro de téléphone doit comporter 10 chiffres')
			.required('Veuillez compléter ce champ'),
		address: Yup.string().required('Veuillez entrer une adresse'),
		zip: Yup.string()
			.matches(/^[0-9]{5}$/, 'Le code postal doit comporter 5 chiffres')
			.required('Veuillez compléter ce champ'),
		city: Yup.string().required('Veuillez entrer une ville'),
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
		initialValues: {
			id: userPersonal.id,
			lastname: userPersonal.lastname,
			firstname: userPersonal.firstname,
			birthdate: userPersonal.birthdate,
			phone: userPersonal.phone,
			address: userPersonal.address,
			city: userPersonal.city,
			zip: userPersonal.zip,
		},
		validationSchema: personalSchema,
		onSubmit: () => {
			const formattedBirthdate = new Date(formik.values.birthdate).toISOString();
			console.log('🧙🏽‍♂️ ~ ProfileUserForm ~ formattedBirthdate:', formattedBirthdate); // ! dev tool

			if (!isAdult()) {
				setDisplayAlert(true);
			} else {
				// Mettre à jour les données de l'utilisateur

				const formattedObj = {
					id: userPersonal.id,
					lastname: formik.values.lastname,
					firstname: formik.values.firstname,
					birthdate: formattedBirthdate,
					phone: formik.values.phone,
					address: formik.values.address,
					city: formik.values.city,
					zip: formik.values.zip,
				};
				console.log('🧙🏽‍♂️ ~ ProfileUserForm ~ formik.values:', formik.values); // ! dev tool
				// Fermer le formulaire
				handlePersonalClicked(formattedObj, false);
			}
		},
	});

	return (
		<form
			className="flex flex-col gap-4"
			onSubmit={formik.handleSubmit}>
			<ListItem className="flex flex-col">
				<Input
					type="text"
					name="lastname"
					label={`${formik.values.lastname}` || 'Nom'}
					onChange={formik.handleChange}
					onBlur={formik.handleBlur}
				/>
				{formik.touched.lastname && formik.errors.lastname ? (
					<div>{formik.errors.lastname}</div>
				) : null}
			</ListItem>
			<ListItem className="flex flex-col">
				<Input
					type="text"
					name="firstname"
					label={`${formik.values.firstname}` || 'Prénom'}
					onChange={formik.handleChange}
					onBlur={formik.handleBlur}
				/>
				{formik.touched.firstname && formik.errors.firstname ? (
					<div>{formik.errors.firstname}</div>
				) : null}
			</ListItem>
			<ListItem className="flex flex-col">
				<Input
					type="date"
					name="birthdate"
					label="Date de naissance"
					onChange={formik.handleChange}
					onBlur={formik.handleBlur}
				/>
				<br />
				{formik.touched.birthdate && typeof formik.errors.birthdate === 'string' ? (
					<div>{formik.errors.birthdate}</div>
				) : null}
				<br />
				{displayAlert && <AlertIsNotAdult />}
			</ListItem>
			<ListItem className="flex flex-col">
				<Input
					type="tel"
					name="phone"
					label={
						formik.values.phone === null
							? 'Numéro de téléphone'
							: `${formik.values.phone}`
					}
					onChange={formik.handleChange}
					onBlur={formik.handleBlur}
				/>
				{formik.touched.phone && formik.errors.phone ? (
					<div>{formik.errors.phone}</div>
				) : null}
			</ListItem>
			<ListItem className="flex flex-col">
				<Input
					type="text"
					name="address"
					label={`${formik.values.address}` || 'Adresse'}
					onChange={formik.handleChange}
					onBlur={formik.handleBlur}
				/>
				{formik.touched.address && formik.errors.address ? (
					<div>{formik.errors.address}</div>
				) : null}
			</ListItem>
			<ListItem className="flex flex-col">
				<Input
					type="text"
					name="city"
					label={`${formik.values.city}` || 'Ville'}
					onChange={formik.handleChange}
					onBlur={formik.handleBlur}
				/>
				{formik.touched.city && formik.errors.city ? <div>{formik.errors.city}</div> : null}
			</ListItem>
			<ListItem className="flex flex-col">
				<Input
					type="number"
					name="zip"
					label={formik.values.zip === null ? 'Code postal' : `${formik.values.zip}`}
					onChange={formik.handleChange}
					onBlur={formik.handleBlur}
				/>
				{formik.touched.zip && formik.errors.zip ? <div>{formik.errors.zip}</div> : null}
			</ListItem>
			<Button type="submit">Sauvegarder</Button>
		</form>
	);
}
