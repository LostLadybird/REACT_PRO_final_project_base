import { IconButton } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { memo } from 'react';

type TRating = {
	rating?: number;
	isEdit?: boolean;
	onChange?: (rating: number) => void;
};

export const Rating = memo(
	({ rating = 0, isEdit = false, onChange }: TRating) => {
		const handleClick = (index: number) => {
			if (isEdit && onChange) {
				onChange(index + 1);
			}
		};

		return (
			<div style={{ display: 'flex', alignItems: 'center' }}>
				{[...Array(5)].map((_, index) => {
					const isFilled = index < rating;

					return isEdit ? (
						<IconButton
							key={index}
							onClick={() => handleClick(index)}
							size='small'
							sx={{ padding: 0.5 }}>
							{isFilled ? (
								<StarIcon sx={{ color: 'gold', fontSize: 24 }} />
							) : (
								<StarBorderIcon sx={{ color: 'gray', fontSize: 24 }} />
							)}
						</IconButton>
					) : (
						<span key={index} style={{ display: 'inline-flex' }}>
							{isFilled ? (
								<StarIcon sx={{ color: 'gold', fontSize: 24 }} />
							) : (
								<StarBorderIcon sx={{ color: 'gray', fontSize: 24 }} />
							)}
						</span>
					);
				})}
			</div>
		);
	}
);

Rating.displayName = 'Rating';
