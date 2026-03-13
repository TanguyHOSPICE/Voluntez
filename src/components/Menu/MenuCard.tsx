import AvatarImg from '../Avatar/AvatarImg';
import MenuCardItems from './MenuCardItems';

export default function MenuCard() {
	return (
		<>
			<div className="flex flex-col items-center w-max gap-4">
				{/* Avatar */}
				<AvatarImg />

				{/* CardItems */}
				<MenuCardItems />
			</div>
		</>
	);
}
