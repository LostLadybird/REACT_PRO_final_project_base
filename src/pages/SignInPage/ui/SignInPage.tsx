import { WithProtection } from '../../../features/WithProtection';
import { SignInForm } from '../../../widgets/SignInForm';

export const SignInPage = WithProtection(() => {
	return <SignInForm />;
});
