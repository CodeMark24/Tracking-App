# Tracking App

A simple web application that displays your current location on an interactive map using geolocation services.

## Description

This application allows users to track their geographical location in real-time. When you click the tracking button, the app requests permission to access your device's location and displays your coordinates on a map. The map supports multiple viewing styles including standard, dark mode, and satellite imagery.

## Features

- Real-time location tracking
- Interactive map display
- Multiple map styles (Standard, Dark, Satellite)
- Coordinate display in latitude and longitude
- Responsive design
- Simple and clean user interface

## Files Included

- **geoapp.htm** - Main HTML file containing the page structure
- **geoapp.css** - Stylesheet for visual design and layout
- **geoapp.js** - JavaScript file handling location tracking and map functionality

## Installation

1. Download all three files to the same folder on your computer
2. Make sure the files are named exactly as listed above
3. Open the geoapp.htm file in a web browser

## Usage

1. Open the application in your web browser
2. Click the "My Location" button
3. Allow location access when prompted by your browser
4. Your current location will appear on the map with a marker
5. Your coordinates will be displayed in the table above the map
6. Use the dropdown menu to switch between different map styles

## Requirements

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for loading map tiles)
- Device with location services enabled
- Permission to access location data

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Leaflet.js library for interactive maps
- OpenStreetMap tiles
- Geolocation API

## Map Styles

The application offers three map viewing options:

- **Standard** - Default OpenStreetMap view with streets and labels
- **Dark** - Dark themed map suitable for low-light viewing
- **Satellite** - Aerial imagery view powered by Esri

## Browser Compatibility

This application works on all modern browsers that support:
- Geolocation API
- ES6 JavaScript features
- CSS3

## Privacy Notice

This application only accesses your location when you click the tracking button. Location data is not stored or transmitted to any server. All processing happens locally in your browser.

## Troubleshooting

**Location not showing:**
- Ensure location services are enabled on your device
- Check that you granted location permission to your browser
- Verify you have an active internet connection

**Map not loading:**
- Check your internet connection
- Try refreshing the page
- Clear your browser cache if problems persist

**Button not working:**
- Make sure JavaScript is enabled in your browser
- Check the browser console for any error messages

## License

This is a demonstration project for educational purposes.

## Credits

- Map data from OpenStreetMap contributors
- Dark theme tiles from CARTO
- Satellite imagery from Esri
- Map functionality powered by Leaflet.js
