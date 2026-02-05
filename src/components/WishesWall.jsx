import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const WishesWall = ({ onNext }) => {
    const [wishes, setWishes] = useState([]);
    const [input, setInput] = useState('');

    useEffect(() => {
        const stored = localStorage.getItem('bday_wishes');
        if (stored) setWishes(JSON.parse(stored));
    }, []);

    const addWish = () => {
        if (!input.trim()) return;
        const newWishes = [...wishes, input];
        setWishes(newWishes);
        localStorage.setItem('bday_wishes', JSON.stringify(newWishes));
        setInput('');
    };

    return (
        <section style={{ width: '100%', minHeight: '100vh', padding: '50px 20px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '30px', color: 'var(--color-pink)' }}>Wishes Wall 💬</h2>

            <div style={{ marginBottom: '30px' }}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type a wish..."
                    style={{ padding: '15px', borderRadius: '10px', border: 'none', width: '300px', marginRight: '10px' }}
                />
                <button onClick={addWish} style={{ padding: '15px 30px', background: 'var(--color-blue)', color: 'white' }}>Post</button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
                {wishes.map((w, i) => (
                    <motion.div
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        style={{
                            background: 'white',
                            color: 'black',
                            padding: '20px',
                            borderRadius: '10px',
                            boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
                            maxWidth: '200px'
                        }}
                    >
                        {w}
                    </motion.div>
                ))}
            </div>

            <motion.button
                whileHover={{ scale: 1.1 }}
                onClick={onNext}
                style={{
                    marginTop: '50px',
                    padding: '15px 40px',
                    fontSize: '1.5rem',
                    background: 'var(--color-purple)',
                    color: 'white'
                }}
            >
                Next: Fun Facts 🧠
            </motion.button>
        </section>
    );
};

export default WishesWall;
