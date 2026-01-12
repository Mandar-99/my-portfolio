const projects = [
    {
        title: "Netflix Clone",
        description: "A full-stack Netflix replica using React and Spring Boot. Implemented CI/CD using GitHub Actions.",
        link: "https://github.com/yourusername/netflix-clone",
        tags: ["React", "Spring Boot", "Docker"]
    },
    {
        title: "Portfolio Website",
        description: "A lightweight, containerized personal portfolio deployed on AWS using S3 and CloudFront.",
        link: "#",
        tags: ["HTML/CSS", "AWS", "Nginx"]
    }
];

const renderProjects = () => {
    const container = document.getElementById('project-container');
    
    // Efficient rendering using map and join
    container.innerHTML = projects.map(project => `
        <article class="project-card">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="tags" style="margin-bottom: 15px;">
                ${project.tags.map(tag => `<small style="background:#e0e7ff; color:#2563eb; padding:2px 8px; border-radius:4px; margin-right:5px; font-weight:bold;">${tag}</small>`).join('')}
            </div>
            <a href="${project.link}" target="_blank" rel="noopener noreferrer">Source Code <i class="fas fa-arrow-right"></i></a>
        </article>
    `).join('');
};

// Initialize projects on load
document.addEventListener('DOMContentLoaded', renderProjects);