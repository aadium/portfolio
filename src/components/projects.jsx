import { useEffect, useState, useMemo } from "react";

function ProjectCard({ project }) {
    const techStackList = useMemo(() => {
        if (Array.isArray(project.techStack)) return project.techStack;
        if (typeof project.techStack === 'string') {
            return project.techStack.split(',').map((t) => t.trim());
        }
        return [];
    }, [project.techStack]);

    return (
        <div className="group bg-white rounded-2xl flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-gray-200 overflow-hidden h-full hover:-translate-y-1">
            {/* Main Content Container */}
            <div className="p-6 flex-1 flex flex-col">

                {/* Header: Title & Category/Achievement Badges */}
                <div className="mb-3">
                    <div className="flex items-start justify-between gap-3">
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-rose-600 transition-colors duration-200 leading-snug">
                            {project.name}
                        </h3>

                        {/* Primary Category Badge */}
                        <span className="shrink-0 bg-rose-50 text-rose-600 text-xs font-semibold px-3 py-1 rounded-full border border-rose-100">
                            {project.category}
                        </span>
                    </div>

                    {/* Achievement Badge (Positioned under title for clean spacing) */}
                    {project.achievement && (
                        <div className="mt-2.5 inline-flex items-center gap-1.5 bg-amber-50 text-amber-600 border border-amber-200 text-xs font-semibold px-2.5 py-1 rounded-md">
                            <span>{project.achievement}</span>
                        </div>
                    )}
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                    {techStackList.map((tech, idx) => (
                        <span
                            key={idx}
                            className="bg-gray-100 text-gray-700 text-xs font-medium px-2.5 py-1 rounded-md"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">
                    {project.description}
                </p>

                {/* Impact Highlight Box */}
                {project.impact && (
                    <div className="mt-auto bg-slate-50 border-l-4 border-rose-500 rounded-r-lg p-3 text-xs md:text-sm text-gray-700">
                        <span className="font-semibold text-gray-900 block mb-0.5">Impact:</span>
                        <span>{project.impact}</span>
                    </div>
                )}
            </div>

            {/* Action Footer */}
            <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="block"
            >
                <div className="py-3 px-4 border-t border-rose-700/10 text-sm font-semibold text-center text-white bg-rose-600 group-hover:bg-rose-700 transition-colors duration-200 flex items-center justify-center gap-2">
                    <span>View {project.linkType || 'Project'}</span>
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </div>
            </a>
        </div>
    );
}

export default function Projects() {
    const [projects, setProjects] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await fetch('/data/projects_rows.json');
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

    // Unique Categories List
    const categories = useMemo(() => {
        const set = new Set(projects.map((p) => p.category).filter(Boolean));
        return ["All", ...Array.from(set)];
    }, [projects]);

    // Filtered Projects List
    const filteredProjects = useMemo(() => {
        if (selectedCategory === "All") return projects;
        return projects.filter((p) => p.category === selectedCategory);
    }, [projects, selectedCategory]);

    return (
        <section className="min-h-screen">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-rose-600 text-center mb-10 tracking-tight">
                    Featured Projects
                </h2>

                {/* Loading Skeleton */}
                {isLoading && (
                    <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3, 4, 5, 6].map((idx) => (
                            <div key={idx} className="bg-white rounded-2xl p-6 h-80 animate-pulse border border-gray-100 shadow-sm flex flex-col justify-between">
                                <div className="space-y-4">
                                    <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                                    <div className="h-16 bg-gray-200 rounded w-full"></div>
                                </div>
                                <div className="h-10 bg-gray-200 rounded w-full"></div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Project Grid */}
                {!isLoading && (
                    <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-stretch">
                        {filteredProjects.map((project, index) => (
                            <ProjectCard key={project.id || index} project={project} />
                        ))}
                    </div>
                )}

                {/* Empty State */}
                {!isLoading && filteredProjects.length === 0 && (
                    <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-sm">
                        <p className="text-gray-500 font-medium">No projects found for this category.</p>
                    </div>
                )}

            </div>
        </section>
    );
}