import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import { useState } from 'react';
import myHeaderImage from '../assets/myHeaderImage.jpg';

const navigation = [
    { href: '/#jobs', label: 'Experience' },
    { href: '/#projects', label: 'Projects' },
    { href: '/#chat', label: 'Contact' },
];

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="site-header">
            <div className="header-inner">
                <a className="brand" href="/#home" onClick={() => setIsMenuOpen(false)}>
                    <img src={myHeaderImage} alt="Aadi Umrani" />
                    <span className="brand-name">Aadi Umrani</span>
                </a>
                <nav className="desktop-nav" aria-label="Main navigation">
                    {navigation.map((item) => (
                        <a className="nav-link" href={item.href} key={item.label}>{item.label}</a>
                    ))}
                </nav>
                <button
                    className="mobile-menu-button"
                    type="button"
                    aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <CloseRoundedIcon /> : <MenuRoundedIcon />}
                </button>
            </div>
            {isMenuOpen && (
                <nav className="mobile-nav" aria-label="Mobile navigation">
                    {navigation.map((item) => (
                        <a
                            className="nav-link"
                            href={item.href}
                            key={item.label}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    );
}

export default Header;
