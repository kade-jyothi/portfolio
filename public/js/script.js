// DOM Elements
const navMenu = document.querySelector('.nav-menu');
const navToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelectorAll('.nav-link');
const projectsContainer = document.getElementById('projects-container');
const contactForm = document.getElementById('contact-form');
const filterBtns = document.querySelectorAll('.filter-btn');

// Mobile Navigation Toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Projects data and functionality
let allProjects = [];

// Fetch projects from API
async function fetchProjects() {
    try {
        const response = await fetch('/api/projects');
        const projects = await response.json();
        allProjects = projects;
        displayProjects(projects);
    } catch (error) {
        console.error('Error fetching projects:', error);
        displaySampleProjects();
    }
}

// Display sample projects if API fails
function displaySampleProjects() {
    console.log('Displaying sample projects...');
    const sampleProjects = [
        {
            _id: '1',
            title: 'Campus Intelligence System',
            description: 'Comprehensive campus management solution with student information system, attendance tracking, grade management, and automated reporting features.',
            technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT'],
            imageUrl: 'https://via.placeholder.com/400x250',
            projectUrl: '',
            githubUrl: 'https://github.com/kade-jyothi/campus-intelligence-system.git',
            featured: true
        }
    ];
    
    allProjects = sampleProjects;
    displayProjects(sampleProjects);
}

// Display projects in the grid
function displayProjects(projects) {
    projectsContainer.innerHTML = '';
    
    if (projects.length === 0) {
        projectsContainer.innerHTML = '<div class="loading">No projects found.</div>';
        return;
    }
    
    projects.forEach(project => {
        const projectCard = createProjectCard(project);
        projectsContainer.appendChild(projectCard);
    });
}

// Create project card element
function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card fade-in';
    
    const technologies = project.technologies.map(tech => 
        `<span class="tech-tag">${tech}</span>`
    ).join('');
    
    card.innerHTML = `
        <img src="${project.imageUrl}" alt="${project.title}" class="project-image">
        <div class="project-content">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <div class="project-tech">${technologies}</div>
            <div class="project-links">
                ${project.projectUrl ? `<a href="${project.projectUrl}" target="_blank" class="project-link">
                    <i class="fas fa-external-link-alt"></i> Live Demo
                </a>` : ''}
                ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank" class="project-link">
                    <i class="fab fa-github"></i> GitHub
                </a>` : ''}
            </div>
        </div>
    `;
    
    return card;
}

// Filter projects
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        filterProjects(filter);
    });
});

function filterProjects(filter) {
    let filteredProjects = allProjects;
    
    if (filter !== 'all') {
        filteredProjects = allProjects.filter(project => {
            // Simple filtering based on project title or description
            const searchText = filter.toLowerCase();
            return project.title.toLowerCase().includes(searchText) || 
                   project.description.toLowerCase().includes(searchText) ||
                   project.technologies.some(tech => tech.toLowerCase().includes(searchText));
        });
    }
    
    displayProjects(filteredProjects);
}

// Contact form submission
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message')
    };
    
    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            showNotification('Message sent successfully!', 'success');
            contactForm.reset();
        } else {
            showNotification('Failed to send message. Please try again.', 'error');
        }
    } catch (error) {
        console.error('Error submitting form:', error);
        showNotification('Failed to send message. Please try again.', 'error');
    }
});

// Show notification
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        ${type === 'success' ? 'background: #10b981;' : 'background: #ef4444;'}
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.project-card, .skill-category, .stat-item');
    animatedElements.forEach(el => observer.observe(el));
    
    // Fetch projects on page load
    fetchProjects();
});

// Add typing effect to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.innerHTML;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 50);
        }, 500);
    }
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Form validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Add real-time validation to contact form
const emailInput = document.getElementById('email');
if (emailInput) {
    emailInput.addEventListener('blur', () => {
        if (!validateEmail(emailInput.value)) {
            emailInput.style.borderColor = '#ef4444';
        } else {
            emailInput.style.borderColor = '#10b981';
        }
    });
}

// Add loading state to buttons
function setButtonLoading(button, loading) {
    if (loading) {
        button.disabled = true;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    } else {
        button.disabled = false;
        button.innerHTML = 'Send Message';
    }
}

// Enhanced contact form with loading state
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    setButtonLoading(submitBtn, true);
    
    const formData = new FormData(contactForm);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message')
    };
    
    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            showNotification('Message sent successfully!', 'success');
            contactForm.reset();
        } else {
            showNotification('Failed to send message. Please try again.', 'error');
        }
    } catch (error) {
        console.error('Error submitting form:', error);
        showNotification('Failed to send message. Please try again.', 'error');
    } finally {
        setButtonLoading(submitBtn, false);
    }
});

// Initialize projects on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, fetching projects...');
    // Force display sample projects immediately
    displaySampleProjects();
    fetchProjects();
});

// Backup: Display projects immediately when script loads
console.log('Script loaded, displaying projects...');
displaySampleProjects();
