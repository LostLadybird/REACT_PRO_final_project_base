import { useCallback, useMemo, useState } from 'react';

export const usePagination = <T>(data: T[], itemsPerPage: number) => {
	const [currentPage, setCurrentPage] = useState<number>(1);
	const countPages = Math.ceil(data.length / itemsPerPage);
	const MIN_PAGE = 1;
	const totalPages = Math.ceil(data.length / itemsPerPage);

	const currentData = useMemo(() => {
		const start = (currentPage - 1) * itemsPerPage;
		const end = start + itemsPerPage;
		return data.slice(start, end);
	}, [data, currentPage, itemsPerPage]);

	const isFirstPage = currentPage === MIN_PAGE;
	const isLastPage = currentPage === totalPages;

	const nextPage = useCallback(() => {
		if (!isLastPage) {
			setCurrentPage((prev) => prev + 1);
		}
	}, [isLastPage]);

	const prevPage = useCallback(() => {
		if (!isFirstPage) {
			setCurrentPage((prev) => prev - 1);
		}
	}, [isFirstPage]);

	function setPagePaginated(page: number) {
		const pageNumber = Math.max(MIN_PAGE, page);
		setCurrentPage(() => Math.min(pageNumber, countPages));
	}

	return {
		currentData,
		countPages,
		currentPage,
		nextPage,
		prevPage,
		setPagePaginated,
	};
};
