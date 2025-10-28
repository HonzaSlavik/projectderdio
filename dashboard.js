// Project Dashboard Application
class ProjectDashboard {
    constructor() {
        this.projects = this.loadProjects();
        this.draggedElement = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderProjects();
        this.updateProjectCounts();
    }

    setupEventListeners() {
        // Modal controls
        const modal = document.getElementById('projectModal');
        const addBtn = document.getElementById('addProjectBtn');
        const closeBtn = document.querySelector('.close');
        const cancelBtn = document.getElementById('cancelBtn');
        const form = document.getElementById('projectForm');

        addBtn.addEventListener('click', () => {
            modal.style.display = 'block';
        });

        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            form.reset();
        });

        cancelBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            form.reset();
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
                form.reset();
            }
        });

        // Form submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addProject();
            modal.style.display = 'none';
            form.reset();
        });

        // Setup drag and drop for all project lists
        this.setupDragAndDrop();
    }

    setupDragAndDrop() {
        const projectLists = document.querySelectorAll('.project-list');

        projectLists.forEach(list => {
            list.addEventListener('dragover', (e) => {
                e.preventDefault();
                list.classList.add('drag-over');
            });

            list.addEventListener('dragleave', () => {
                list.classList.remove('drag-over');
            });

            list.addEventListener('drop', (e) => {
                e.preventDefault();
                list.classList.remove('drag-over');

                const projectId = e.dataTransfer.getData('text/plain');
                const project = this.projects.find(p => p.id === projectId);

                if (project) {
                    // Determine new category or priority based on drop target
                    const targetList = e.currentTarget;
                    const targetId = targetList.id;

                    if (targetId.includes('priority-')) {
                        project.priority = targetId.replace('priority-', '');
                    } else if (targetId.includes('-projects')) {
                        project.category = targetId.replace('-projects', '');
                    }

                    this.saveProjects();
                    this.renderProjects();
                    this.updateProjectCounts();
                }
            });
        });
    }

    addProject() {
        const name = document.getElementById('projectName').value.trim();
        const category = document.getElementById('projectCategory').value;
        const priority = document.getElementById('projectPriority').value;
        const status = document.getElementById('projectStatus').value;
        const description = document.getElementById('projectDescription').value.trim();

        if (!name || !category || !priority) {
            alert('Please fill in all required fields');
            return;
        }

        const project = {
            id: this.generateId(),
            name,
            category,
            priority,
            status,
            description,
            createdAt: new Date().toISOString()
        };

        this.projects.push(project);
        this.saveProjects();
        this.renderProjects();
        this.updateProjectCounts();
    }

    deleteProject(id) {
        if (confirm('Are you sure you want to delete this project?')) {
            this.projects = this.projects.filter(p => p.id !== id);
            this.saveProjects();
            this.renderProjects();
            this.updateProjectCounts();
        }
    }

    updateProjectStatus(id, status) {
        const project = this.projects.find(p => p.id === id);
        if (project) {
            project.status = status;
            this.saveProjects();
            this.renderProjects();
        }
    }

    renderProjects() {
        // Clear all project lists
        document.querySelectorAll('.project-list').forEach(list => {
            list.innerHTML = '';
        });

        // Render projects in their respective categories and priorities
        this.projects.forEach(project => {
            const projectCard = this.createProjectCard(project);

            // Add to category column
            const categoryList = document.getElementById(`${project.category}-projects`);
            if (categoryList) {
                categoryList.appendChild(projectCard.cloneNode(true));
            }

            // Add to priority column
            const priorityList = document.getElementById(`priority-${project.priority}`);
            if (priorityList) {
                priorityList.appendChild(projectCard.cloneNode(true));
            }
        });

        // Re-attach event listeners after rendering
        this.attachCardEventListeners();
    }

    createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.draggable = true;
        card.dataset.projectId = project.id;

        const statusButtons = `
            <div class="status-selector">
                <button class="status-btn ${project.status === 'on-track' ? 'active on-track' : ''}"
                        data-status="on-track">On Track</button>
                <button class="status-btn ${project.status === 'off-track' ? 'active off-track' : ''}"
                        data-status="off-track">Off Track</button>
                <button class="status-btn ${project.status === 'paused' ? 'active paused' : ''}"
                        data-status="paused">Paused</button>
            </div>
        `;

        card.innerHTML = `
            <div class="project-header">
                <div class="project-name">${this.escapeHtml(project.name)}</div>
                <button class="delete-btn" data-action="delete">Delete</button>
            </div>
            ${project.description ? `<div class="project-description">${this.escapeHtml(project.description)}</div>` : ''}
            <div class="project-meta">
                <span class="badge priority-${project.priority}">Priority: ${project.priority}</span>
                <span class="badge category-${project.category}">${this.capitalizeFirst(project.category)}</span>
            </div>
            ${statusButtons}
        `;

        return card;
    }

    attachCardEventListeners() {
        // Drag events
        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', card.dataset.projectId);
                card.classList.add('dragging');
                this.draggedElement = card;
            });

            card.addEventListener('dragend', () => {
                card.classList.remove('dragging');
                this.draggedElement = null;
            });

            // Delete button
            const deleteBtn = card.querySelector('[data-action="delete"]');
            if (deleteBtn) {
                deleteBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.deleteProject(card.dataset.projectId);
                });
            }

            // Status buttons
            const statusBtns = card.querySelectorAll('.status-btn');
            statusBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const status = btn.dataset.status;
                    this.updateProjectStatus(card.dataset.projectId, status);
                });
            });
        });
    }

    updateProjectCounts() {
        // Update total count for priority column
        const priorityColumn = document.querySelector('.priority-column .project-count');
        if (priorityColumn) {
            priorityColumn.textContent = `${this.projects.length} projects`;
        }

        // Update counts for category columns
        ['politics', 'defense', 'society'].forEach(category => {
            const count = this.projects.filter(p => p.category === category).length;
            const countElement = document.querySelector(`.category-column[data-category="${category}"] .project-count`);
            if (countElement) {
                countElement.textContent = `${count} projects`;
            }
        });
    }

    // Utility methods
    generateId() {
        return `project-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    // Local storage methods
    saveProjects() {
        localStorage.setItem('dashboardProjects', JSON.stringify(this.projects));
    }

    loadProjects() {
        const stored = localStorage.getItem('dashboardProjects');
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (e) {
                console.error('Error loading projects:', e);
                return this.getDefaultProjects();
            }
        }
        return this.getDefaultProjects();
    }

    getDefaultProjects() {
        // Return some sample projects for demonstration
        return [
            {
                id: 'sample-1',
                name: 'ISS Atmospheric Research',
                category: 'society',
                priority: 'high',
                status: 'on-track',
                description: 'Measurement of atmospheric parameters in space vs. ground',
                createdAt: new Date().toISOString()
            },
            {
                id: 'sample-2',
                name: 'Defense Communications Protocol',
                category: 'defense',
                priority: 'high',
                status: 'on-track',
                description: 'Secure communication system for defense operations',
                createdAt: new Date().toISOString()
            },
            {
                id: 'sample-3',
                name: 'Policy Framework Review',
                category: 'politics',
                priority: 'medium',
                status: 'off-track',
                description: 'Review and update existing policy frameworks',
                createdAt: new Date().toISOString()
            },
            {
                id: 'sample-4',
                name: 'Community Outreach Program',
                category: 'society',
                priority: 'low',
                status: 'paused',
                description: 'Develop community engagement initiatives',
                createdAt: new Date().toISOString()
            }
        ];
    }
}

// Initialize the dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ProjectDashboard();
});
