import { List, ListItem, ListItemSuffix, Typography, IconButton } from '@material-tailwind/react';
import ArrowIcon from '../../services/utils/ArrowIcon';

export default function ProfileAssoEvents() {
	return (
		<>
			<List>
				<ListItem>
					<div>
						<Typography
							variant="h6"
							className="text-Vblack-900">
							Evènements
						</Typography>
						<Typography
							variant="small"
							color="gray"
							className="font-normal text-Vblue-700">
							Gérer mes évènements
							{/* {event} */}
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
