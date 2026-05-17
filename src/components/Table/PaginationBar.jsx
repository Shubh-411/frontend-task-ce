import TablePagination from '@mui/material/TablePagination';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../../store/index';
import { selectPage, selectPageSize, selectTotalCount } from '../../store/selectors';
import { setPage, setPageSize } from '../../store/tableSlice';

function PaginationBar() {
  const dispatch = useAppDispatch();
  const page = useSelector(selectPage);
  const pageSize = useSelector(selectPageSize);
  const totalCount = useSelector(selectTotalCount);

  const handleChangePage = (_, newPage) => dispatch(setPage(newPage));
  const handleChangeRowsPerPage = e => dispatch(setPageSize(parseInt(e.target.value, 10)));

  return (
    <TablePagination
      component="div"
      count={totalCount}
      page={page}
      rowsPerPage={pageSize}
      onPageChange={handleChangePage}
      onRowsPerPageChange={handleChangeRowsPerPage}
      rowsPerPageOptions={[25, 50, 100, 200]}
    />
  );
}

export default PaginationBar;
