import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

const FinalScreen = ({ onReplay }) => {
    useEffect(() => {
        const duration = 5000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#ff0000', '#00ff00', '#0000ff']
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#ff0000', '#00ff00', '#0000ff']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }, []);

    return (
        <section style={{ width: '100%', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
            <motion.h1
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                style={{ fontSize: '4rem', color: 'var(--color-yellow)', marginBottom: '20px', textShadow: '0 0 20px var(--color-pink)' }}
            >
                Thank You For Playing! 💐
            </motion.h1>

            <p style={{ fontSize: '1.5rem', maxWidth: '600px', marginBottom: '40px', color: 'var(--color-white)' }}>
                You Make Our Workplace Brighter Every Single Day.
            </p>

            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onReplay}
                style={{
                    padding: '20px 60px',
                    fontSize: '1.5rem',
                    background: 'var(--color-green)',
                    color: 'white',
                    borderRadius: '50px',
                    boxShadow: '0 0 20px var(--color-green)'
                }}
            >
                Replay Experience 🔄
            </motion.button>
        </section>
    );
};

export default FinalScreen;
