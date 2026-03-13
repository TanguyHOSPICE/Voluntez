import { useState } from 'react';
import LogoApp from '../../components/LogoApp/LogoApp';
import { SignUpForm } from '../../components/Form/SignUpForm';
import { EmailValidationText } from '../../components/EmailValidationText';
// import { useMutation } from "@tanstack/react-query";
// import { userRegister } from "../../services/interfaces/userLogin";

//Récupérer les infos.

export function SignupPage() {
	const [display, setDisplay] = useState<boolean>(false);

	const handleClick = (btnClicked: boolean) => {
		setDisplay(btnClicked);
	};

	return (
		<>
			<LogoApp />
			{display ? (
				<>
					<EmailValidationText />
				</>
			) : (
				<>
					<SignUpForm handleClick={handleClick} />
				</>
			)}
		</>
	);
}
