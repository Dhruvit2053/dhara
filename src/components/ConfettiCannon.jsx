import React from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { PartyPopper } from 'lucide-react';

const ConfettiCannon = () => {
    const blastConfetti = () => {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });

        // Play sound placeholder
        // const audio = new Audio('/pop.mp3'); audio.play();
    };

    return (
        <motion.button
            whileHover={{ scale: 1.2, rotate: 15 }}
            whileTap={{ scale: 0.8, rotate: -15 }}
            onClick={blastConfetti}
            style={{
                position: 'fixed',
                bottom: '80px', // Above ticker
                right: '20px',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: 'var(--color-pink)',
                border: '4px solid var(--color-white)',
                boxShadow: 'var(--shadow-pop)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 1000
            }}
        >
            <PartyPopper size={30} color="#fff" />
        </motion.button>
    );
};

export default ConfettiCannon;
