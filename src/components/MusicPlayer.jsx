import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Music, Volume2, VolumeX } from 'lucide-react';

const MusicPlayer = () => {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <motion.div
            initial={{ x: -100 }}
            animate={{ x: 0 }}
            style={{
                position: 'fixed',
                bottom: '80px',
                left: '20px',
                background: 'rgba(0,0,0,0.8)',
                padding: '10px 20px',
                borderRadius: '30px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                border: '2px solid var(--color-cyan)',
                zIndex: 1000
            }}
        >
            <div style={{ position: 'relative' }}>
                <motion.div
                    animate={isPlaying ? { rotate: 360 } : {}}
                    transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
                >
                    <Music size={20} color="var(--color-cyan)" />
                </motion.div>
            </div>

            <div style={{ color: '#fff', fontSize: '0.8rem', marginRight: '10px' }}>
                <div style={{ fontWeight: 'bold' }}>Birthday Beats 🎵</div>
                <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>Now Playing...</div>
            </div>

            <button
                onClick={() => setIsPlaying(!isPlaying)}
                style={{ background: 'none', padding: 0, minWidth: 'auto' }}
            >
                {isPlaying ? <Volume2 size={24} color="#fff" /> : <VolumeX size={24} color="#fff" />}
            </button>
        </motion.div>
    );
};

export default MusicPlayer;
