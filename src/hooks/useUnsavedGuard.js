import { useEffect, useState, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { selectDirtyRows } from '../store/selectors';

export function useUnsavedGuard() {
  const dirtyRows = useSelector(selectDirtyRows);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [pendingConfirm, setPendingConfirm] = useState(null);

  useEffect(() => {
    if (!dirtyRows.length) return;
    const handler = e => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [dirtyRows.length]);

  const promptIfDirty = useCallback((onConfirm) => {
    if (!dirtyRows.length) {
      onConfirm();
      return;
    }
    setPendingConfirm(() => onConfirm);
    setDialogOpen(true);
  }, [dirtyRows.length]);

  const handleProceed = useCallback(() => {
    setDialogOpen(false);
    if (pendingConfirm) pendingConfirm();
    setPendingConfirm(null);
  }, [pendingConfirm]);

  const handleStay = useCallback(() => {
    setDialogOpen(false);
    setPendingConfirm(null);
  }, []);

  return { dialogOpen, promptIfDirty, handleProceed, handleStay };
}
