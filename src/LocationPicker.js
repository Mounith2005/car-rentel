import React, { useState, useEffect, useCallback } from 'react';

function LocationPicker({ onLocationSelect, initialLocation }) {
  const [address, setAddress] = useState(initialLocation?.address || '');
  const [coordinates, setCoordinates] = useState(initialLocation?.coordinates || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [suggestions, setSuggestions] = useState([]);

  // Get user's current location
  const getCurrentLocation = () => {
    setLoading(true);
    setError('');

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        setCoordinates(coords);
        
        // Reverse geocode to get address
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.lat}&lon=${coords.lng}`
          );
          const data = await response.json();
          const fullAddress = data.display_name || `${coords.lat}, ${coords.lng}`;
          setAddress(fullAddress);
          
          if (onLocationSelect) {
            onLocationSelect({
              address: fullAddress,
              coordinates: coords
            });
          }
        } catch (err) {
          console.error('Geocoding error:', err);
          setAddress(`${coords.lat}, ${coords.lng}`);
        }
        
        setLoading(false);
      },
      (error) => {
        setError('Unable to retrieve your location: ' + error.message);
        setLoading(false);
      }
    );
  };

  // Search for address
  const searchAddress = useCallback(async (query) => {
    if (query.length < 3) {
      setSuggestions([]);
      return;
    }

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`
      );
      const data = await response.json();
      setSuggestions(data);
    } catch (err) {
      console.error('Search error:', err);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (address) {
        searchAddress(address);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [address, searchAddress]);

  const selectSuggestion = (suggestion) => {
    const coords = {
      lat: parseFloat(suggestion.lat),
      lng: parseFloat(suggestion.lon)
    };
    setCoordinates(coords);
    setAddress(suggestion.display_name);
    setSuggestions([]);
    
    if (onLocationSelect) {
      onLocationSelect({
        address: suggestion.display_name,
        coordinates: coords
      });
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.inputGroup}>
        <label style={styles.label}>Delivery Address</label>
        <div style={styles.inputWrapper}>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter your delivery address"
            style={styles.input}
          />
          <button
            type="button"
            onClick={getCurrentLocation}
            disabled={loading}
            style={styles.locationButton}
            title="Use my current location"
          >
            {loading ? '📍...' : '📍'}
          </button>
        </div>
        
        {error && (
          <p style={styles.error}>{error}</p>
        )}

        {suggestions.length > 0 && (
          <div style={styles.suggestions}>
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                style={styles.suggestionItem}
                onClick={() => selectSuggestion(suggestion)}
              >
                <span style={styles.suggestionIcon}>📍</span>
                <span style={styles.suggestionText}>{suggestion.display_name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {coordinates && (
        <div style={styles.mapContainer}>
          <div style={styles.mapPlaceholder}>
            <iframe
              title="Location Map"
              width="100%"
              height="200"
              frameBorder="0"
              style={{ border: 0, borderRadius: '8px' }}
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${coordinates.lng-0.01},${coordinates.lat-0.01},${coordinates.lng+0.01},${coordinates.lat+0.01}&layer=mapnik&marker=${coordinates.lat},${coordinates.lng}`}
              allowFullScreen
            />
            <p style={styles.coordinates}>
              📍 Lat: {coordinates.lat.toFixed(6)}, Lng: {coordinates.lng.toFixed(6)}
            </p>
          </div>
        </div>
      )}

      <div style={styles.hint}>
        💡 Tip: Click the 📍 button to use your current location or type your address
      </div>
    </div>
  );
}

const styles = {
  container: {
    marginBottom: '16px'
  },
  inputGroup: {
    position: 'relative'
  },
  label: {
    display: 'block',
    marginBottom: '6px',
    fontWeight: 'bold',
    color: '#555'
  },
  inputWrapper: {
    display: 'flex',
    gap: '8px'
  },
  input: {
    flex: 1,
    padding: '10px 12px',
    borderRadius: '5px',
    border: '1px solid #ccc',
    fontSize: '14px'
  },
  locationButton: {
    padding: '10px 16px',
    backgroundColor: '#10b981',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '18px',
    transition: 'background 0.2s'
  },
  error: {
    color: '#dc2626',
    fontSize: '12px',
    marginTop: '4px'
  },
  suggestions: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: '60px',
    backgroundColor: '#fff',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    marginTop: '4px',
    maxHeight: '200px',
    overflowY: 'auto',
    zIndex: 1000,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
  },
  suggestionItem: {
    padding: '12px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '8px',
    borderBottom: '1px solid #f3f4f6',
    transition: 'background 0.2s'
  },
  suggestionIcon: {
    fontSize: '16px',
    marginTop: '2px'
  },
  suggestionText: {
    fontSize: '14px',
    color: '#374151',
    flex: 1
  },
  mapContainer: {
    marginTop: '16px'
  },
  mapPlaceholder: {
    borderRadius: '8px',
    overflow: 'hidden',
    border: '1px solid #e5e7eb'
  },
  coordinates: {
    fontSize: '12px',
    color: '#6b7280',
    textAlign: 'center',
    padding: '8px',
    margin: 0,
    backgroundColor: '#f9fafb'
  },
  hint: {
    fontSize: '12px',
    color: '#6b7280',
    marginTop: '8px',
    fontStyle: 'italic'
  }
};

// Add hover effect
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    .suggestion-item:hover {
      background-color: #f3f4f6 !important;
    }
    .location-button:hover {
      background-color: #059669 !important;
    }
  `;
  document.head.appendChild(style);
}

export default LocationPicker;
