import { useNavigate } from 'react-router-dom';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import styles from './ButtonBack.module.css';

export const ButtonBack = () => {
	const navigate = useNavigate();

	const onClickBack = () => navigate(-1);
	return (
		<button onClick={onClickBack} className={styles.btnBack}>
			<ArrowBackIosIcon sx={{ fontSize: 20 }} />
			Назад
		</button>
	);
};
