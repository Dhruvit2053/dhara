import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

const RiggedQuiz = () => {
    const [answered, setAnswered] = useState(false);

    const handleAnswer = () => {
        setAnswered(true);
        confetti({
            particleCount: 50,
            spread: 60,
            colors: ['#00e5ff']
        });
    };

    return (
        <section id="quiz" style={{ padding: '0 20px', marginTop: '50px', textAlign: 'center' }}>
            <motion.div
                initial={{ scale: 0.9 }}
                whileInView={{ scale: 1 }}
                style={{
                    background: 'var(--color-white)',
                    padding: '30px',
                    borderRadius: '20px',
                    maxWidth: '600px',
                    margin: '0 auto',
                    border: '4px solid var(--color-purple)',
                    boxShadow: 'var(--shadow-pop)',
                    color: 'var(--color-dark)'
                }}
            >
                <div style={{ marginBottom: '20px' }}>
                    <Trophy size={50} color="var(--color-yellow)" fill="var(--color-yellow)" />
                </div>

                {!answered ? (
                    <>
                        <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Who is the COOLEST Senior? 😎</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {['Dhara Ma\'am', 'Dhara Ma\'am', 'Dhara Ma\'am'].map((opt, i) => (
                                <motion.button
                                    key={i}
                                    whileHover={{ scale: 1.05, backgroundColor: 'var(--color-cyan)' }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleAnswer}
                                    style={{
                                        padding: '15px',
                                        fontSize: '1.2rem',
                                        background: 'var(--color-blue)',
                                        color: '#fff',
                                        borderRadius: '10px',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontWeight: 'bold'
                                    }}
                                >
                                    {opt}
                                </motion.button>
                            ))}
                        </div>
                    </>
                ) : (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="animate-pop"
                    >
                        <h2 style={{ fontSize: '2.5rem', color: 'var(--color-green)' }}>CORRECT! ✅</h2>
                        <p style={{ fontSize: '1.2rem' }}>Obviously! There is no other answer! 😉</p>
                    </motion.div>
                )}
            </motion.div>
        </section>
    );
};

export default RiggedQuiz;
