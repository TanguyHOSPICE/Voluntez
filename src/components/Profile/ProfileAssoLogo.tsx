import { List, ListItem, ListItemSuffix, Typography, IconButton } from '@material-tailwind/react';
import ArrowIcon from '../../services/utils/ArrowIcon';

export default function ProfileAssoLogo() {
	return (
		<>
			<List>
				<ListItem>
					<div>
						<Typography
							variant="h6"
							className="text-Vblack-900">
							Logo
						</Typography>
						<Typography
							variant="small"
							color="gray"
							className="font-normal text-Vblue-700">
							Modifier le logo
							{/* {association.logo} */}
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
