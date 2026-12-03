import { MobileHeader } from './components/layout/MobileHeader/MobileHeader';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { type Language } from './types';
import './App.css';
import { Sidebar } from './components/layout/Sidebar/Sidebar';
import { useState } from 'react';
import { en } from './i18n/en';
import { cs } from './i18n/cs';

function App() {
  const [language, setLanguage] = useState<Language>('en');

  const t = language === 'en' ? en : cs;

  return (
    <div className="flex flex-col md:flex-row">
      <Sidebar lang={language} onClick={setLanguage} t={t} />
      <MobileHeader lang={language} onClick={setLanguage} t={t} />

      <main className="flex-1">
        <HeroSection t={t} />
        <AboutSection t={t} />
      </main>
    </div>
  );
}

export default App;
