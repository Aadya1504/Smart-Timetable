# Smart Academic Timetable Scheduler

A comprehensive web-based timetable scheduling system for colleges that helps administrators and faculty efficiently schedule extra classes, lectures, and events while automatically preventing conflicts.

## Features

### Core Functionality
- **Conflict Detection**: Automatically checks faculty and classroom availability
- **Smart Scheduling**: Suggests alternative time slots when conflicts occur
- **Real-time Availability**: Instant feedback on scheduling conflicts
- **Constraint Satisfaction**: Ensures no double-booking of faculty or classrooms

### Admin Dashboard
- **Faculty Management**: Add and manage faculty members
- **Classroom Management**: Add and manage classroom resources
- **System Statistics**: View real-time statistics and usage data
- **Search & Filter**: Advanced search capabilities for schedules

### Export & Reporting
- **PDF Export**: Generate professional timetable reports
- **Excel Export**: Export data for further analysis
- **Flexible Filtering**: Filter by date, faculty, or classroom

### User Interface
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean, intuitive interface with Bootstrap 5
- **Real-time Feedback**: Instant validation and conflict detection
- **Accessibility**: WCAG compliant design

## Technology Stack

### Backend
- **Python Flask**: Web framework
- **SQLAlchemy**: Database ORM
- **SQLite**: Database (easily upgradeable to MySQL/PostgreSQL)
- **ReportLab**: PDF generation
- **OpenPyXL**: Excel file generation

### Frontend
- **HTML5/CSS3**: Modern web standards
- **Bootstrap 5**: Responsive UI framework
- **JavaScript (ES6+)**: Interactive functionality
- **Font Awesome**: Icons

## Installation

1. **Clone or download the project**
   ```bash
   cd "c:\Users\PC\Desktop\smart timetable"
   ```

2. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**
   ```bash
   python app.py
   ```

4. **Access the application**
   - Open your web browser
   - Navigate to `http://localhost:5000`

## Usage Guide

### Getting Started
1. **Access Admin Dashboard**: Go to `/admin` to set up faculty and classrooms
2. **Add Faculty**: Enter faculty details including name, email, department, and phone
3. **Add Classrooms**: Enter classroom details including room number, building, capacity, and equipment
4. **Schedule Classes**: Use the main interface to schedule new classes

### Scheduling a Class
1. **Select Faculty**: Choose from the dropdown list
2. **Enter Subject**: Type the subject name
3. **Set Date & Time**: Choose date, start time, and end time
4. **Check Availability**: Click "Check Availability" to see conflicts
5. **Choose Classroom**: Select a specific classroom or let the system auto-assign
6. **Schedule**: Click "Schedule Class" to confirm

### Handling Conflicts
- **Faculty Conflicts**: System shows existing commitments
- **Classroom Conflicts**: System shows room occupancy
- **Alternative Suggestions**: System suggests next available slots
- **Smart Resolution**: One-click application of suggested slots

### Viewing Schedules
- **Filter Options**: By date, faculty, or classroom
- **Export Options**: PDF or Excel format
- **Real-time Updates**: Schedules update automatically

## Database Schema

### Faculty Table
- `id`: Primary key
- `name`: Faculty name
- `email`: Email address (unique)
- `department`: Department name
- `phone`: Phone number

### Classroom Table
- `id`: Primary key
- `room_number`: Room identifier (unique)
- `building`: Building name
- `capacity`: Maximum occupancy
- `equipment`: JSON array of available equipment

### Schedule Table
- `id`: Primary key
- `faculty_id`: Foreign key to Faculty
- `classroom_id`: Foreign key to Classroom
- `subject`: Subject name
- `date`: Class date
- `start_time`: Start time
- `end_time`: End time
- `class_type`: Type (regular, extra, lab, etc.)
- `created_at`: Creation timestamp

## API Endpoints

### Faculty Management
- `GET /api/faculty` - List all faculty
- `POST /api/faculty` - Add new faculty

### Classroom Management
- `GET /api/classrooms` - List all classrooms
- `POST /api/classrooms` - Add new classroom

### Schedule Management
- `GET /api/schedules` - List schedules (with filters)
- `POST /api/schedules` - Create new schedule

### Availability Checking
- `POST /api/check-availability` - Check faculty and classroom availability

### Export Functions
- `GET /api/export/pdf` - Export schedules as PDF
- `GET /api/export/excel` - Export schedules as Excel

## Configuration

### Business Hours
- Default: 8:00 AM to 6:00 PM
- Configurable in `app.py` (validateBusinessHours function)

### Class Duration
- Minimum: 30 minutes
- Maximum: 3 hours
- Configurable in `main.js` (validateTimeRange function)

### Database
- Default: SQLite (`timetable.db`)
- Easily configurable to MySQL/PostgreSQL in `app.py`

## Sample Data

The application includes sample data for quick testing:
- **4 Faculty Members**: From different departments
- **5 Classrooms**: Various capacities and equipment
- **Automatic Setup**: Created on first run

## Troubleshooting

### Common Issues
1. **Port Already in Use**: Change port in `app.py` (default: 5000)
2. **Database Errors**: Delete `timetable.db` to reset database
3. **Import Errors**: Ensure all requirements are installed
4. **Browser Compatibility**: Use modern browsers (Chrome, Firefox, Safari, Edge)

### Error Messages
- **Faculty not available**: Check existing commitments
- **Classroom not available**: Check room occupancy
- **Invalid time range**: Ensure end time is after start time
- **Business hours violation**: Schedule within 8 AM - 6 PM

## Development

### File Structure
```
smart timetable/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── README.md             # This file
├── templates/            # HTML templates
│   ├── base.html         # Base template
│   ├── index.html        # Main scheduling page
│   └── admin.html        # Admin dashboard
└── static/               # Static files
    ├── css/
    │   └── style.css     # Custom styles
    └── js/
        ├── main.js       # Common JavaScript
        ├── schedule.js   # Scheduling functionality
        └── admin.js      # Admin functionality
```

### Extending the System
1. **Add New Fields**: Modify database models in `app.py`
2. **Custom Validation**: Add rules in JavaScript files
3. **New Features**: Follow the existing API pattern
4. **Styling**: Modify `style.css` for custom appearance

## Security Considerations

- **Input Validation**: All inputs are validated on both client and server
- **SQL Injection Prevention**: Using SQLAlchemy ORM
- **XSS Protection**: Template escaping enabled
- **CORS**: Configured for development (adjust for production)

## Production Deployment

### Recommendations
1. **Use PostgreSQL/MySQL**: Replace SQLite for production
2. **Environment Variables**: Use for sensitive configuration
3. **HTTPS**: Enable SSL/TLS encryption
4. **Authentication**: Add user authentication system
5. **Logging**: Implement comprehensive logging
6. **Monitoring**: Add application monitoring

### Environment Setup
```bash
# Production environment variables
export FLASK_ENV=production
export DATABASE_URL=postgresql://user:pass@localhost/timetable
export SECRET_KEY=your-secret-key-here
```

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or contributions, please refer to the project documentation or contact the development team.

---

**Smart Academic Timetable Scheduler** - Efficient, Conflict-Free Scheduling for Educational Institutions
