import { useNavigate } from 'react-router-dom';
import { ReactComponent as BackSvg } from './../../../assets/icons/back.svg';
import styles from './ButtonBack.module.css';

export const ButtonBack = () => {
	const navigate = useNavigate();

	const onClickBack = () => navigate(-1);
	return (
		<button onClick={onClickBack} className={styles.btnBack}>
			<BackSvg />
			Назад
		</button>
	);
};
