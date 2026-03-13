import { List, ListItem, ListItemPrefix, Card, IconButton } from '@material-tailwind/react';

import AccountIcon from '../../services/utils/AccountIcon';
import CalendarIcon from '../../services/utils/CalendarIcon';
import SkillsIcon from '../../services/utils/SkillsIcon';
import BadgesIcon from '../../services/utils/BadgesIcon';
import LogOutIcon from '../../services/utils/LogOutIcon';
import AssoIcon from '../../services/utils/AssoIcon';
// test

export default function MenuCardItems() {
	return (
		<>
			<Card className="flex flex-col items-center w-72">
				<List>
					<ListItem
						ripple={false}
						className="flex items-center py-1 ">
						<ListItemPrefix>
							<IconButton
								variant="text"
								color="blue-gray">
								<AccountIcon />
							</IconButton>
						</ListItemPrefix>
						Gérer mon profil
					</ListItem>
					<ListItem
						ripple={false}
						className="flex items-center py-1 ">
						<ListItemPrefix>
							<IconButton
								variant="text"
								color="blue-gray">
								<CalendarIcon />
							</IconButton>
						</ListItemPrefix>
						Mes évènements
					</ListItem>
					<ListItem
						ripple={false}
						className="flex items-center py-1 ">
						<ListItemPrefix>
							<IconButton
								variant="text"
								color="blue-gray">
								<SkillsIcon />
							</IconButton>
						</ListItemPrefix>
						Mes compétences
					</ListItem>
					<ListItem
						ripple={false}
						className="flex items-center py-1 mb-5">
						<ListItemPrefix>
							<IconButton
								variant="text"
								color="blue-gray">
								<BadgesIcon />
							</IconButton>
						</ListItemPrefix>
						Mes badges
					</ListItem>
					<ListItem
						ripple={false}
						className="flex items-center py-1 mb-5">
						<ListItemPrefix>
							<IconButton
								variant="text"
								color="blue-gray">
								<AssoIcon />
							</IconButton>
						</ListItemPrefix>
						Mon association
					</ListItem>
					<hr />
					<ListItem
						ripple={false}
						className="flex items-center py-1 mt-5 ">
						<ListItemPrefix>
							<IconButton
								variant="text"
								color="blue-gray">
								<LogOutIcon />
							</IconButton>
						</ListItemPrefix>
						Me déconnecter
					</ListItem>
				</List>
			</Card>
		</>
	);
}
