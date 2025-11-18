import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Dock from './Dock';
import { VscHome, VscArchive, VscAccount, VscSettingsGear } from 'react-icons/vsc';
import './main.css';
import CircularGallery from './CircularGallery';
import LiquidEther from './LiquidEther';
import ScrollReveal from './ScrollReveal';
import Stepper, { Step } from './Stepper';
import './Stepper.css';



function HomePage() {
  return (
    <div style={{ 
      width: '100vw',
      height: '100vh',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <h1 style={{ 
        position: 'absolute', 
        top: 20, 
        left: '50%', 
        transform: 'translateX(-50%)',
        zIndex: 10,
        margin: 0,
      }}>
        Home Page
      </h1>
      <LiquidEther
        colors={['#FFAAFF', '#CCAAFF', '#FFCCFF']}
        mouseForce={20}
        cursorSize={50}
        isViscous={true}
        viscous={10}
        dt={0.010}
        iterationsViscous={32}
        iterationsPoisson={32}
        resolution={0.5}
        isBounce={false}
        autoDemo={true}
        autoSpeed={0.2}
        autoIntensity={0.2}
        takeoverDuration={0.25}
        autoResumeDelay={3000}
        autoRampDuration={0.6}
      />
    </div>
  );
}

function ItemsPage() {
  return (
    <div style={{ height: '100vh', width: '100vw', position: 'relative', paddingBottom: '800px'}}>
      <h1 style={{ position: 'absolute', top: 20, left: 20, zIndex: 10 }}>Items Page</h1>
      <CircularGallery bend={3} textColor="#ffffff" borderRadius={0.05} scrollEase={0.02} gap={660}/>
    </div>
  );
}

function StoryPage() {
  return (
    <div style={{ minHeight: '200vh', backgroundColor: '#1a1a2e' }}>
      <h1 style={{ padding: '2rem', fontSize: '2rem', fontWeight: 'bold', color: 'white' }}>
        Story Page
      </h1>
      
      {/* Spacer to push content down */}
      <div style={{ height: '70vh' }}></div>
      
      <div style={{ 
        maxWidth: '1100px', 
        margin: '0 auto', 
        padding: '0 2rem'
      }}>
        <ScrollReveal
          baseOpacity={0}
          enableBlur={true}
          baseRotation={5}
          blurStrength={12}
          textClassName="story-text"
          wordAnimationEnd="center center">
          Dit is een tester tekst om te zien hoe het effect werkt. 
          Normaal gezien moet de tekst mooi unblurren nadat er naar beneden wordt gescrolled.
          De tekst moet lang genoeg zijn om het effect daadwerkelijk waar te kunnen nemen.
          Dit zijn filler zinnen.
          Ik eet graag appels om woensdagavonden.
          Heb je de hond al uitgelaten.
          Het wiskunde examen verliep niet goed.
        </ScrollReveal>
      </div>
      
      {/* Extra space below for scrolling */}
      <div style={{ height: '100vh' }}></div>
    </div>
  );
}

function SettingsPage() {
  const [name, setName] = useState('');
  
  return (
    <div style={{ 
      minHeight: '100vh',
      backgroundColor: '#1a1a2e',
      paddingTop: '2rem',
      paddingBottom: '150px',
    }}>
      <h1 style={{ 
        fontSize: '2rem', 
        fontWeight: 'bold', 
        color: 'white',
        marginBottom: '2rem',
        textAlign: 'center'
      }}>
        Settings Page
      </h1>
      
      <div style={{ width: '100%', maxWidth: '900px', margin: '0 auto', padding: '0 2rem' }}>
        <Stepper
          initialStep={1}
          onStepChange={(step) => {
            console.log(step);
          }}
          onFinalStepCompleted={() => console.log("All steps completed!")}
          backButtonText="Previous"
          nextButtonText="Next"
          stepCircleContainerClassName="custom-stepper-width"
        >
          <Step>
            <h2 style={{ color: 'white' }}>Welcome to the React Bits stepper!</h2>
            <p style={{ color: '#a3a3a3' }}>Check out the next step!</p>
          </Step>
          <Step>
            <h2 style={{ color: 'white' }}>Step 2</h2>
            <img 
              style={{ 
                height: '100px', 
                width: '100%', 
                objectFit: 'cover', 
                objectPosition: 'center -70px', 
                borderRadius: '15px', 
                marginTop: '1em' 
              }} 
              src="https://www.purrfectcatgifts.co.uk/cdn/shop/collections/Funny_Cat_Cards_640x640.png?v=1663150894" 
              alt="Cat"
            />
            <p style={{ color: '#a3a3a3' }}>Custom step content!</p>
          </Step>
          <Step>
            <h2 style={{ color: 'white' }}>How about an input?</h2>
            <input 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="Your name?"
              style={{
                width: '100%',
                padding: '0.5rem',
                marginTop: '1rem',
                borderRadius: '0.5rem',
                border: '1px solid #52525b',
                backgroundColor: '#222',
                color: 'white'
              }}
            />
          </Step>
          <Step>
            <h2 style={{ color: 'white' }}>Final Step</h2>
            <p style={{ color: '#a3a3a3' }}>You made it!</p>
          </Step>
        </Stepper>
      </div>
    </div>
  );
}

function App() {
  const navigate = useNavigate();
  const items = [
    { icon: <VscHome size={18} />, label: 'Home', onClick: () => navigate('/') },
    { icon: <VscArchive size={18} />, label: 'Items', onClick: () => navigate('/items') },
    { icon: <VscAccount size={18} />, label: 'Story', onClick: () => navigate('/story') },
    { icon: <VscSettingsGear size={18} />, label: 'Settings', onClick: () => navigate('/settings') },
  ];

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/items" element={<ItemsPage />} />
        <Route path="/story" element={<StoryPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
      
      <Dock 
        items={items}
        panelHeight={68}
        baseItemSize={50}
        magnification={70}
      />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);