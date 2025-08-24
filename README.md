# Smart Academic Timetable Scheduler

A lightweight, standalone web-based timetable scheduling system for colleges that helps administrators and faculty efficiently schedule extra classes, lectures, and events while automatically preventing conflicts. No server or installation required - runs directly in any web browser!

## Features

### Core Functionality
- **Conflict Detection**: Automatically checks faculty and classroom availability
- **Smart Scheduling**: Suggests alternative time slots when conflicts occur
- **Real-time Availability**: Instant feedback on scheduling conflicts
- **Constraint Satisfaction**: Ensures no double-booking of faculty or classrooms

### Management Interface
- **Faculty Management**: Add and manage faculty members with departments
- **Classroom Management**: Add and manage classroom resources with capacity
- **System Statistics**: View real-time statistics and usage data
- **Tabbed Interface**: Clean organization with Schedule, View, and Manage tabs

### Data & Export
- **CSV Export**: Export filtered schedules for analysis
- **Local Storage**: Data persists in browser between sessions
- **Flexible Filtering**: Filter by date, faculty, or classroom
- **Sample Data**: Pre-loaded with faculty and classrooms for testing

### User Interface
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean, intuitive interface with Bootstrap 5 and gradients
- **Real-time Feedback**: Instant validation and conflict detection
- **No Installation**: Just open index.html in any browser

## Technology Stack

### Frontend Only
- **HTML5**: Semantic markup and modern web standards
- **CSS3**: Advanced styling with gradients, animations, and responsive design
- **JavaScript (ES6+)**: Object-oriented programming with classes and modules
- **Bootstrap 5.3.0**: Responsive UI framework and components
- **Font Awesome 6.4.0**: Professional icons and visual elements

### Data Storage
- **localStorage**: Browser-based persistence (no database required)
- **JSON**: Structured data format for schedules, faculty, and classrooms

### Architecture
- **Client-Side Only**: Pure frontend application
- **No Backend Required**: Runs entirely in the browser
- **Offline Capable**: Works without internet after initial load

## Quick Start

1. **Download the project**
   - Clone from GitHub: `https://github.com/Aadya1504/Smart-Timetable`
   - Or download as ZIP file

2. **Open the application**
   - Simply double-click `index.html`
   - Or open `index.html` in any web browser

3. **Start using immediately**
   - No installation or setup required
   - Pre-loaded with sample data for testing

## Usage Guide

### Getting Started
1. **Open the Application**: Double-click `index.html` or open it in any web browser
2. **Navigate Tabs**: Use the three main tabs - Schedule Class, View Schedule, and Manage
3. **Add Data**: Start by adding faculty and classrooms in the "Manage" tab (or use pre-loaded sample data)

### Scheduling a Class
1. **Go to Schedule Tab**: Click on "Schedule Class" tab
2. **Select Faculty**: Choose from the dropdown list
3. **Enter Subject**: Type the subject name
4. **Set Date & Time**: Choose date, start time, and end time
5. **Select Classroom**: Choose from available classrooms
6. **Check Conflicts**: Click "Check Conflicts" to verify availability
7. **Schedule**: Click "Schedule Class" to confirm

### Handling Conflicts
- **Faculty Conflicts**: System shows existing commitments with time details
- **Classroom Conflicts**: System shows room occupancy information
- **Alternative Suggestions**: System automatically suggests next available time slots
- **Smart Resolution**: View suggested alternatives with available classrooms

### Viewing & Managing Schedules
- **View Schedule Tab**: See all scheduled classes with filtering options
- **Filter by Date**: Select specific dates to view
- **Filter by Faculty**: View schedules for specific faculty members
- **Export Data**: Download filtered schedules as CSV files
- **Delete Classes**: Remove scheduled classes with confirmation

### Managing Resources
- **Add Faculty**: Name and department information
- **Add Classrooms**: Room number, building, and capacity
- **View Statistics**: Real-time counts of classes, faculty, and daily schedules
- **Delete Resources**: Remove faculty or classrooms (with cascade delete of related schedules)

## Data Structure

### Faculty Object
```javascript
{
  id: unique_id,
  name: "Faculty Name",
  department: "Department Name"
}
```

### Classroom Object
```javascript
{
  id: unique_id,
  number: "Room Number",
  building: "Building Name",
  capacity: number
}
```

### Schedule Object
```javascript
{
  id: unique_id,
  facultyId: faculty_id,
  facultyName: "Faculty Name",
  subject: "Subject Name",
  date: "YYYY-MM-DD",
  startTime: "HH:MM",
  endTime: "HH:MM",
  classroomId: classroom_id,
  classroomName: "Room Number",
  building: "Building Name",
  classType: "regular|extra|lab|seminar",
  created: "ISO_timestamp"
}
```

## Configuration

### Business Hours
- Default: 9:00 AM to 5:00 PM
- Configurable in `script.js` (suggestAlternatives function)

### Class Duration
- Minimum: 30 minutes
- Maximum: 3 hours
- Configurable in `script.js` (validateTimeRange function)

### Data Storage
- Uses browser localStorage
- Data persists between sessions
- No external database required

## Sample Data

The application includes pre-loaded sample data:
- **4 Faculty Members**: Dr. John Smith (CS), Prof. Sarah Johnson (Math), Dr. Mike Brown (Physics), Prof. Lisa Davis (Chemistry)
- **5 Classrooms**: Various capacities from 20-50 students in buildings A, B, C, D

## Browser Compatibility

### Supported Browsers
- **Chrome**: Version 60+
- **Firefox**: Version 55+
- **Safari**: Version 12+
- **Edge**: Version 79+

### Required Features
- localStorage support
- ES6 JavaScript features
- CSS Grid and Flexbox
- Modern DOM APIs

## File Structure
```
smart-timetable-scheduler/
├── index.html          # Main application file
├── script.js           # JavaScript logic and functionality
├── README.md          # This documentation
└── .gitignore         # Git ignore rules
```

## Customization

### Styling
- Modify CSS variables in the `<style>` section of `index.html`
- Bootstrap 5 classes can be customized
- Color scheme uses CSS gradients

### Functionality
- Add new class types in the `classType` dropdown
- Modify time slots in the `suggestAlternatives` function
- Extend data validation in form handlers

### Sample Data
- Modify the default faculty and classroom arrays in `script.js`
- Add more pre-loaded schedules if needed

## Deployment

### GitHub Pages
1. Enable GitHub Pages in repository settings
2. Select "Deploy from a branch" → main branch
3. Your app will be live at: `https://aadya1504.github.io/Smart-Timetable/`

### Local Hosting
- No server required - works directly from file system
- Can be hosted on any static file server
- Works offline after initial load

## License

This project is open source and available under the MIT License.

## Repository

**GitHub**: [https://github.com/Aadya1504/Smart-Timetable](https://github.com/Aadya1504/Smart-Timetable)

---

**Smart Academic Timetable Scheduler** - Lightweight, Browser-Based Scheduling Solution
