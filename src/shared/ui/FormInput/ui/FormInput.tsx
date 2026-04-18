import styles from './FormInput.module.css';

interface FormInputProps {
	name: string;
	id: string;
	type?: string;
	placeholder: string;
}

export const FormInput = ({
	name,
	id,
	type = 'text',
	placeholder,
}: FormInputProps) => {
	return (
		<label className={styles.label}>
			<input
				className={styles.input}
				name={name}
				id={id}
				type={type}
				placeholder={placeholder}
			/>
		</label>
	);
};
