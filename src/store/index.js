import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import tableReducer from './tableSlice';

export const store = configureStore({
  reducer: {
    table: tableReducer,
  },
});

export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;
