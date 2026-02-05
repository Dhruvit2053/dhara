import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Music } from 'lucide-react';

const SoundPanel = () => {
    const [muted, setMuted] = useState(false);
    // In a real app, this would toggle Global Audio Context

    return (
        <div style={{ position: 'fixed', top: '20px', left: '20px', zIndex: 2000 }}>
            <motion.button
                whileHover={{ scale: 1.1 }}
                onClick={() => setMuted(!muted)}
                style={{
                    background: 'rgba(255,255,255,0.2)',
                    backdropFilter: 'blur(5px)',
                    border: '2px solid rgba(255,255,255,0.5)',
                    borderRadius: '50px',
                    padding: '10px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    cursor: 'pointer',
                    color: 'white'
                }}
            >
                {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>
                    {muted ? "Effects Off" : "Effects On"}
                </span>
            </motion.button>
        </div>
    );
};

export default SoundPanel;
