import { Link } from 'react-router-dom';
import LogoIcon from '../assets/logo.svg?url';
import styles from './Logo.module.css';

export const Logo = () => {
	return (
		<Link to='/'>
			<img className={styles.logo} src={LogoIcon} alt='Логотип компании' />
		</Link>
	);
};
