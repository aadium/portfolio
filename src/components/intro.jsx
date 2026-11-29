import FacebookIcon from '@mui/icons-material/Facebook';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import XIcon from '@mui/icons-material/X';
import myImage from '../assets/myImage.jpg';

const socialLinks = [
    { label: 'GitHub', icon: GitHubIcon, url: 'https://github.com/aadium' },
    { label: 'LinkedIn', icon: LinkedInIcon, url: 'https://www.linkedin.com/in/aadi-umrani/' },
    { label: 'Instagram', icon: InstagramIcon, url: 'https://www.instagram.com/aadixum/' },
    { label: 'Facebook', icon: FacebookIcon, url: 'https://www.facebook.com/aadxxum.2004/' },
    { label: 'X', icon: XIcon, url: 'https://twitter.com/um_aadi' },
];

function Introduction() {
    return (
        <div className="panel intro-card">
            <aside className="intro-sidebar">
                <img className="intro-photo" src={myImage} alt="Aadi Umrani" />
                <div className="social-links" aria-label="Social profiles">
                    {socialLinks.map(({ label, icon: Icon, url }) => (
                        <button
                            className="social-button"
                            type="button"
                            aria-label={label}
                            key={label}
                            onClick={() => window.open(url, '_blank', 'noopener,noreferrer')}
                        >
                            <Icon fontSize="small" />
                        </button>
                    ))}
                </div>
            </aside>
            <div className="intro-copy">
                <div>
                    <h1>Hi, I am Aadi Umrani</h1>
                    <p className="intro-subtitle">
                        I am a 4<sup>th</sup> year Biomedical Engineering student at the University of Waterloo
                    </p>
                    <div className="intro-paragraphs">
                        <p>
                            I have a strong interest in medical device design, clinical engineering, and human-centered technology. My work blends engineering, biology, and software, whether I&apos;m building assistive devices, designing embedded systems, or developing full-stack applications.
                        </p>
                        <p>
                            I enjoy solving real-world problems through a mix of hardware prototyping, signal processing, and software development. I&apos;ve built tools ranging from EMG-controlled rehabilitation devices to AI-powered web applications, and I&apos;m always exploring new technologies to expand my capabilities.
                        </p>
                        <p>
                            Beyond engineering, I value clear communication, teamwork, and user-focused design. I&apos;m eager to contribute to innovative projects in biomedical engineering, robotics, or full-stack development, and to continue learning through hands-on, impactful work.
                        </p>
                    </div>
                </div>
                <div className="intro-actions">
                    <a className="classic-button" href="/#chat">Hire Me</a>
                    <a className="classic-button" href="/#about">Explore this site</a>
                </div>
            </div>
        </div>
    );
}

export default Introduction;
