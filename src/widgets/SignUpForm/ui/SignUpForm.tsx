import { FC } from 'react';
import { AuthForm } from '../../../features/AuthForm';
import { signUpFormSchema } from '../model';
import { useSignUpMutation } from '../../../entities/user';

export const SignUpForm: FC = () => {
	const [signUpRequestFn, { isLoading }] = useSignUpMutation();

	const handleSubmit = async (values: { email: string; password: string }) => {
		return signUpRequestFn(values).unwrap();
	};

	return (
		<AuthForm
			title='Sign Up'
			submitButtonText='Sign Up'
			linkText='SIGN IN'
			linkTo='/signin'
			schema={signUpFormSchema}
			isSubmitting={isLoading}
			onSubmit={handleSubmit}
		/>
	);
};
