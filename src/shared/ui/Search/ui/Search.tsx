import styles from './Search.module.css';
import { useProductsSearchForm } from '../hooks/usePostsSearchForm';
import { IconButton, Input, InputAdornment } from '@mui/material';

export const Search = () => {
	const { searchValue, setSearchValue } = useProductsSearchForm();

	const handleChangeValue = (e: React.ChangeEvent<HTMLInputElement>) =>
		setSearchValue(e.target.value);

	const handleClearSearchText = () => setSearchValue('');

	return (
		<form className={styles['search']}>
			<Input
				type='text'
				className={styles['search__input']}
				placeholder='Поиск'
				fullWidth
				value={searchValue}
				onChange={handleChangeValue}
				endAdornment={
					searchValue && (
						<InputAdornment position='end'>
							<IconButton
								aria-label='очистить поиск'
								onClick={handleClearSearchText}
								edge='end'
								size='small'>
								x
							</IconButton>
						</InputAdornment>
					)
				}
			/>
		</form>
	);
};
