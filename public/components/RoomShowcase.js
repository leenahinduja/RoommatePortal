import React, { useState, useRef } from 'react';
import Room3DViewer from './Room3DViewer';
import './RoomShowcase.css';

const RoomShowcase = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [viewMode, setViewMode] = useState('2d'); // '2d' or '3d'
  const [rotation, setRotation] = useState(0); // Track image rotation in degrees
  const [zoomLevel, setZoomLevel] = useState(1); // Track zoom level (1 = 100%)
  const [customModelUrl, setCustomModelUrl] = useState(null); // Store the custom 3D model URL
  const [isUploading, setIsUploading] = useState(false); // Track upload state
  const imageRef = useRef(null);
  const fileInputRef = useRef(null);
  
  // Local room images
  const images = [
    '/room1.jpeg',
    '/room2.jpeg',
    '/room3.jpeg',
    '/room4.jpeg',
    '/room5.jpeg'
  ];

  // Function to navigate to the next image
  const nextImage = () => {
    setSelectedImage((prevIndex) => (prevIndex + 1) % images.length);
    // Reset rotation and zoom when changing images
    setRotation(0);
    setZoomLevel(1);
  };

  // Function to navigate to the previous image
  const prevImage = () => {
    setSelectedImage((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    // Reset rotation and zoom when changing images
    setRotation(0);
    setZoomLevel(1);
  };
  
  // Function to handle rotate button
  const handleRotate = () => {
    // Rotate image by 90 degrees clockwise
    setRotation((prevRotation) => (prevRotation + 90) % 360);
  };
  
  // Function to handle zoom in
  const handleZoomIn = () => {
    setZoomLevel((prevZoom) => Math.min(prevZoom + 0.25, 3)); // Max zoom: 300%
  };
  
  // Function to handle zoom out
  const handleZoomOut = () => {
    setZoomLevel((prevZoom) => Math.max(prevZoom - 0.25, 0.5)); // Min zoom: 50%
  };
  
  // Function to handle 3D model file upload
  const handleModelUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setIsUploading(true);
      
      // Create a URL for the uploaded file
      const objectUrl = URL.createObjectURL(file);
      setCustomModelUrl(objectUrl);
      setIsUploading(false);
      
      // Switch to 3D view mode
      setViewMode('3d');
    }
  };
  
  // Function to trigger file input click
  const triggerFileUpload = () => {
    fileInputRef.current.click();
  };
  
  // Function to reset to default 3D model
  const resetToDefaultModel = () => {
    if (customModelUrl) {
      URL.revokeObjectURL(customModelUrl); // Clean up the URL
      setCustomModelUrl(null);
    }
  };
  
  // Room details based on the Figma design
  const roomDetails = {
    title: "Modern Student Studio",
    subtitle: "Interactive 3D View",
    overview: {
      type: "Private Room",
      size: "250 sqft",
      rent: "$800/month",
      availableFrom: "August 1, 2024",
      leaseTerm: "12 Months",
      occupancy: "Single"
    },
    amenities: [
      "Furnished", "Private Bathroom", "Shared Kitchen",
      "High-speed Wi-Fi", "Laundry Access", 
      "Air Conditioning", "Utilities Included", "Study Desk"
    ],
    neighborhood: [
      { icon: "location", text: "5 min walk to Campus" },
      { icon: "store", text: "Grocery Store (10 min walk)" },
      { icon: "coffee", text: "Coffee Shops (2 min walk)" },
      { icon: "bus", text: "Bus Stop (1 min walk)" }
    ]
  };

  return (
    <div className="room-showcase">
      {/* Navigation */}
      <nav className="nav-container">
        <div className="nav-content">
          <div className="nav-flex">
            <div className="nav-logo">
              <div className="logo-text">RoommateFinder<span>Portal</span></div>
            </div>
            <div className="nav-links">
              <a href="#" className="nav-link">Home</a>
              <a href="#" className="nav-link">Find a Roommate</a>
              <a href="#" className="nav-link">Explore Rooms</a>
              <a href="#" className="nav-link">Marketplace</a>
            </div>
            <div className="nav-buttons">
              <button className="login-button">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V3zm1 0v12h12V3H4z" clipRule="evenodd" />
                  <path fillRule="evenodd" d="M10 7a1 1 0 011 1v3a1 1 0 11-2 0V8a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                Log In
              </button>
              <button className="signup-button">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="main-content">
        <div className="content-grid">
          {/* Left Column - Room Image and Controls */}
          <div>
            <div className="room-title-container">
              <h1 className="room-title">{roomDetails.title}</h1>
              <p className="room-subtitle">{roomDetails.subtitle}</p>
            </div>
            
            {/* View Mode Toggle */}
            <div className="view-toggle">
              <button 
                onClick={() => setViewMode('2d')}
                className={`view-toggle-button ${viewMode === '2d' ? 'active' : 'inactive'}`}
              >
                2D Photos
              </button>
              <button 
                onClick={() => setViewMode('3d')}
                className={`view-toggle-button ${viewMode === '3d' ? 'active' : 'inactive'}`}
              >
                3D View
              </button>
            </div>
            
            {/* Main Display - Conditionally render 2D or 3D view */}
            <div>
              {viewMode === '2d' ? (
                /* 2D Image Display */
                <div className="image-display">
                  <div className="image-container">
                    <img 
                      ref={imageRef}
                      src={images[selectedImage]} 
                      alt="Room view" 
                      className="room-image"
                      style={{ 
                        transform: `rotate(${rotation}deg) scale(${zoomLevel})`,
                        maxWidth: '100%',
                        maxHeight: '100%'
                      }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://via.placeholder.com/600x400?text=Room+Image";
                      }}
                    />
                  </div>
                  
                  {/* Left Navigation Button */}
                  <button 
                    onClick={prevImage}
                    className="nav-button nav-button-left"
                    aria-label="Previous image"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  
                  {/* Right Navigation Button */}
                  <button 
                    onClick={nextImage}
                    className="nav-button nav-button-right"
                    aria-label="Next image"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  
                  {/* Image Controls */}
                  <div className="image-controls">
                    {/* Zoom Out Button */}
                    <button 
                      onClick={handleZoomOut}
                      className="control-button"
                      aria-label="Zoom out"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                        <path fillRule="evenodd" d="M5 8a1 1 0 011-1h4a1 1 0 110 2H6a1 1 0 01-1-1z" clipRule="evenodd" />
                      </svg>
                    </button>
                    
                    {/* Zoom In Button */}
                    <button 
                      onClick={handleZoomIn}
                      className="control-button"
                      aria-label="Zoom in"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                        <path fillRule="evenodd" d="M8 5a1 1 0 00-1 1v1H6a1 1 0 000 2h1v1a1 1 0 002 0V9h1a1 1 0 000-2H9V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </button>
                    
                    {/* Rotate Button */}
                    <button 
                      onClick={handleRotate}
                      className="control-button"
                      aria-label="Rotate image"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                  
                  {/* Zoom Level Indicator */}
                  <div className="zoom-indicator">
                    {Math.round(zoomLevel * 100)}%
                  </div>
                </div>
              ) : (
                /* 3D Room Viewer */
                <div className="mb-4">
                  <Room3DViewer customModelUrl={customModelUrl} />
                  
                  {/* 3D Model Upload Controls */}
                  <div className="upload-controls">
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept=".glb,.gltf"
                      onChange={handleModelUpload}
                      className="file-input"
                    />
                    
                    <div className="upload-buttons">
                      <button
                        onClick={triggerFileUpload}
                        className="upload-button"
                        disabled={isUploading}
                      >
                        {isUploading ? (
                          <span>Uploading...</span>
                        ) : (
                          <>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                            </svg>
                            Upload Your 3D Room Model
                          </>
                        )}
                      </button>
                      
                      {customModelUrl && (
                        <button
                          onClick={resetToDefaultModel}
                          className="reset-button"
                        >
                          Reset to Default
                        </button>
                      )}
                    </div>
                    
                    <p className="upload-info">
                      Supported formats: .glb, .gltf (max 50MB)
                    </p>
                  </div>
                  
                  <div className="viewer-instructions">
                    Click and drag to rotate • Scroll to zoom • Right-click to pan
                  </div>
                </div>
              )}
              
              {/* Image Thumbnails - Only show in 2D mode */}
              {viewMode === '2d' && (
                <div className="thumbnails-container">
                  {images.map((image, index) => (
                    <button 
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`thumbnail-button ${selectedImage === index ? 'active' : ''}`}
                    >
                      <img 
                        src={image} 
                        alt={`Room thumbnail ${index + 1}`} 
                        className="thumbnail-image"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "https://via.placeholder.com/100?text=Thumb";
                        }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          {/* Right Column - Room Details */}
          <div>
            <div className="details-section">
              <h2 className="section-title">Room Overview</h2>
              
              <div className="overview-grid">
                <div>
                  <p className="overview-item-label">Type</p>
                  <p className="overview-item-value">{roomDetails.overview.type}</p>
                </div>
                <div>
                  <p className="overview-item-label">Size</p>
                  <p className="overview-item-value">{roomDetails.overview.size}</p>
                </div>
                <div>
                  <p className="overview-item-label">Rent</p>
                  <p className="overview-item-value">{roomDetails.overview.rent}</p>
                </div>
                <div>
                  <p className="overview-item-label">Available From</p>
                  <p className="overview-item-value">{roomDetails.overview.availableFrom}</p>
                </div>
                <div>
                  <p className="overview-item-label">Lease Term</p>
                  <p className="overview-item-value">{roomDetails.overview.leaseTerm}</p>
                </div>
                <div>
                  <p className="overview-item-label">Occupancy</p>
                  <p className="overview-item-value">{roomDetails.overview.occupancy}</p>
                </div>
              </div>
            </div>

            {/* Amenities Section */}
            <div className="details-section">
              <h2 className="section-title">Key Amenities</h2>
              <div className="amenities-container">
                {roomDetails.amenities.map((amenity, index) => (
                  <span key={index} className="amenity-tag">
                    {amenity}
                  </span>
                ))}
              </div>
            </div>

            {/* Neighborhood Section */}
            <div className="details-section">
              <h2 className="section-title">Neighborhood Highlights</h2>
              <div className="neighborhood-list">
                {roomDetails.neighborhood.map((item, index) => (
                  <div key={index} className="neighborhood-item">
                    <div className="neighborhood-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Photo Gallery */}
            <div className="details-section">
              <h2 className="section-title">Photo Gallery</h2>
              <div className="gallery-grid">
                {images.map((image, index) => (
                  <div 
                    key={index} 
                    className={`gallery-item ${selectedImage === index ? 'active' : ''}`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img 
                      src={image} 
                      alt={`Room view ${index + 1}`} 
                      className="gallery-image"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://via.placeholder.com/150?text=Room+${index + 1}`;
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Connect Button */}
            <button className="connect-button">
              <span>Connect with Roommates</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomShowcase;