import React from 'react';
import { motion } from 'framer-motion';

const FunnyTicker = () => {
    return (
        <div style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '40px',
            background: 'var(--color-yellow)',
            color: 'var(--color-dark)',
            display: 'flex',
            alignItems: 'center',
            overflow: 'hidden',
            zIndex: 999,
            borderTop: '4px solid var(--color-dark)'
        }}>
            <motion.div
                animate={{ x: ['100%', '-100%'] }}
                transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
                style={{
                    whiteSpace: 'nowrap',
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                    fontFamily: 'var(--font-heading)'
                }}
            >
                🚨 BREAKING NEWS: DHARA MA'AM TURNS ANOTHER YEAR YOUNGER TODAY! SCIENTISTS BAFFLED! 🤯 NATIONAL HOLIDAY DECLARED! 🎂 CAKE PRICES SKYROCKET! 📈 SOURCES SAY SHE IS "TOO COOL FOR SCHOOL"! 😎 HAPPY BIRTHDAY!! 🥳
            </motion.div>
        </div>
    );
};

export default FunnyTicker;
