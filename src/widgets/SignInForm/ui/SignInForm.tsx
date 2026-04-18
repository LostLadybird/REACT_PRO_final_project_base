import { FC } from 'react';
import { AuthForm } from '../../../features/AuthForm';
import { signInFormSchema } from '../model';
import { useSignInMutation } from '../../../entities/user';

export const SignInForm: FC = () => {
	const [signInRequestFn, { isLoading }] = useSignInMutation();

	const handleSubmit = async (values: { email: string; password: string }) => {
		return signInRequestFn(values).unwrap();
	};

	return (
		<AuthForm
			title='Sign In'
			submitButtonText='Sign IN'
			linkText='SIGN UP'
			linkTo='/signup'
			schema={signInFormSchema}
			isSubmitting={isLoading}
			onSubmit={handleSubmit}
		/>
	);
};
