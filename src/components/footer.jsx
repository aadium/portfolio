import CallIcon from '@mui/icons-material/CallRounded';
import EmailIcon from '@mui/icons-material/EmailRounded';
import FacebookIcon from '@mui/icons-material/Facebook';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import XIcon from '@mui/icons-material/X';

const links = [
    { label: 'Email', icon: EmailIcon, url: 'mailto:aadi.fall22@gmail.com' },
    { label: 'Call', icon: CallIcon, url: 'tel:+1-437-665-1790' },
    { label: 'GitHub', icon: GitHubIcon, url: 'https://github.com/aadium' },
    { label: 'LinkedIn', icon: LinkedInIcon, url: 'https://www.linkedin.com/in/aadi-umrani/' },
    { label: 'Instagram', icon: InstagramIcon, url: 'https://www.instagram.com/aadixum/' },
    { label: 'Facebook', icon: FacebookIcon, url: 'https://www.facebook.com/aadxxum.2004/' },
    { label: 'X', icon: XIcon, url: 'https://twitter.com/um_aadi' },
];

function Footer() {
    return (
        <footer className="site-footer">
            <nav className="footer-inner" aria-label="Contact and social links">
                {links.map(({ label, icon: Icon, url }) => (
                    <a
                        key={label}
                        className="footer-icon"
                        href={url}
                        aria-label={label}
                        target={url.startsWith('http') ? '_blank' : undefined}
                        rel={url.startsWith('http') ? 'noreferrer' : undefined}
                    >
                        <Icon fontSize="small" />
                    </a>
                ))}
            </nav>
        </footer>
    );
}

export default Footer;
