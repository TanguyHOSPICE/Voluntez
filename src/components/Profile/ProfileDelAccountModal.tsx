import { useState } from 'react';
import { useParams } from 'react-router-dom';

interface ProfileDelAccountProps {
	delUser: () => void;
	cancel: (handleCancelClicked: boolean) => void;
}

export default function ProfileDelAccount(props: ProfileDelAccountProps) {
	const { userId } = useParams();

	const { delUser } = props;
	const [handleCancelClicked, setHandleCancelClicked] = useState(false);

	return (
		<>
			<h4 className="text-base font-poppins font-semibold text-red-500 ">
				Supprimer mon compte
			</h4>

			<p className="text-sm font-poppins font-normal text-Vgray-400">
				En supprimant votre compte, vous perdrez toutes vos données.
			</p>
			<div className="h-4 mt-5 mb-32">
				<button
					type="submit"
					className="text-sm font-poppins font-normal text-red-500 mr-4 border border-red-500 px-4 py-1 rounded-lg hover:bg-red-500 hover:text-white"
					onClick={delUser}>
					Supprimer mon compte
				</button>
				<button
					type="button"
					className="text-sm font-poppins font-normal text-gray-500 border border-gray-500 px-4 py-1 rounded-lg bg-white hover:bg-Vblue-700 hover:text-white"
					onClick={() => {
						setHandleCancelClicked(!handleCancelClicked);
						location.href = `${userId}`;
					}}>
					Annuler
				</button>
			</div>
		</>
	);
}
