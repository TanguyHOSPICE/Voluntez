import './App.css';
// Modules import
import { Routes, Route } from 'react-router-dom';
// Pages import
import MenuPage from './pages/Menu/MenuPage';

// Components utils import
import PrivateRoute from './services/utils/PrivateRoute';
import NotFoundPage from './services/utils/NotFoundPage';
import ProfilePage from './pages/Profile/ProfilePage';
import ProfileAssoPage from './pages/Profile/ProfileAssoPage';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { SigninPage } from './pages/Signin/SigninPage';
import { Signin_ForgotPasswordPage } from './pages/Signin/Signin_ForgotPasswordPage';
import { SignupPage } from './pages/Signup/SignUpPage';
import Footer from './components/Footer/Footer';

function App() {
	return (
		<>
			<Routes>
				<Route element={<PrivateRoute />}>
					<Route
						path="/signup"
						element={<SignupPage />}
					/>
					<Route
						path="/signin"
						element={<SigninPage />}
					/>
					<Route
						path="/signin/forgot_password"
						element={<Signin_ForgotPasswordPage />}
					/>
					<Route
						path="/profile/:userId"
						element={<ProfilePage />}
					/>
					<Route
						path="/menu"
						element={<MenuPage />}
					/>
					<Route
						path="/asso"
						element={<ProfileAssoPage />}
					/>
				</Route>
				<Route
					path="*"
					element={<NotFoundPage />}
				/>
			</Routes>
			<Footer />
			<ReactQueryDevtools />
		</>
	);
}

export default App;
