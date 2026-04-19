import { IconButton, Input, InputAdornment } from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';
import styles from './Search.module.css';
import { useProductsSearchForm } from '../lib';
import { useEffect, useRef } from 'react';

export const Search = () => {
  const { searchValue, setSearchValue } = useProductsSearchForm();
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleChangeValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const currentValue = e.target.value;

    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);

    debounceTimerRef.current = setTimeout(() => {
      setSearchValue(currentValue);
    }, 1000);
  }

  const handleClearSearchText = () => {
    setSearchValue('');
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
  }

    useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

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