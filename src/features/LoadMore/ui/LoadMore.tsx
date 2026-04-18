import { Alert, CircularProgress, Stack } from '@mui/material';
import { useRef } from 'react';
import { useLoadMore } from '../lib';
import { useProducts } from '../../../entities/products';

export const LoadMore = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { products, isLoading, isFetching: isProductsFetching } = useProducts();
  const { isEndOfList, isFetching } = useLoadMore({ ref });

  if (isLoading) return null;
  
  if (products.length === 0) return null;

  const showEndOfList = isEndOfList && !isProductsFetching;
  
  const showSpinner = (isFetching || isProductsFetching) && !isEndOfList;

  return (
    <Stack
      ref={ref}
      direction="row"
      spacing={2}
      useFlexGap
      sx={{
        my: 5,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {showSpinner && <CircularProgress />}
      {showEndOfList && <Alert severity="success">End of list!</Alert>}
    </Stack>
  );
};