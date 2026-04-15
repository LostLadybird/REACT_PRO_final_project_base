import { useSort } from '../hooks/useSort';
import { FormControl, MenuItem, Select, type SelectChangeEvent } from '@mui/material';
import { SORT_ITEMS } from '../model';

export const Sort = () => {
	const { sort, setSort } = useSort();

	const handleSortSelect = (e: SelectChangeEvent<Sort>) => {
		if (!e.target.value) return;

		setSort(e.target.value);
	};

return (
  <FormControl 
    size='small' 
    sx={{ 
      width: 'auto',
      maxWidth: 300,
      margin: '10px'
    }}
  >
    <Select
      value={sort}
      onChange={handleSortSelect}
      displayEmpty
      MenuProps={{
        disableScrollLock: true,
      }}
    >
      {SORT_ITEMS.map((p) => (
        <MenuItem key={p.title} value={p.value}>
          {p.title}
        </MenuItem>
      ))}
    </Select>
  </FormControl>
);
};
