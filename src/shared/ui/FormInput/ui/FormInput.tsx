import styles from './FormInput.module.css';
import { FieldError } from 'react-hook-form';

interface FormInputProps {
	name: string;
	id: string;
	type?: string;
	placeholder: string;
	register?: any;
	error?: FieldError;
	disabled?: boolean;
}

export const FormInput = ({
	name,
	id,
	type = 'text',
	placeholder,
	register,
	error,
	disabled = false,
}: FormInputProps) => {
	return (
		<label className={styles.label}>
			<input
				className={`${styles.input} ${error ? styles.error : ''}`}
				id={id}
				type={type}
				placeholder={placeholder}
				disabled={disabled}
				{...(register ? register(name) : { name })}
			/>

			{error && <span className={styles.errorMessage}>{error.message}</span>}
		</label>
	);
};
