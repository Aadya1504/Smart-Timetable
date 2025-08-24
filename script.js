// Smart Timetable Scheduler - Pure JavaScript Version
// Data stored in localStorage for persistence

class TimetableScheduler {
    constructor() {
        this.schedules = JSON.parse(localStorage.getItem('schedules')) || [];
        this.faculty = JSON.parse(localStorage.getItem('faculty')) || [
            { id: 1, name: 'Dr. John Smith', department: 'Computer Science' },
            { id: 2, name: 'Prof. Sarah Johnson', department: 'Mathematics' },
            { id: 3, name: 'Dr. Mike Brown', department: 'Physics' },
            { id: 4, name: 'Prof. Lisa Davis', department: 'Chemistry' }
        ];
        this.classrooms = JSON.parse(localStorage.getItem('classrooms')) || [
            { id: 1, number: '101', building: 'A', capacity: 30 },
            { id: 2, number: '102', building: 'A', capacity: 40 },
            { id: 3, number: '201', building: 'B', capacity: 50 },
            { id: 4, number: '301', building: 'C', capacity: 25 },
            { id: 5, number: 'Lab1', building: 'D', capacity: 20 }
        ];
        
        this.init();
    }
    
    init() {
        this.saveData();
        this.populateDropdowns();
        this.updateStats();
        this.displaySchedule();
        this.displayFacultyList();
        this.displayClassroomList();
        this.setDefaultDate();
        this.bindEvents();
    }
    
    saveData() {
        localStorage.setItem('schedules', JSON.stringify(this.schedules));
        localStorage.setItem('faculty', JSON.stringify(this.faculty));
        localStorage.setItem('classrooms', JSON.stringify(this.classrooms));
    }
    
    setDefaultDate() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('dateInput').value = today;
        document.getElementById('filterDate').value = today;
    }
    
    populateDropdowns() {
        // Faculty dropdowns
        const facultySelects = ['facultySelect', 'filterFaculty'];
        facultySelects.forEach(selectId => {
            const select = document.getElementById(selectId);
            select.innerHTML = '<option value="">Select Faculty</option>';
            this.faculty.forEach(f => {
                select.innerHTML += `<option value="${f.id}">${f.name} (${f.department})</option>`;
            });
        });
        
        // Classroom dropdown
        const classroomSelect = document.getElementById('classroomSelect');
        classroomSelect.innerHTML = '<option value="">Select Classroom</option>';
        this.classrooms.forEach(c => {
            classroomSelect.innerHTML += `<option value="${c.id}">${c.building}-${c.number} (Cap: ${c.capacity})</option>`;
        });
    }
    
    bindEvents() {
        // Schedule form
        document.getElementById('scheduleForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.scheduleClass();
        });
        
        // Faculty form
        document.getElementById('facultyForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addFaculty();
        });
        
        // Classroom form
        document.getElementById('classroomForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addClassroom();
        });
    }
    
    scheduleClass() {
        const facultyId = parseInt(document.getElementById('facultySelect').value);
        const subject = document.getElementById('subjectInput').value;
        const date = document.getElementById('dateInput').value;
        const startTime = document.getElementById('startTimeInput').value;
        const endTime = document.getElementById('endTimeInput').value;
        const classroomId = parseInt(document.getElementById('classroomSelect').value);
        const classType = document.getElementById('classTypeSelect').value;
        
        if (!facultyId || !subject || !date || !startTime || !endTime || !classroomId) {
            this.showAlert('Please fill all required fields', 'warning');
            return;
        }
        
        // Validate time
        if (startTime >= endTime) {
            this.showAlert('End time must be after start time', 'danger');
            return;
        }
        
        // Check conflicts
        const conflicts = this.checkConflicts(facultyId, classroomId, date, startTime, endTime);
        if (conflicts.length > 0) {
            this.showConflicts(conflicts);
            return;
        }
        
        // Create schedule
        const schedule = {
            id: Date.now(),
            facultyId,
            facultyName: this.faculty.find(f => f.id === facultyId).name,
            subject,
            date,
            startTime,
            endTime,
            classroomId,
            classroomName: this.classrooms.find(c => c.id === classroomId).number,
            building: this.classrooms.find(c => c.id === classroomId).building,
            classType,
            created: new Date().toISOString()
        };
        
        this.schedules.push(schedule);
        this.saveData();
        this.updateStats();
        this.displaySchedule();
        
        // Reset form
        document.getElementById('scheduleForm').reset();
        this.setDefaultDate();
        
        this.showAlert('Class scheduled successfully!', 'success');
    }
    
    checkConflicts(facultyId, classroomId, date, startTime, endTime, excludeId = null) {
        const conflicts = [];
        
        this.schedules.forEach(schedule => {
            if (excludeId && schedule.id === excludeId) return;
            
            if (schedule.date === date) {
                // Check time overlap
                if (this.timeOverlap(startTime, endTime, schedule.startTime, schedule.endTime)) {
                    if (schedule.facultyId === facultyId) {
                        conflicts.push({
                            type: 'faculty',
                            message: `Faculty ${schedule.facultyName} is already teaching ${schedule.subject}`,
                            time: `${schedule.startTime} - ${schedule.endTime}`
                        });
                    }
                    
                    if (schedule.classroomId === classroomId) {
                        conflicts.push({
                            type: 'classroom',
                            message: `Classroom ${schedule.building}-${schedule.classroomName} is already occupied`,
                            time: `${schedule.startTime} - ${schedule.endTime}`,
                            subject: schedule.subject
                        });
                    }
                }
            }
        });
        
        return conflicts;
    }
    
    timeOverlap(start1, end1, start2, end2) {
        return start1 < end2 && end1 > start2;
    }
    
    showConflicts(conflicts) {
        let html = '<div class="alert alert-danger"><h6><i class="fas fa-exclamation-triangle me-2"></i>Scheduling Conflicts Found:</h6><ul class="mb-0">';
        conflicts.forEach(conflict => {
            html += `<li>${conflict.message} (${conflict.time})</li>`;
        });
        html += '</ul></div>';
        
        // Suggest alternatives
        html += this.suggestAlternatives();
        
        document.getElementById('conflictResult').innerHTML = html;
    }
    
    suggestAlternatives() {
        const date = document.getElementById('dateInput').value;
        const facultyId = parseInt(document.getElementById('facultySelect').value);
        
        let suggestions = '<div class="alert alert-info mt-2"><h6><i class="fas fa-lightbulb me-2"></i>Alternative Suggestions:</h6>';
        
        // Suggest next available slots
        const timeSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];
        let found = false;
        
        timeSlots.forEach(time => {
            const endTime = this.addHour(time);
            const conflicts = this.checkConflicts(facultyId, 0, date, time, endTime);
            
            if (conflicts.filter(c => c.type === 'faculty').length === 0 && !found) {
                const availableRooms = this.getAvailableRooms(date, time, endTime);
                if (availableRooms.length > 0) {
                    suggestions += `<p><strong>${time} - ${endTime}</strong> | Available rooms: ${availableRooms.slice(0, 2).map(r => r.building + '-' + r.number).join(', ')}</p>`;
                    found = true;
                }
            }
        });
        
        if (!found) {
            suggestions += '<p>No immediate alternatives found. Try a different date.</p>';
        }
        
        suggestions += '</div>';
        return suggestions;
    }
    
    getAvailableRooms(date, startTime, endTime) {
        return this.classrooms.filter(room => {
            const conflicts = this.checkConflicts(0, room.id, date, startTime, endTime);
            return conflicts.filter(c => c.type === 'classroom').length === 0;
        });
    }
    
    addHour(time) {
        const [hours, minutes] = time.split(':');
        const newHour = (parseInt(hours) + 1).toString().padStart(2, '0');
        return `${newHour}:${minutes}`;
    }
    
    displaySchedule() {
        const scheduleList = document.getElementById('scheduleList');
        const filterDate = document.getElementById('filterDate').value;
        const filterFaculty = document.getElementById('filterFaculty').value;
        
        let filteredSchedules = this.schedules;
        
        if (filterDate) {
            filteredSchedules = filteredSchedules.filter(s => s.date === filterDate);
        }
        
        if (filterFaculty) {
            filteredSchedules = filteredSchedules.filter(s => s.facultyId === parseInt(filterFaculty));
        }
        
        if (filteredSchedules.length === 0) {
            scheduleList.innerHTML = '<p class="text-muted text-center">No classes found for selected criteria</p>';
            return;
        }
        
        // Sort by date and time
        filteredSchedules.sort((a, b) => {
            if (a.date !== b.date) return new Date(a.date) - new Date(b.date);
            return a.startTime.localeCompare(b.startTime);
        });
        
        let html = '';
        filteredSchedules.forEach(schedule => {
            const classTypeColor = {
                'regular': 'primary',
                'extra': 'warning',
                'lab': 'info',
                'seminar': 'success'
            };
            
            html += `
                <div class="schedule-item">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <h6 class="mb-1">${schedule.subject}</h6>
                            <small class="text-muted">
                                <i class="fas fa-user me-1"></i>${schedule.facultyName} |
                                <i class="fas fa-door-open me-1"></i>${schedule.building}-${schedule.classroomName} |
                                <i class="fas fa-clock me-1"></i>${this.formatTime(schedule.startTime)} - ${this.formatTime(schedule.endTime)}
                            </small>
                        </div>
                        <div>
                            <span class="badge bg-${classTypeColor[schedule.classType] || 'secondary'}">${schedule.classType}</span>
                            <button class="btn btn-sm btn-outline-danger ms-2" onclick="scheduler.deleteSchedule(${schedule.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
        
        scheduleList.innerHTML = html;
    }
    
    deleteSchedule(id) {
        if (confirm('Are you sure you want to delete this class?')) {
            this.schedules = this.schedules.filter(s => s.id !== id);
            this.saveData();
            this.updateStats();
            this.displaySchedule();
            this.showAlert('Class deleted successfully', 'info');
        }
    }
    
    formatTime(time) {
        const [hours, minutes] = time.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour % 12 || 12;
        return `${displayHour}:${minutes} ${ampm}`;
    }
    
    formatDate(date) {
        return new Date(date).toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        });
    }
    
    updateStats() {
        const today = new Date().toISOString().split('T')[0];
        const todayClasses = this.schedules.filter(s => s.date === today).length;
        
        document.getElementById('totalClasses').textContent = this.schedules.length;
        document.getElementById('todayClasses').textContent = todayClasses;
        document.getElementById('totalFaculty').textContent = this.faculty.length;
    }
    
    addFaculty() {
        const name = document.getElementById('facultyName').value;
        const department = document.getElementById('facultyDept').value;
        
        if (!name || !department) {
            this.showAlert('Please fill all faculty fields', 'warning');
            return;
        }
        
        const faculty = {
            id: Date.now(),
            name,
            department
        };
        
        this.faculty.push(faculty);
        this.saveData();
        this.populateDropdowns();
        this.displayFacultyList();
        this.updateStats();
        
        document.getElementById('facultyForm').reset();
        this.showAlert('Faculty added successfully!', 'success');
    }
    
    addClassroom() {
        const number = document.getElementById('roomNumber').value;
        const building = document.getElementById('building').value;
        const capacity = parseInt(document.getElementById('capacity').value);
        
        if (!number || !building || !capacity) {
            this.showAlert('Please fill all classroom fields', 'warning');
            return;
        }
        
        const classroom = {
            id: Date.now(),
            number,
            building,
            capacity
        };
        
        this.classrooms.push(classroom);
        this.saveData();
        this.populateDropdowns();
        this.displayClassroomList();
        
        document.getElementById('classroomForm').reset();
        this.showAlert('Classroom added successfully!', 'success');
    }
    
    displayFacultyList() {
        const facultyList = document.getElementById('facultyList');
        let html = '';
        
        this.faculty.forEach(faculty => {
            html += `
                <div class="d-flex justify-content-between align-items-center p-2 border rounded mb-2">
                    <div>
                        <strong>${faculty.name}</strong><br>
                        <small class="text-muted">${faculty.department}</small>
                    </div>
                    <button class="btn btn-sm btn-outline-danger" onclick="scheduler.deleteFaculty(${faculty.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        });
        
        facultyList.innerHTML = html;
    }
    
    displayClassroomList() {
        const classroomList = document.getElementById('classroomList');
        let html = '';
        
        this.classrooms.forEach(classroom => {
            html += `
                <div class="d-flex justify-content-between align-items-center p-2 border rounded mb-2">
                    <div>
                        <strong>${classroom.building}-${classroom.number}</strong><br>
                        <small class="text-muted">Capacity: ${classroom.capacity}</small>
                    </div>
                    <button class="btn btn-sm btn-outline-danger" onclick="scheduler.deleteClassroom(${classroom.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        });
        
        classroomList.innerHTML = html;
    }
    
    deleteFaculty(id) {
        if (confirm('Are you sure? This will also delete all classes for this faculty.')) {
            this.faculty = this.faculty.filter(f => f.id !== id);
            this.schedules = this.schedules.filter(s => s.facultyId !== id);
            this.saveData();
            this.populateDropdowns();
            this.displayFacultyList();
            this.displaySchedule();
            this.updateStats();
            this.showAlert('Faculty deleted successfully', 'info');
        }
    }
    
    deleteClassroom(id) {
        if (confirm('Are you sure? This will also delete all classes in this classroom.')) {
            this.classrooms = this.classrooms.filter(c => c.id !== id);
            this.schedules = this.schedules.filter(s => s.classroomId !== id);
            this.saveData();
            this.populateDropdowns();
            this.displayClassroomList();
            this.displaySchedule();
            this.showAlert('Classroom deleted successfully', 'info');
        }
    }
    
    showAlert(message, type) {
        // Create alert element
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
        alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        // Insert at top of container
        const container = document.querySelector('.container-main');
        container.insertBefore(alertDiv, container.firstChild);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.remove();
            }
        }, 3000);
    }
}

// Global functions
function checkConflicts() {
    const facultyId = parseInt(document.getElementById('facultySelect').value);
    const date = document.getElementById('dateInput').value;
    const startTime = document.getElementById('startTimeInput').value;
    const endTime = document.getElementById('endTimeInput').value;
    const classroomId = parseInt(document.getElementById('classroomSelect').value);
    
    if (!facultyId || !date || !startTime || !endTime || !classroomId) {
        scheduler.showAlert('Please fill all fields to check conflicts', 'warning');
        return;
    }
    
    const conflicts = scheduler.checkConflicts(facultyId, classroomId, date, startTime, endTime);
    
    if (conflicts.length === 0) {
        document.getElementById('conflictResult').innerHTML = 
            '<div class="alert alert-success"><i class="fas fa-check-circle me-2"></i>No conflicts found! You can schedule this class.</div>';
    } else {
        scheduler.showConflicts(conflicts);
    }
}

function filterSchedule() {
    scheduler.displaySchedule();
}

function exportSchedule() {
    const schedules = scheduler.schedules;
    const filterDate = document.getElementById('filterDate').value;
    const filterFaculty = document.getElementById('filterFaculty').value;
    
    let filteredSchedules = schedules;
    
    if (filterDate) {
        filteredSchedules = filteredSchedules.filter(s => s.date === filterDate);
    }
    
    if (filterFaculty) {
        filteredSchedules = filteredSchedules.filter(s => s.facultyId === parseInt(filterFaculty));
    }
    
    // Create CSV content
    let csv = 'Date,Time,Subject,Faculty,Classroom,Type\n';
    filteredSchedules.forEach(schedule => {
        csv += `"${schedule.date}","${schedule.startTime} - ${schedule.endTime}","${schedule.subject}","${schedule.facultyName}","${schedule.building}-${schedule.classroomName}","${schedule.classType}"\n`;
    });
    
    // Download CSV
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `timetable_${filterDate || 'all'}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    scheduler.showAlert('Schedule exported successfully!', 'success');
}

// Initialize when page loads
let scheduler;
document.addEventListener('DOMContentLoaded', function() {
    scheduler = new TimetableScheduler();
});
