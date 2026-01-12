const projects = [
    {
        title: "Netflix Clone",
        description: "A full-stack Netflix replica using React and Spring Boot.",
        link: "https://github.com/yourusername/netflix-clone"
    },
    {
        title: "Portfolio Website",
        description: "A lightweight, containerized personal portfolio.",
        link: "#"
    }
];

const container = document.getElementById('project-container');

projects.forEach(project => {
    const card = `
        <div class="project-card">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <a href="${project.link}" target="_blank">Source Code →</a>
        </div>
    `;
    container.innerHTML += card;
});