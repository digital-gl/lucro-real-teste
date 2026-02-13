import React from 'react';
import { Menu, Moon, Sun, Bell, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import '@/styles/topbar.css';

const Topbar = ({ toggleSidebar }) => {
    const { theme, setTheme } = useTheme();

    const handleThemeChange = () => {
        // Cycle through themes: blue-dark -> blue-light -> pink-dark -> pink-light
        if (theme === 'blue-dark') setTheme('blue-light');
        else if (theme === 'blue-light') setTheme('pink-dark');
        else if (theme === 'pink-dark') setTheme('pink-light');
        else setTheme('blue-dark');
    };

    const getThemeLabel = () => {
        switch (theme) {
            case 'blue-dark': return 'Blue Dark';
            case 'blue-light': return 'Blue Light';
            case 'pink-dark': return 'Pink Dark';
            case 'pink-light': return 'Pink Light';
            default: return 'Theme';
        }
    };

    return (
        <header className="topbar">
            <button className="menu-btn" onClick={toggleSidebar}>
                <Menu size={24} />
            </button>

            <div className="topbar-right">
                <button className="theme-toggle" onClick={handleThemeChange}>
                    {theme.includes('light') ? <Sun size={20} /> : <Moon size={20} />}
                    <span className="theme-label">{getThemeLabel()}</span>
                </button>

                <button className="icon-btn">
                    <Bell size={20} />
                    <span className="notification-badge"></span>
                </button>

                <div className="user-profile">
                    <div className="avatar">
                        <User size={20} />
                    </div>
                    <span className="user-name">Usuário</span>
                </div>
            </div>
        </header>
    );
};

export default Topbar;
