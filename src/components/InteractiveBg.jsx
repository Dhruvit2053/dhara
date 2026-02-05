import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const InteractiveBg = () => {
    const [elements, setElements] = useState([]);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [trail, setTrail] = useState([]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
            // Add trail particle
            const id = Date.now();
            setTrail(prev => [...prev.slice(-20), { id, x: e.clientX, y: e.clientY }]);
            setTimeout(() => {
                setTrail(prev => prev.filter(p => p.id !== id));
            }, 500);
        };

        window.addEventListener('mousemove', handleMouseMove);

        // Generate initial floating elements
        const initialElements = Array.from({ length: 15 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            type: Math.random() > 0.5 ? '🎈' : '✨',
            scale: Math.random() * 0.5 + 0.5,
            duration: Math.random() * 10 + 10
        }));
        setElements(initialElements);

        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const popElement = (id) => {
        setElements(prev => prev.filter(el => el.id !== id));
    };

    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', overflow: 'hidden', zIndex: -1, pointerEvents: 'none' }}>
            {/* Trail */}
            {trail.map(p => (
                <div key={p.id} style={{
                    position: 'absolute', left: p.x, top: p.y, width: '10px', height: '10px',
                    background: 'var(--color-yellow)', borderRadius: '50%', pointerEvents: 'none',
                    transform: 'translate(-50%, -50%)', opacity: 0.8
                }} />
            ))}

            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, pointerEvents: 'auto' }}>
                <AnimatePresence>
                    {elements.map((el) => (
                        <motion.div
                            key={el.id}
                            initial={{ opacity: 0, y: 100 }}
                            animate={{
                                opacity: 0.6,
                                y: [0, -20, 0],
                                x: [0, 10, -10, 0]
                            }}
                            exit={{ scale: 2, opacity: 0 }}
                            transition={{
                                y: { repeat: Infinity, duration: el.duration, ease: "linear" },
                                x: { repeat: Infinity, duration: 5, ease: "easeInOut" }
                            }}
                            onClick={() => popElement(el.id)}
                            style={{
                                position: 'absolute',
                                top: `${el.y}%`,
                                left: `${el.x}%`,
                                fontSize: `${el.scale * 2}rem`,
                                cursor: 'pointer'
                            }}
                        >
                            {el.type}
                        </motion.div>
                    ))}
                </AnimatePresence>
                <div style={{
                    position: 'absolute', width: '200px', height: '200px', background: 'var(--color-purple)',
                    filter: 'blur(100px)', top: '-50px', left: '-50px', opacity: 0.5
                }} />
                <div style={{
                    position: 'absolute', width: '300px', height: '300px', background: 'var(--color-cyan)',
                    filter: 'blur(120px)', bottom: '-50px', right: '-50px', opacity: 0.4
                }} />
            </div>
        </div>
    );
};

export default InteractiveBg;
