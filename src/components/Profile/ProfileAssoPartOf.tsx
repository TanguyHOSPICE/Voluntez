import { List, ListItem, ListItemSuffix, Typography, IconButton } from '@material-tailwind/react';
// Utils import
import ArrowIcon from '../../services/utils/ArrowIcon';
//  Modules import
import { Link } from 'react-router-dom';

export default function ProfileAssoPartOf() {
	return (
		<>
			<List>
				<Link to="/asso">
					<ListItem>
						<div className="flex flex-col mt-0">
							<Typography
								variant="h6"
								className="text-Vblack-900">
								Association/organisation
							</Typography>
							<div className="flex justify-between items-center mt-0 w-full">
								<Typography
									variant="small"
									color="gray"
									className="font-normal text-Vblue-700">
									Je suis responsable d'une association/organisation
									{/* Ouverture page */}
								</Typography>

								<ListItemSuffix>
									<IconButton
										variant="text"
										color="blue-gray">
										<ArrowIcon />
									</IconButton>
								</ListItemSuffix>
							</div>
						</div>
					</ListItem>
				</Link>
				<Link to="gmail.com">
					<ListItem>
						<div className="mt-0">
							<Typography
								variant="small"
								color="gray"
								className="font-normal text-Vblue-700">
								Je fais partie d'une association/organisation
								{/* Ouverture page */}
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
				</Link>
			</List>
		</>
	);
}
