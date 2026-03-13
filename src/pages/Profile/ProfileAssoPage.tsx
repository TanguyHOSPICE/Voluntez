// Components import
import ProfileAssoMember from '../../components/Profile/ProfileAssoMember';
import ProfileAssoInfos from '../../components/Profile/ProfileAssoInfos';
import ProfileAssoEvents from '../../components/Profile/ProfileAssoEvents';
import ProfileDelAccount from '../../components/Profile/ProfileDelAccount';
import ProfileAssoLogo from '../../components/Profile/ProfileAssoLogo';

export default function ProfileAssoPage() {
	return (
		<>
			{/* Navbar */}
			<div className="profile__container mt-10 ml-10 font-poppins  ">
				<h1 className="text-2xl font-semibold text-Vblue-700">Informations Organisation</h1>
				{/* Infos personnelles */}
				<ProfileAssoInfos />
				<br />
				{/* Logo */}
				<ProfileAssoLogo />
				<br />
				{/* MembersAsso */}
				<ProfileAssoMember />
				<br />
				{/* EventsAsso */}
				<ProfileAssoEvents />
				<br />
				{/* DelAccount*/}
				<ProfileDelAccount />
			</div>
		</>
	);
}
