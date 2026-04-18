import classNames from 'classnames';
import styles from './SubmitButton.module.css';
import type { ReactNode } from 'react';

interface SubmitButtonProps {
	children?: ReactNode;
	className?: string;
	onClick?: () => void;
}

export const SubmitButton = ({
	children = 'Сохранить',
	className,
	onClick,
}: SubmitButtonProps) => {
	return (
		<button
			type='submit'
			className={classNames(
				styles.btn,
				styles.secondary,
				styles.maxContent,
				className
			)}
			onClick={onClick}>
			{children}
		</button>
	);
};
