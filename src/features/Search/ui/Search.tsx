import { IconButton, Input, InputAdornment } from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';
import styles from './Search.module.css';
import { useProductsSearchForm } from '../lib';

export const Search = () => {
  const { searchValue, setSearchValue } = useProductsSearchForm();

  const handleChangeValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  }

  const handleClearSearchText = () => {
    setSearchValue('');
  }

  return (
    <form className={styles.search}>
      <Input
        type="text"
        className={styles.input}
        placeholder="Поиск"
        fullWidth
        value={searchValue}
        onChange={handleChangeValue}
        disableUnderline
        endAdornment={
          searchValue && (
            <InputAdornment position="end">
              <IconButton
                aria-label="очистить поиск"
                onClick={handleClearSearchText}
                edge="end"
                size="small"
                sx={{
                  color: '#7b8e98',
                  '&:hover': {
                    color: '#feba0c',
                    backgroundColor: 'transparent',
                  },
                }}
              >
                <ClearIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          )
        }
      />
    </form>
  );
};