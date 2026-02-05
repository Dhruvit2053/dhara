import React from 'react';
import { motion } from 'framer-motion';

const WelcomeScreenV2 = ({ onStart }) => {
    return (
        <div style={{ textAlign: 'center', zIndex: 10 }}>
            <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                style={{ fontSize: '5rem', marginBottom: '20px' }}
            >
                👋
            </motion.div>
            <h1 style={{ fontSize: '3rem', marginBottom: '20px', color: 'var(--color-yellow)', textShadow: '4px 4px 0 var(--color-pink)' }}>
                Ready For A Small Birthday Adventure? 🎮
            </h1>
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onStart}
                style={{
                    padding: '20px 50px',
                    fontSize: '2rem',
                    background: 'var(--color-pink)',
                    color: 'white',
                    border: '4px solid white',
                    borderRadius: '50px',
                    boxShadow: 'var(--shadow-pop)',
                    cursor: 'pointer'
                }}
            >
                START GAME 🚀
            </motion.button>
        </div>
    );
};

export default WelcomeScreenV2;
