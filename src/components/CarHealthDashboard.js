import React, { useState, useEffect, useCallback } from 'react';
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Box, Card, CardContent, Typography, Grid,
  LinearProgress, IconButton, Tooltip, Chip, Paper
} from '@mui/material';
import {
  Speed as SpeedIcon,
  LocalGasStation as FuelIcon,
  DirectionsCar as CarIcon,
  Build as MaintenanceIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  Refresh as RefreshIcon,
  SupportAgent as SupportAgentIcon,
  LocalGasStation as LocalGasStationIcon
} from '@mui/icons-material';

const CarHealthDashboard = ({ carId }) => {
  const [carData, setCarData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const fetchCarData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/cars/${carId}/health`);
      if (!response.ok) throw new Error('Failed to fetch car health data');
      const data = await response.json();
      setCarData(data);
      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching car health data:', err);
    } finally {
      setLoading(false);
    }
  }, [carId]);

  useEffect(() => {
    fetchCarData();
    // Set up polling every 5 minutes
    const interval = setInterval(fetchCarData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchCarData]);

  const getHealthStatusIcon = (status) => {
    switch (status) {
      case 'excellent':
        return <CheckCircleIcon color="success" />;
      case 'good':
        return <CheckCircleIcon color="success" />;
      case 'needs_maintenance':
        return <WarningIcon color="warning" />;
      case 'warning':
        return <ErrorIcon color="error" />;
      default:
        return <InfoIcon color="info" />;
    }
  };

  const getHealthStatusColor = (status) => {
    switch (status) {
      case 'excellent': return '#4caf50';
      case 'good': return '#8bc34a';
      case 'needs_maintenance': return '#ff9800';
      case 'warning': return '#f44336';
      default: return '#9e9e9e';
    }
  };

  if (loading && !carData) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
        <Typography>Loading car health data...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box textAlign="center" p={3}>
        <Typography color="error">{error}</Typography>
        <IconButton onClick={fetchCarData} color="primary">
          <RefreshIcon />
          <Typography>Retry</Typography>
        </IconButton>
      </Box>
    );
  }

  const healthData = carData?.healthStatus || {};
  const fuelData = carData?.fuelLevel || 0;
  const mileageData = carData?.currentMileage || 0;
  const nextMaintenance = new Date(carData?.nextMaintenance || new Date());
  const daysToMaintenance = Math.ceil((nextMaintenance - new Date()) / (1000 * 60 * 60 * 24));

  const healthChartData = {
    labels: ['Engine', 'Tires', 'Battery'],
    datasets: [{
      data: [
        healthData.engine === 'excellent' ? 100 : 
        healthData.engine === 'good' ? 75 :
        healthData.engine === 'needs_maintenance' ? 50 : 25,
        healthData.tires === 'excellent' ? 100 : 
        healthData.tires === 'good' ? 75 :
        healthData.tires === 'needs_maintenance' ? 50 : 25,
        healthData.battery === 'excellent' ? 100 : 
        healthData.battery === 'good' ? 75 :
        healthData.battery === 'needs_maintenance' ? 50 : 25,
      ],
      backgroundColor: [
        getHealthStatusColor(healthData.engine),
        getHealthStatusColor(healthData.tires),
        getHealthStatusColor(healthData.battery)
      ]
    }]
  };

  const mileageHistory = [
    { date: '2023-01', value: 15000 },
    { date: '2023-02', value: 15200 },
    { date: '2023-03', value: 15450 },
    { date: '2023-04', value: 15700 },
    { date: '2023-05', value: 16000 },
    { date: '2023-06', value: mileageData }
  ];

  const mileageChartData = {
    labels: mileageHistory.map(item => item.date),
    datasets: [{
      label: 'Mileage (km)',
      data: mileageHistory.map(item => item.value),
      borderColor: '#1976d2',
      tension: 0.4,
      fill: false
    }]
  };

  return (
    <Box sx={{ p: 2 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" component="h2">
          <CarIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
          {carData?.name || 'Car'} Health Dashboard
        </Typography>
        <Box>
          <Tooltip title="Last updated">
            <Typography variant="caption" color="textSecondary" sx={{ mr: 2 }}>
              Updated: {lastUpdated.toLocaleTimeString()}
            </Typography>
          </Tooltip>
          <IconButton onClick={fetchCarData} size="small" color="primary">
            <RefreshIcon />
          </IconButton>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {/* Fuel Level */}
        <Grid item xs={12} md={4}>
          <Card elevation={3}>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <FuelIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6" component="div">Fuel Level</Typography>
              </Box>
              <Box display="flex" alignItems="center" mb={2}>
                <Box width="100%" mr={1}>
                  <LinearProgress 
                    variant="determinate" 
                    value={fuelData} 
                    sx={{ height: 10, borderRadius: 5 }}
                  />
                </Box>
                <Typography variant="body2" color="textSecondary">
                  {fuelData}%
                </Typography>
              </Box>
              <Typography variant="body2" color="textSecondary">
                {fuelData > 50 
                  ? 'Good fuel level' 
                  : fuelData > 20 
                    ? 'Consider refueling soon' 
                    : 'Low fuel! Please refuel'}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Mileage */}
        <Grid item xs={12} md={4}>
          <Card elevation={3}>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <SpeedIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6" component="div">Mileage</Typography>
              </Box>
              <Typography variant="h4" component="div" gutterBottom>
                {mileageData.toLocaleString()} km
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Last updated: {new Date(healthData.lastCheck).toLocaleDateString()}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Next Maintenance */}
        <Grid item xs={12} md={4}>
          <Card elevation={3}>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <MaintenanceIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6" component="div">Next Maintenance</Typography>
              </Box>
              <Typography variant="h6" gutterBottom>
                {nextMaintenance.toLocaleDateString()}
              </Typography>
              <Box display="flex" alignItems="center">
                <Chip 
                  label={`${daysToMaintenance} days left`} 
                  color={daysToMaintenance > 30 ? 'success' : daysToMaintenance > 7 ? 'warning' : 'error'}
                  size="small"
                  sx={{ mr: 1 }}
                />
                {daysToMaintenance <= 7 && (
                  <Chip 
                    icon={<WarningIcon />} 
                    label="Schedule Service" 
                    color="warning" 
                    variant="outlined"
                    size="small"
                    onClick={() => alert('Redirecting to service scheduling...')}
                    sx={{ cursor: 'pointer' }}
                  />
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Health Status */}
        <Grid item xs={12}>
          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Vehicle Health Status
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                  <Box textAlign="center">
                    <Typography variant="subtitle2" gutterBottom>Engine</Typography>
                    <Box display="flex" justifyContent="center" mb={2}>
                      {getHealthStatusIcon(healthData.engine)}
                    </Box>
                    <Chip 
                      label={healthData.engine.replace('_', ' ').toUpperCase()} 
                      size="small"
                      sx={{ 
                        backgroundColor: getHealthStatusColor(healthData.engine),
                        color: 'white',
                        fontWeight: 'bold'
                      }}
                    />
                  </Box>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Box textAlign="center">
                    <Typography variant="subtitle2" gutterBottom>Tires</Typography>
                    <Box display="flex" justifyContent="center" mb={2}>
                      {getHealthStatusIcon(healthData.tires)}
                    </Box>
                    <Chip 
                      label={healthData.tires.replace('_', ' ').toUpperCase()} 
                      size="small"
                      sx={{ 
                        backgroundColor: getHealthStatusColor(healthData.tires),
                        color: 'white',
                        fontWeight: 'bold'
                      }}
                    />
                  </Box>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Box textAlign="center">
                    <Typography variant="subtitle2" gutterBottom>Battery</Typography>
                    <Box display="flex" justifyContent="center" mb={2}>
                      {getHealthStatusIcon(healthData.battery)}
                    </Box>
                    <Chip 
                      label={healthData.battery.replace('_', ' ').toUpperCase()} 
                      size="small"
                      sx={{ 
                        backgroundColor: getHealthStatusColor(healthData.battery),
                        color: 'white',
                        fontWeight: 'bold'
                      }}
                    />
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Charts */}
        <Grid item xs={12} md={6}>
          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Mileage Trend</Typography>
              <Box height={250}>
                <Line 
                  data={mileageChartData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                      y: {
                        beginAtZero: false,
                        title: {
                          display: true,
                          text: 'Mileage (km)'
                        }
                      },
                      x: {
                        title: {
                          display: true,
                          text: 'Date'
                        }
                      }
                    }
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Health Overview</Typography>
              <Box height={250} position="relative">
                <Doughnut 
                  data={healthChartData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'bottom'
                      }
                    }
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Roadside Assistance */}
        <Grid item xs={12}>
          <Card elevation={3}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" component="div">
                  Roadside Assistance
                </Typography>
                <Chip 
                  label="24/7 Available" 
                  color="success" 
                  variant="outlined"
                  size="small"
                />
              </Box>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <Paper 
                    elevation={2} 
                    sx={{ 
                      p: 2, 
                      textAlign: 'center',
                      cursor: 'pointer',
                      '&:hover': { bgcolor: 'action.hover' }
                    }}
                    onClick={() => alert('Connecting to emergency services...')}
                  >
                    <ErrorIcon color="error" sx={{ fontSize: 40, mb: 1 }} />
                    <Typography variant="subtitle1">Emergency</Typography>
                    <Typography variant="body2" color="textSecondary">
                      Immediate assistance
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Paper 
                    elevation={2} 
                    sx={{ 
                      p: 2, 
                      textAlign: 'center',
                      cursor: 'pointer',
                      '&:hover': { bgcolor: 'action.hover' }
                    }}
                    onClick={() => alert('Opening fuel delivery service...')}
                  >
                    <LocalGasStationIcon color="warning" sx={{ fontSize: 40, mb: 1 }} />
                    <Typography variant="subtitle1">Fuel Delivery</Typography>
                    <Typography variant="body2" color="textSecondary">
                      Out of fuel? We'll bring it
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Paper 
                    elevation={2} 
                    sx={{ 
                      p: 2, 
                      textAlign: 'center',
                      cursor: 'pointer',
                      '&:hover': { bgcolor: 'action.hover' }
                    }}
                    onClick={() => alert('Connecting to customer support...')}
                  >
                    <SupportAgentIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
                    <Typography variant="subtitle1">Support</Typography>
                    <Typography variant="body2" color="textSecondary">
                      Need help? Contact us
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default CarHealthDashboard;
