import React from 'react';
import { motion } from 'framer-motion';
import { Gift } from 'lucide-react';

const GiftSelection = ({ onNext }) => {
    const handleGiftClick = (msg) => {
        alert(msg); // Replace with nice modal later
        setTimeout(onNext, 1000);
    };

    return (
        <div style={{ textAlign: 'center', zIndex: 10 }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '40px', color: 'white' }}>Choose a Gift! 🎁</h2>
            <div style={{ display: 'flex', gap: '30px', justifyContent: 'center' }}>
                <motion.div whileHover={{ scale: 1.2 }} onClick={() => handleGiftClick("Here is some virtual Chocolate! 🍫")}>
                    <Gift size={80} color="var(--color-pink)" />
                    <p>Left Box</p>
                </motion.div>
                <motion.div whileHover={{ scale: 1.2 }} onClick={() => handleGiftClick("Sending a BIG Layout Hug! 🤗")}>
                    <Gift size={80} color="var(--color-yellow)" />
                    <p>Middle Box</p>
                </motion.div>
                <motion.div whileHover={{ scale: 1.2 }} onClick={() => handleGiftClick("Unlimited Smiles for you! 😄")}>
                    <Gift size={80} color="var(--color-cyan)" />
                    <p>Right Box</p>
                </motion.div>
            </div>
        </div>
    );
};

export default GiftSelection;
