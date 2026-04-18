import classNames from 'classnames';
import styles from './Footer.module.css';
import { Logo } from '../../../shared/ui/Logo';
import { SocialLinks } from './SocialLinks';
import { FooterNavigation } from './FooterNavigation';
import { CATALOG_LINKS, INFO_LINKS } from '../model';

export const Footer = () => {
	return (
		<footer className={styles.footer}>
			<div className='container'>
				<div className={styles.wrapper}>
					<div className={styles.column}>
						<Logo />
						<p className={styles.copyright}>© «Интернет-магазин DogFood.ru»</p>
					</div>
					<div className={styles.column}>
						<FooterNavigation links={CATALOG_LINKS} />
					</div>
					<div className={styles.column}>
						<FooterNavigation links={INFO_LINKS} />
					</div>
					<div className={styles.column}>
						<div className={styles.contacts}>
							<p className={styles.title}>Мы на связи</p>
							<a
								className={classNames(
									styles['contacts__tel'],
									styles['contacts__link']
								)}
								href='tel:89177172179'>
								8 (999) 00-00-00
							</a>
							<a
								className={classNames(
									styles['contacts__mail'],
									styles['contacts__link']
								)}
								href='mailto:hordog.ru@gmail.com'>
								dogfood.ru@gmail.com
							</a>
							<SocialLinks />
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
};
