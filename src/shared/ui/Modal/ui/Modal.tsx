import { FC, ReactNode, RefObject } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import styles from './Modal.module.css';

export interface IModalProps {
	title?: string;
	children: ReactNode;
	cancelText?: string;
	applyText?: string;
	closeButtonRef?: RefObject<HTMLButtonElement | null>;
	onClose?: () => void;
	onCancel?: () => void;
	onApply?: () => void;
}

export const Modal: FC<IModalProps> = ({
	title,
	children,
	applyText = 'Принять',
	cancelText = 'Отменить',
	closeButtonRef,
	onApply,
	onCancel,
	onClose,
}) => {
	return (
		<div className={styles.overlay} onClick={onClose}>
			<div className={styles.wrapper} onClick={(e) => e.stopPropagation()}>
				<div className={styles.header}>
					<h3 className={styles.title}>{title}</h3>
					{onClose && (
						<button
							ref={closeButtonRef}
							className={styles.closeButton}
							onClick={onClose}
							aria-label='Закрыть'>
							<CloseIcon fontSize='small' />
						</button>
					)}
				</div>

				<div className={styles.content}>{children}</div>

				<div className={styles.buttonWrapper}>
					{onCancel && (
						<button className={styles.cancelButton} onClick={onCancel}>
							{cancelText}
						</button>
					)}
					{onApply && (
						<button className={styles.applyButton} onClick={onApply}>
							{applyText}
						</button>
					)}
				</div>
			</div>
		</div>
	);
};
