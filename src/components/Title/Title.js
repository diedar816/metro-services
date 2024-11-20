import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

// Clsx
import clsx from 'clsx';

// Material UI Components
import Typography from '@material-ui/core/Typography';

// Material UI Icons
import ArrowBackIcon from '@material-ui/icons/ArrowBack';

export default function Title(props) {

  return (
    <>
      <div className={ clsx('d-flex justify-content-left align-items-center animate', props.show ? 'animate__bounceIn' : 'animate__fadeIn') }>
        { props.show && (
          <Link to="/" >
            <ArrowBackIcon style={{ color: 'rgb(11, 64, 141)' }} className="mr-3" />
          </Link>
        ) }

        <div> 
          <br/>
          <Typography variant="h5" style={{ color: 'rgb(11, 64, 141)'}}>{ props.children }</Typography>
          <br/>
        </div>
      </div>
    </>
  );
}

Title.propTypes = {
  children: PropTypes.node,
};