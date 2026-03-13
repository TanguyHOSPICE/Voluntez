import { List, ListItem, Typography, IconButton, Avatar } from '@material-tailwind/react';
import ArrowIcon from '../../services/utils/ArrowIcon';
import AvatarImg from '../Avatar/AvatarImg';
import { ProfileUserDb } from '../../services/interfaces/ProfileUser';

interface ProfileAvatarInfosProps {
	avatarData: ProfileUserDb;
}

export default function ProfileAvatarInfos(props: ProfileAvatarInfosProps) {
	const { avatarData } = props;
	// console.log('🧙🏽‍♂️ ~ ProfileAvatarInfos ~ props:', props); // ! dev tool

	return (
		<>
			<div className="flex justify-between items-center">
				<List>
					<ListItem>
						<div>
							<Typography
								variant="h6"
								className="font-semibold font-poppins text-Vblack-900">
								Avatar
							</Typography>
							<Typography
								variant="small"
								color="gray"
								className="font-normal text-Vblue-700">
								{avatarData.avatar ? (
									<Avatar
										src={avatarData.avatar}
										alt="avatar modifié"
										size="xl"
									/>
								) : (
									// Si l'avatar n'existe pas, afficher une image par défaut
									<AvatarImg />
								)}
							</Typography>
						</div>
					</ListItem>
				</List>
				<div
					id="arrowBtn"
					className={`mr-5 `}>
					<IconButton
						variant="text"
						className="text-Vblack-900">
						<ArrowIcon />
					</IconButton>
				</div>
			</div>
		</>
	);
}
