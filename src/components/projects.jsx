import { useEffect, useState, useMemo } from "react";

function getTechStack(project) {
    if (Array.isArray(project.techStack)) return project.techStack;
    if (typeof project.techStack === 'string') {
        return project.techStack.split(',').map((tech) => tech.trim());
    }
    return [];
}

function renderProjectCard(project, key) {
    return (
        <article className="project-card" key={key}>
            <div className="project-content">
                <div className="project-heading">
                    <h3>{project.name}</h3>
                    <span className="project-category">{project.category}</span>
                </div>
                {project.achievement && (
                    <span className="achievement">{project.achievement}</span>
                )}
                <div className="tech-tags">
                    {getTechStack(project).map((tech, index) => (
                        <span className="tech-tag" key={`${tech}-${index}`}>{tech}</span>
                    ))}
                </div>
                <p className="project-description">{project.description}</p>
                {project.impact && (
                    <div className="project-impact">
                        <strong>Impact:</strong>
                        <span>{project.impact}</span>
                    </div>
                )}
            </div>
            <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-action"
            >
                View {project.linkType || 'Project'}
                <svg aria-hidden="true" width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
            </a>
        </article>
    );
}

export default function Projects() {
    const [projects, setProjects] = useState([]);
    const selectedCategory = "All";
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await fetch('/data/projects_rows.json');
                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`);
                }
                const data = await response.json();
                setProjects(data);
            } catch (error) {
                console.error('Error fetching projects from JSON:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchProjects();
    }, []);

    const filteredProjects = useMemo(() => {
        if (selectedCategory === "All") return projects;
        return projects.filter((project) => project.category === selectedCategory);
    }, [projects, selectedCategory]);

    return (
        <section>
            <h2 className="section-title">Featured Projects</h2>
            {isLoading && (
                <div className="projects-grid" aria-label="Loading projects">
                    {[1, 2, 3].map((index) => (
                        <div key={index} className="loading-card" />
                    ))}
                </div>
            )}
            {!isLoading && (
                <div className="projects-grid">
                    {filteredProjects.map((project, index) => (
                        renderProjectCard(project, project.id || index)
                    ))}
                </div>
            )}
            {!isLoading && filteredProjects.length === 0 && (
                <div className="empty-state">
                    <p>No projects found for this category.</p>
                </div>
            )}
        </section>
    );
}
