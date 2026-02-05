import React, { useState } from 'react';
import InteractiveBg from './components/InteractiveBg';
import WelcomeScreen from './components/WelcomeScreenV2';
import GiftSelection from './components/GiftSelection';
import GameStage from './components/GameStage';
import Celebration from './components/Celebration';
import MiniGames from './components/MiniGames';
import WishesWall from './components/WishesWall';
import FunFacts from './components/FunFacts';
import FinalScreen from './components/FinalScreen';
import ThemeSwitcher from './components/ThemeSwitcher';
import SoundPanel from './components/SoundPanel';

import MusicPlayer from './components/MusicPlayer';
import ConfettiCannon from './components/ConfettiCannon';
import FunnyTicker from './components/FunnyTicker';

function App() {
    const [step, setStep] = useState(0);
    const [theme, setTheme] = useState('default');

    // Game Stages Map
    // 0: Welcome
    // 1: Gift Selection
    // 2: Find Cake
    // 3: Blow Candles
    // 4: Cut Cake
    // 5: Celebration
    // 6: Mini Games
    // 7: Wishes Wall
    // 8: Memories
    // 9: Fun Facts
    // 10: Final Screen

    const nextStep = () => setStep((prev) => prev + 1);
    const resetGame = () => setStep(0);

    // Helper to map 10-step flow to existing component props
    const getGameStageStep = () => {
        if (step === 2) return 0; // Find
        if (step === 3) return 1; // Blow
        if (step === 4) return 2; // Cut
        return 0;
    };

    return (
        <div className={`app ${theme}`} style={{
            width: '100%',
            height: '100dvh',
            overflow: step >= 6 ? 'auto' : 'hidden',
            position: 'relative',
            display: step >= 6 ? 'block' : 'flex',
            alignItems: step >= 6 ? 'flex-start' : 'center',
            justifyContent: step >= 6 ? 'flex-start' : 'center'
        }}>
            <InteractiveBg />
            <ThemeSwitcher currentTheme={theme} setTheme={setTheme} />
            <SoundPanel />

            {/* Global Overlays (Always active or based on logic?) 
          User wanted them in "Max Masti", let's keep them for Steps 6+ or always?
          Let's keep them for the "Post-Surprise" phases (Step 6+) to avoid cluttering specific game stages.
      */}
            {step >= 6 && (
                <>
                    <MusicPlayer />
                    <ConfettiCannon />
                    <FunnyTicker />
                </>
            )}

            {step === 0 && <WelcomeScreen onStart={nextStep} />}
            {step === 1 && <GiftSelection onNext={nextStep} />}

            {(step >= 2 && step <= 4) && (
                <GameStage step={getGameStageStep()} onNext={nextStep} />
            )}

            {step === 5 && <Celebration onReplay={resetGame} onOpenGift={nextStep} />}

            {step === 6 && <MiniGames onNext={nextStep} />}
            {step === 7 && <WishesWall onNext={nextStep} />}
            {step === 8 && <FunFacts onNext={nextStep} />}
            {step === 9 && <FinalScreen onReplay={resetGame} />}
        </div>
    );
}

export default App;
