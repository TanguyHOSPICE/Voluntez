import { useQuery } from '@tanstack/react-query';
import { SignInForm } from '../../components/Form/SignInForm';
import LogoApp from '../../components/LogoApp/LogoApp';
// import { getUserByEmail } from '../../services/api/user';

export function SigninPage() {
	const { isLoading, isError } = useQuery<any>({
		queryKey: ['user'],
		// queryFn: () => getUserByEmail(),
		staleTime: 0,
	});

	return (
		<>
			<LogoApp />
			<div className="flex flex-col signIn_container">
				<SignInForm />
			</div>

			{isLoading && <span>Loading...</span>}
			{isError && <span>Erreur</span>}
		</>
	);
}
