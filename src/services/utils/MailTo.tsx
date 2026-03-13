import { Link } from 'react-router-dom';

export default function MailTo({ mailto }: { mailto: string }) {
	return (
		<Link
			to="#"
			onClick={(e) => {
				window.location.href = mailto;
				e.preventDefault();
			}}></Link>
	);
}

// <ButtonMailto label="Write me an E-Mail" mailto="mailto:no-reply@example.com" />
