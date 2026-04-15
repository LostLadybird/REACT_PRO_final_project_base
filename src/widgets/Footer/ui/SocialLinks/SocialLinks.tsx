import { SOCIALS } from '../../model';
import styles from './SocialLinks.module.css';

export const SocialLinks = () => {
  return (
    <ul className={styles.socials}>
      {SOCIALS.map((social) => (
        <li key={social.alt}>
          <a className={styles.socials__link} href={social.href}>
            <img src={social.icon} alt={social.alt} />
          </a>
        </li>
      ))}
    </ul>
  );
};