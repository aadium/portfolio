import { useEffect, useState } from "react";

function Jobs() {
    const [jobs, setJobs] = useState([]);
    const [selectedJobId, setSelectedJobId] = useState(null);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await fetch('/data/jobs_rows.json');
                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`);
                }
                const data = await response.json();
                setJobs(data);
                if (data.length > 0) {
                    setSelectedJobId(data[0].id);
                }
            } catch (error) {
                console.error('Error fetching jobs from JSON:', error);
            }
        };
        fetchJobs();
    }, []);

    const selectedJob = jobs.find((job) => job.id === selectedJobId);

    return (
        <section className="panel jobs-panel">
            <h2 className="section-title">My Work Experiences</h2>
            <div className="job-tabs" role="tablist" aria-label="Work experience">
                {jobs.map((job) => (
                    <button
                        key={job.id}
                        type="button"
                        role="tab"
                        aria-selected={job.id === selectedJobId}
                        onClick={() => setSelectedJobId(job.id)}
                        className={`job-tab${job.id === selectedJobId ? ' active' : ''}`}
                    >
                        {job.company}
                    </button>
                ))}
            </div>
            {selectedJob && (
                <article className="job-detail" role="tabpanel">
                    <div className="job-heading">
                        <h3>{selectedJob.title}</h3>
                        <span className="job-date">
                            {formatJobDate(selectedJob.startDate, selectedJob.endDate)}
                        </span>
                    </div>
                    <a
                        className="company-link"
                        href={selectedJob.jobWebsite}
                        target="_blank"
                        rel="noreferrer"
                    >
                        {selectedJob.company}
                    </a>
                    <ul className="job-bullets">
                        {selectedJob.bulletPoints.map((point, index) => (
                            <li key={index}>{point}</li>
                        ))}
                    </ul>
                    <div className="job-skills">
                        {Array.isArray(selectedJob.skills) ? selectedJob.skills.join(', ') : selectedJob.skills}
                    </div>
                </article>
            )}
        </section>
    );
}

function formatJobDate(startDate, endDate) {
    const options = { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' };
    const start = new Date(startDate).toLocaleDateString('en-US', options);
    const end = new Date(endDate).toLocaleDateString('en-US', options);
    return `${start} - ${end}`;
}

export default Jobs;
