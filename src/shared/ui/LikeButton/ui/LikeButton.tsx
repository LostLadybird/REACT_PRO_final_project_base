import classNames from 'classnames';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import styles from './LikeButton.module.css';

interface ILikeButtonProps {
	isLiked: boolean;
	isLoading?: boolean;
	onClick: () => void;
}

export const LikeButton = ({
	isLiked,
	isLoading = false,
	onClick,
}: ILikeButtonProps) => {
	return (
		<button
			className={classNames(styles.favorite, {
				[styles.favoriteActive]: isLiked,
			})}
			onClick={onClick}
			disabled={isLoading}
			aria-label={isLiked ? 'Убрать из избранного' : 'Добавить в избранное'}>
			{isLiked ? (
				<FavoriteIcon sx={{ fontSize: 24, color: '#f44336' }} />
			) : (
				<FavoriteBorderIcon sx={{ fontSize: 24 }} />
			)}
		</button>
	);
};
