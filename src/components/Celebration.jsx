import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import PopupCompliments from './PopupCompliments';

const Celebration = ({ onReplay, onOpenGift }) => {
    useEffect(() => {
        // Big Confetti Blast
        const duration = 5000;
        const end = Date.now() + duration;

        const frame = () => {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#ff007f', '#00e5ff', '#ffeb3b']
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#ff007f', '#00e5ff', '#ffeb3b']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        };
        frame();
    }, []);

    return (
        <div style={{ textAlign: 'center', zIndex: 10, position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <PopupCompliments />

            <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
            >
                <h1 style={{
                    fontSize: 'clamp(3rem, 6vw, 6rem)',
                    color: 'var(--color-yellow)',
                    marginBottom: '1rem',
                    lineHeight: 1.1,
                    textShadow: '4px 4px 0 var(--color-pink)'
                }}>
                    HAPPY BIRTHDAY <br /> DHARA MA'AM! 🥳
                </h1>
            </motion.div>

            <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1 }}
                style={{ fontSize: '1.5rem', marginBottom: '3rem', maxWidth: '600px' }}
            >
                "May your life be as colorful as this website and as sweet as this cake! Keep smiling and being awesome!"
            </motion.p>

            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 4 }}
            >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
                    <button
                        onClick={onOpenGift}
                        style={{
                            padding: '20px 50px',
                            fontSize: '1.5rem',
                            background: 'var(--color-pink)',
                            color: '#fff',
                            boxShadow: 'var(--shadow-pop)',
                            fontWeight: 800,
                            animation: 'bounce 2s infinite'
                        }}
                    >
                        OPEN YOUR GIFT 🎁
                    </button>

                    <button
                        onClick={onReplay}
                        style={{
                            padding: '10px 30px',
                            fontSize: '1rem',
                            background: 'var(--color-cyan)',
                            color: '#000',
                            boxShadow: 'none',
                            fontWeight: 600
                        }}
                    >
                        Replay Game 🎮
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default Celebration;
