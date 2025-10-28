# Project Dashboard Application

A modern, interactive dashboard for managing projects across different categories with priority tracking and status monitoring.

## Features

### 4-Column Layout
1. **Priority Column** - Organizes all projects by priority level (High, Medium, Low)
2. **Politics Column** - Projects related to politics
3. **Defense Column** - Projects related to defense
4. **Society Column** - Projects related to society

### Project Status Tracking
Each project can have one of three statuses:
- **On Track** - Project is progressing as planned (Green)
- **Off Track** - Project needs attention (Red)
- **Paused** - Project is temporarily halted (Orange)

### Key Features
- **Add New Projects** - Create projects with name, category, priority, status, and description
- **Drag & Drop** - Move projects between columns to change their category or priority
- **Status Management** - Click status buttons to update project status in real-time
- **Delete Projects** - Remove projects that are no longer needed
- **Persistent Storage** - Projects are saved in browser's local storage
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Real-time Counters** - Shows number of projects in each column

## How to Use

### Opening the Dashboard
1. Open `dashboard.html` in any modern web browser (Chrome, Firefox, Safari, Edge)
2. The dashboard will load with some sample projects to get you started

### Adding a New Project
1. Click the **"+ Add New Project"** button in the header
2. Fill in the project details:
   - **Project Name** (required)
   - **Category** (required): Politics, Defense, or Society
   - **Priority** (required): High, Medium, or Low
   - **Status** (required): On Track, Off Track, or Paused
   - **Description** (optional)
3. Click **"Add Project"** to create the project
4. The project will appear in both its category column and priority section

### Changing Project Status
- Click any of the three status buttons on a project card:
  - **On Track** - Green button
  - **Off Track** - Red button
  - **Paused** - Orange button
- The active status will be highlighted
- Changes are saved automatically

### Moving Projects (Drag & Drop)
1. Click and hold on any project card
2. Drag it to a different column or priority section
3. Release to drop the project in the new location
4. The project's category or priority will update automatically

### Deleting a Project
1. Click the **"Delete"** button on any project card
2. Confirm the deletion in the popup dialog
3. The project will be permanently removed

### Data Persistence
- All projects are automatically saved to your browser's local storage
- Projects will persist even after closing the browser
- To reset to default sample projects, clear your browser's local storage

## File Structure

```
dashboard.html      - Main HTML structure
dashboard.css       - Styling and layout
dashboard.js        - JavaScript functionality
```

## Customization

### Adding More Categories
To add more category columns, edit `dashboard.html`:
1. Add a new column section with unique IDs
2. Update the category options in the form
3. Add corresponding styles in `dashboard.css`

### Changing Colors
Edit the color values in `dashboard.css`:
- Priority colors: `.priority-label.high`, `.medium`, `.low`
- Status colors: `.status-btn.active.on-track`, etc.
- Category colors: `.column-header.politics`, `.defense`, `.society`

### Sample Projects
Default sample projects are defined in the `getDefaultProjects()` method in `dashboard.js`. You can modify or remove these to customize the initial state.

## Browser Compatibility

- Chrome/Edge: Fully supported
- Firefox: Fully supported
- Safari: Fully supported
- Internet Explorer: Not supported (use a modern browser)

## Tips

1. **Organization**: Use the priority column to get an overview of all high-priority items across categories
2. **Status Tracking**: Regularly update project statuses to maintain accurate tracking
3. **Descriptions**: Add detailed descriptions to provide context for each project
4. **Drag & Drop**: Quickly reorganize projects by dragging them between columns
5. **Mobile Use**: The dashboard is responsive and works on mobile devices with touch support

## Troubleshooting

**Projects not saving:**
- Check that your browser allows local storage
- Try a different browser
- Clear cache and reload

**Drag and drop not working:**
- Ensure you're using a modern browser
- On mobile, make sure touch events are enabled
- Try refreshing the page

**Layout issues:**
- Try zooming out if columns are cramped
- On mobile, scroll horizontally to see all columns
- Resize the browser window to trigger responsive layout

## Future Enhancements

Potential features for future versions:
- Export projects to CSV/JSON
- Import projects from files
- Project deadlines and timelines
- Team member assignments
- Project notes and comments
- Search and filter functionality
- Dark mode theme
- Multi-user collaboration
- Project archiving

---

Created for Project Derdio
