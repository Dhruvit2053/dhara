import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cake, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';

const GameStage = ({ step, onNext }) => {
    const [cutProgress, setCutProgress] = useState(0);
    const [candlesBlown, setCandlesBlown] = useState(0);

    const handleCakeClick = () => {
        if (step === 0) {
            // Find the cake -> Go to candles
            confetti({
                particleCount: 30,
                spread: 50,
                origin: { y: 0.6 },
                colors: ['#ffeb3b']
            });
            onNext(); // This advances to 0.5 (handled by parent stepping 0 -> 1 -> 2...) 
            // Wait, parent logic increments by 1. Need to handle intermediate state locally or change parent.
            // Let's assume parent steps are 0 (Find), 1 (Blow), 2 (Cut).
        }
    };

    // We need to sync with App.jsx which likely treats step as integer. 
    // Let's assume for this specific component:
    // Prop step 0: Find
    // Prop step 1: Blow Candles (New)
    // Prop step 2: Cut (Old step 1) 
    // We will need to update App.jsx logic to accommodate this extra step.

    const handleBlowCandle = (index) => {
        if (step === 1) {
            setCandlesBlown(prev => {
                const newCount = prev + 1;
                if (newCount >= 3) {
                    setTimeout(onNext, 500); // All blown -> Go to Cut
                }
                return newCount;
            });
        }
    };

    const handleCut = (e) => {
        if (step === 2 && cutProgress < 100) {
            setCutProgress(prev => prev + 25);
            if (cutProgress + 25 >= 100) {
                onNext();
            }
        }
    };

    return (
        <div className={step === 2 ? 'cursor-knife' : ''} style={{ textAlign: 'center', zIndex: 10 }}>
            <motion.h2
                key={step}
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--color-yellow)' }}
            >
                {step === 0 && "Find the Cake to Start! 🎂"}
                {step === 1 && "Make a Wish & Blow the Candles! 🕯️"}
                {step === 2 && "Cut the Cake! 🔪"}
            </motion.h2>

            <motion.div
                animate={step === 0 ? { rotate: [0, -5, 5, 0], scale: [1, 1.05, 1] } : {}}
                transition={{ repeat: Infinity, duration: 2 }}
                onClick={step === 0 ? handleCakeClick : (step === 2 ? handleCut : undefined)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                style={{
                    display: 'inline-block',
                    cursor: step === 2 ? 'none' : 'pointer',
                    position: 'relative',
                    padding: '20px'
                }}
            >
                {/* The Cake Graphic */}
                <div style={{ position: 'relative' }}>
                    <Cake size={150} color={step === 2 && cutProgress > 50 ? "var(--color-pink)" : "var(--color-white)"} fill="var(--color-pink)" />

                    {/* Candles for Step 1 */}
                    {step === 1 && (
                        <div style={{ position: 'absolute', top: '-20px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '15px' }}>
                            {[0, 1, 2].map(i => (
                                <motion.div
                                    key={i}
                                    initial={{ scale: 0 }}
                                    animate={{ scale: candlesBlown > i ? 0 : 1 }}
                                    onClick={(e) => { e.stopPropagation(); handleBlowCandle(i); }}
                                    style={{ cursor: 'pointer', padding: '10px' }} // Added padding for touch target
                                >
                                    <Flame size={40} color="#ff9800" fill="#ffeb3b" className="animate-pop" />
                                </motion.div>
                            ))}
                        </div>
                    )}

                    {/* Cut line visual */}
                    {step === 2 && (
                        <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${cutProgress}%` }}
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: '50%',
                                width: '4px',
                                background: 'var(--color-white)',
                                transform: 'translateX(-50%)',
                                boxShadow: '0 0 10px var(--color-cyan)'
                            }}
                        />
                    )}
                </div>
            </motion.div>

            {step === 0 && <p style={{ marginTop: '1rem', fontSize: '1.2rem', opacity: 0.8 }}>(Hint: It's wobbly!)</p>}
            {step === 1 && <p style={{ marginTop: '1rem', fontSize: '1.2rem', opacity: 0.8 }}>Click the flames to blow them out!</p>}
            {step === 2 && <p style={{ marginTop: '1rem', fontSize: '1.2rem', opacity: 0.8 }}>Tap tap tap to slice!</p>}
        </div>
    );
};

export default GameStage;
