import { List, ListItem, ListItemSuffix, Typography, IconButton } from '@material-tailwind/react';
import ArrowIcon from '../../services/utils/ArrowIcon';

export default function ProfileAssoInfos() {
	return (
		<>
			<List>
				<ListItem>
					<div>
						<Typography
							variant="h6"
							className="font-semibold font-poppins text-Vblack-900">
							Nom
						</Typography>
						<Typography
							variant="small"
							color="gray"
							className="font-normal  font-poppins text-Vblue-700">
							Nom d'une association/organisation
							{/* {association.name} */}
						</Typography>
					</div>
					<ListItemSuffix>
						<IconButton
							variant="text"
							color="blue-gray">
							<ArrowIcon />
						</IconButton>
					</ListItemSuffix>
				</ListItem>
				<ListItem>
					<div>
						<Typography
							variant="h6"
							className="font-semibold font-poppins text-Vblack-900">
							Nom du représentant
						</Typography>
						<Typography
							variant="small"
							className="font-normal  font-poppins text-Vblue-700">
							Nom du représentant de l'association/organisation
							{/* {user.firstname} {user.lastname}*/}
						</Typography>
					</div>
					<ListItemSuffix>
						<IconButton
							variant="text"
							color="blue-gray">
							<ArrowIcon />
						</IconButton>
					</ListItemSuffix>
				</ListItem>
				<ListItem>
					<div>
						<Typography
							variant="h6"
							className="font-semibold font-poppins text-Vblack-900">
							Date de création
						</Typography>
						<Typography
							variant="small"
							color="gray"
							className="font-normal  font-poppins text-Vblue-700">
							20/06/2024
							{/* {association.createdAt} */}
						</Typography>
					</div>
					<ListItemSuffix>
						<IconButton
							variant="text"
							color="blue-gray">
							<ArrowIcon />
						</IconButton>
					</ListItemSuffix>
				</ListItem>
				<ListItem>
					<div>
						<Typography
							variant="h6"
							className="font-semibold font-poppins text-Vblack-900">
							Adresse
						</Typography>
						<Typography
							variant="small"
							color="gray"
							className="font-normal font-poppins text-Vblue-700">
							7 rue des chenapans 56100 Lorient
							{/* {association.address} */}
						</Typography>
					</div>
					<ListItemSuffix>
						<IconButton
							variant="text"
							color="blue-gray">
							<ArrowIcon />
						</IconButton>
					</ListItemSuffix>
				</ListItem>
				<ListItem>
					<div>
						<Typography
							variant="h6"
							className="font-semibold font-poppins text-Vblack-900">
							Numéro de téléphone
						</Typography>
						<Typography
							variant="small"
							color="gray"
							className="font-normal font-poppins text-Vblue-700">
							06 06 06 06 06
							{/* {association.telephone} */}
						</Typography>
					</div>
					<ListItemSuffix>
						<IconButton
							variant="text"
							color="blue-gray">
							<ArrowIcon />
						</IconButton>
					</ListItemSuffix>
				</ListItem>
			</List>
		</>
	);
}
