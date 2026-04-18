import s from './LikeButton.module.css';
import { ReactComponent as LikeSvg } from '../../../assets/icons/like.svg';
import classNames from 'classnames';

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
			className={classNames(s.favorite, {
				[s.favoriteActive]: isLiked,
			})}
			onClick={onClick}
			disabled={isLoading}
			aria-label={isLiked ? 'Убрать из избранного' : 'Добавить в избранное'}>
			<LikeSvg />
		</button>
	);
};
