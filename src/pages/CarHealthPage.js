import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CarHealthDashboard from '../components/CarHealthDashboard';
import { Box, Button } from '@mui/material';

function CarHealthPage() {
  const { carId } = useParams();
  const navigate = useNavigate();

  return (
    <Box sx={{ p: 3 }}>
      <Button 
        variant="outlined" 
        onClick={() => navigate(-1)}
        sx={{ mb: 2 }}
      >
        ← Back
      </Button>
      <CarHealthDashboard carId={carId} />
    </Box>
  );
}

export default CarHealthPage;
