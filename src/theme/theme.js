import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    background: {
      default: '#F0FDFA',
      paper: '#FFFFFF',
    },
    primary: {
      main: '#0F766E',
      dark: '#134E4A',
    },
    divider: '#D1D5DB',
    text: {
      primary: '#134E4A',
      secondary: '#4B5563',
    },
    action: {
      hover: '#D1FAE5',
      selected: '#99F6E4',
    },
    custom: {
      headerBg: '#CCFBF1',
      dirtyBg:  '#FEF3C7',      // modified-row highlight (amber-50)
      dirtyHover: '#FDE68A',    // hover over a modified row
    },
  },
});

export default theme;
