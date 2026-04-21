import { FC, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Modal, type IModalProps } from './Modal';

interface ModalPortalProps extends IModalProps {
	isOpen: boolean;
	triggerRef?: React.RefObject<HTMLElement | null>;
}

export const ModalPortal: FC<ModalPortalProps> = ({
	isOpen,
	triggerRef,
	onClose,
	...modalProps
}) => {
	const closeButtonRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!isOpen) return;

		closeButtonRef.current?.focus();

		const handleEscape = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				onClose?.();
			}
		};

		document.body.style.overflow = 'hidden';
		document.addEventListener('keydown', handleEscape);

		return () => {
			document.body.style.overflow = '';
			document.removeEventListener('keydown', handleEscape);

			triggerRef?.current?.focus();
		};
	}, [isOpen, onClose, triggerRef]);

	if (!isOpen) return null;

	let modalRoot = document.getElementById('modal-root');

	if (!modalRoot) {
		modalRoot = document.createElement('div');
		modalRoot.id = 'modal-root';
		document.body.appendChild(modalRoot);
	}

	return createPortal(
		<Modal {...modalProps} onClose={onClose} closeButtonRef={closeButtonRef} />,
		modalRoot
	);
};
