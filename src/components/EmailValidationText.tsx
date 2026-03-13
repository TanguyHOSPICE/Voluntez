export function EmailValidationText() {
	return (
		<div className="flex flex-col gap-4 mt-60 items-center text-center p-6 emailValidation">
			<p className="font-poppins">
				Veuillez valider votre adresse mail en cliquant sur le lien qui vient de vous être
				envoyé.
			</p>
			<a
				href=""
				className="font-poppins font-semibold Vblue">
				Je n’ai pas reçu de mail.
			</a>
		</div>
	);
}
