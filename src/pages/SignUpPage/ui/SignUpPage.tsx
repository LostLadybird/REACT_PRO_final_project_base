import { WithProtection } from '../../../features/WithProtection';
import { SignUpForm } from '../../../widgets/SignUpForm';

export const SignUpPage = WithProtection(() => {
	return <SignUpForm />;
});
