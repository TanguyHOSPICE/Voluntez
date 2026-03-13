import MenuCard from '../../components/Menu/MenuCard';
import LogoApp from '../../components/LogoApp/LogoApp';

export default function MenuPage() {
	return (
		<>
			<div className="menuContainer flex flex-col items-center justify-center gap-2.5 mt-16">
				{/* LogoApp */}
				<LogoApp />
				{/* CardMenu */}
				<MenuCard />
			</div>
		</>
	);
}
