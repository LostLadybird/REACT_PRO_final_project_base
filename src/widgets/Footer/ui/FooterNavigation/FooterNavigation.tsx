import styles from './FooterNavigation.module.css';

interface FooterNavigationProps {
  links: Array<{
    href: string;
    label: string;
  }>;
}

export const FooterNavigation = ({ links }: FooterNavigationProps) => {
  return (
    <nav className={styles.menu}>
      {links.map((link, index) => (
        <a key={`link-${index}`} href={link.href} className={styles.item}>
          {link.label}
        </a>
      ))}
    </nav>
  );
};