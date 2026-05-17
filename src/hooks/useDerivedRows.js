import { useSelector } from 'react-redux';
import { selectVisibleRows, selectTotalCount } from '../store/selectors';

export function useDerivedRows() {
  const visibleRows = useSelector(selectVisibleRows);
  const totalCount = useSelector(selectTotalCount);
  return { visibleRows, totalCount };
}
