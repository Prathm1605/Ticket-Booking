import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Skeleton, Typography } from '@mui/material';
import BrokenImageIcon from '@mui/icons-material/BrokenImage';

/**
 * AppImage
 * Standardized image component with loading skeleton and error fallback.
 */
export const AppImage = ({ src, alt, aspectRatio = 'auto', sx = {}, ...props }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleLoad = () => setIsLoaded(true);
  
  const handleError = () => {
    setIsLoaded(true);
    setHasError(true);
  };

  return (
    <Box 
      sx={{ 
        position: 'relative', 
        width: '100%', 
        overflow: 'hidden',
        aspectRatio: aspectRatio,
        ...sx 
      }}
    >
      {!isLoaded && !hasError && (
        <Skeleton 
          variant="rectangular" 
          animation="wave" 
          sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} 
        />
      )}
      
      {hasError ? (
        <Box 
          sx={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            bgcolor: 'action.hover',
            color: 'text.disabled'
          }}
        >
          <BrokenImageIcon sx={{ fontSize: 40, mb: 1 }} />
          <Typography variant="caption">Image not available</Typography>
        </Box>
      ) : (
        <Box
          component="img"
          src={src}
          alt={alt}
          onLoad={handleLoad}
          onError={handleError}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: isLoaded ? 1 : 0,
            transition: 'opacity 0.3s ease-in-out',
            display: 'block',
          }}
          {...props}
        />
      )}
    </Box>
  );
};

AppImage.propTypes = {
  src: PropTypes.string,
  alt: PropTypes.string.isRequired,
  aspectRatio: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  sx: PropTypes.object,
};
