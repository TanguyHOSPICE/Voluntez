import { useState } from 'react';

export default function ProfileDelAccount() {
	const [handleCancelClicked, setHandleCancelClicked] = useState(false);
	return (
		<>
			<h4
				className="text-base font-poppins font-semibold text-Vblue-400 mb-1"
				onClick={(): void => setHandleCancelClicked(!handleCancelClicked)}>
				Supprimer mon compte
			</h4>
		</>
	);
}
