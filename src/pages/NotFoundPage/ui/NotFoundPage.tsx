import { Link } from 'react-router-dom';
import styles from './NotFoudPage.module.css';

export const NotFoundPage = () => {
	return (
		<div className={styles.NotFoundPage}>
			<h1>Страница не найдена</h1>
			<Link to='/'>
				<button>Перейти на главную</button>
			</Link>
		</div>
	);
};
