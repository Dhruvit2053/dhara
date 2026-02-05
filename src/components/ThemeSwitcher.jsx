import React from 'react';
import { motion } from 'framer-motion';
import { Palette } from 'lucide-react';

const themes = [
    { id: 'default', name: '🎈', color: '#1a1a2e' },
    { id: 'theme-night', name: '🌙', color: '#000' },
    { id: 'theme-rainbow', name: '🌈', color: 'purple' },
    { id: 'theme-pink', name: '💖', color: '#fce4ec' },
];

const ThemeSwitcher = ({ currentTheme, setTheme }) => {
    const [isOpen, setIsOpen] = React.useState(false);

    const changeTheme = (themeClass) => {
        document.body.className = themeClass === 'default' ? '' : themeClass;
        setTheme(themeClass);
        setIsOpen(false);
    };

    return (
        <div style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 2000 }}>
            <motion.button
                whileHover={{ scale: 1.1 }}
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    background: 'rgba(255,255,255,0.2)',
                    backdropFilter: 'blur(5px)',
                    border: '2px solid rgba(255,255,255,0.5)',
                    borderRadius: '50%',
                    width: '50px',
                    height: '50px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                }}
            >
                <Palette color="white" />
            </motion.button>

            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                        position: 'absolute',
                        top: '60px',
                        right: 0,
                        background: 'rgba(0,0,0,0.8)',
                        borderRadius: '15px',
                        padding: '10px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px'
                    }}
                >
                    {themes.map(t => (
                        <button
                            key={t.id}
                            onClick={() => changeTheme(t.id)}
                            style={{
                                background: 'transparent',
                                border: 'none',
                                fontSize: '2rem',
                                cursor: 'pointer',
                                opacity: currentTheme === t.id ? 1 : 0.5
                            }}
                            title={t.id}
                        >
                            {t.name}
                        </button>
                    ))}
                </motion.div>
            )}
        </div>
    );
};

export default ThemeSwitcher;
