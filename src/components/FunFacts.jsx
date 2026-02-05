import React, { useState } from 'react';
import { motion } from 'framer-motion';

const facts = [
    "Best Senior Ever 😎",
    "Office Sunshine ☀️",
    "Legendary Mentor 🔥",
    "Always Awesome 💖",
    "Problem Solver 🧩",
    "Team Captain 🏆"
];

const FunFacts = ({ onNext }) => {
    const [fact, setFact] = useState("Click to Generate!");

    const generateFact = () => {
        const random = facts[Math.floor(Math.random() * facts.length)];
        setFact(random);
    };

    return (
        <section style={{ width: '100%', minHeight: '100vh', padding: '50px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '30px', color: 'var(--color-yellow)' }}>Fun Fact Generator 😄</h2>

            <motion.div
                key={fact}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{
                    fontSize: '2.5rem',
                    margin: '30px 0',
                    padding: '30px',
                    border: '4px dashed var(--color-pink)',
                    borderRadius: '20px',
                    color: 'var(--color-white)',
                    minWidth: '300px'
                }}
            >
                {fact}
            </motion.div>

            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={generateFact}
                style={{
                    padding: '15px 30px',
                    fontSize: '1.2rem',
                    background: 'var(--color-cyan)',
                    color: '#000',
                    marginBottom: '50px'
                }}
            >
                Generate Compliment ✨
            </motion.button>

            <motion.button
                whileHover={{ scale: 1.1 }}
                onClick={onNext}
                style={{
                    padding: '15px 40px',
                    fontSize: '1.5rem',
                    background: 'var(--color-pink)',
                    color: 'white'
                }}
            >
                Next: The Grand Finale 🎆
            </motion.button>
        </section>
    );
};

export default FunFacts;
