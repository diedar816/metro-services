//import React from 'react';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles((theme) => ({
    root: {
      flexGrow: 1,
    },
    paper: {
      padding: theme.spacing(1),
      margin: 'auto',
      /* height: 220, */
      maxWidth: 1000,
    },
    text: {
      padding: 0,
      margin: 0,
      
    },
    image: {
      width: 128,
      height: 128,
    },
    image2: {
      width: 20,
      height: 20,
    },
    img: {
      margin: 'auto',
      display: 'block',
      maxWidth: '100%',
      maxHeight: '100%',
    },
  }));
  
  export default useStyles;