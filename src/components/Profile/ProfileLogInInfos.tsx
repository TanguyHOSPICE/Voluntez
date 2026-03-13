import { List, ListItem, Typography, IconButton } from '@material-tailwind/react';
import ArrowIcon from '../../services/utils/ArrowIcon';

export default function ProfileLogInInfos() {
	return (
		<>
			<div
				// key={index}
				className="flex justify-between items-center">
				<List>
					<ListItem>
						<div>
							<Typography
								variant="h6"
								className="font-semibold font-poppins text-Vblack-900">
								Email
							</Typography>
							<Typography
								variant="small"
								color="gray"
								className="font-normal font-poppins text-Vblue-700">
								{'*****@*****'}
							</Typography>
						</div>
					</ListItem>
					<ListItem>
						<div>
							<Typography
								variant="h6"
								className="text-Vblack-900">
								Mot de passe
							</Typography>
							<Typography
								variant="small"
								color="gray"
								className="font-normal font-poppins text-Vblue-700">
								{'•'.repeat(8)}
							</Typography>
						</div>
					</ListItem>
				</List>
				<div
					id="arrowBtn"
					className={`mr-5 `}>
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
