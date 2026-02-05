import React, { useState } from 'react';
import { motion } from 'framer-motion';
import RiggedQuiz from './RiggedQuiz';

const MiniGames = ({ onNext }) => {
    return (
        <section style={{ width: '100%', minHeight: '100vh', padding: '50px 20px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '30px', color: 'var(--color-cyan)' }}>Mini Games Zone 🕹️</h2>
            <div style={{ width: '100%', maxWidth: '800px', marginBottom: '40px' }}>
                <RiggedQuiz />
            </div>

            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <div style={{ padding: '40px', background: 'rgba(255,255,255,0.1)', borderRadius: '20px' }}>
                    <h3>Balloon Pop 🎈</h3>
                    <p>Coming Soon!</p>
                </div>
            </div>

            <motion.button
                whileHover={{ scale: 1.1 }}
                onClick={onNext}
                style={{
                    marginTop: '50px',
                    padding: '15px 40px',
                    fontSize: '1.5rem',
                    background: 'var(--color-green)',
                    color: 'white'
                }}
            >
                Next: Make a Wish ➡
            </motion.button>
        </section>
    );
};

export default MiniGames;
