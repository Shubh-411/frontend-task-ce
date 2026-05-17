import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Typography from '@mui/material/Typography';

function UnsavedDialog({ open, onProceed, onStay }) {
  return (
    <Dialog open={open} onClose={onStay} aria-labelledby="unsaved-dialog-title">
      <DialogTitle id="unsaved-dialog-title">Unsaved Changes</DialogTitle>
      <DialogContent>
        <Typography>
          You have unsaved changes. If you leave now, your edits will be lost.
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onStay} variant="outlined">Stay</Button>
        <Button onClick={onProceed} variant="contained" color="primary">
          Leave anyway
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default UnsavedDialog;
