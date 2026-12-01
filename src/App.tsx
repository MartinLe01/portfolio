import { MobileHeader } from './components/layout/MobileHeader/MobileHeader';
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
    <>
      <Sidebar lang={language} onClick={setLanguage} t={t} />
      <MobileHeader lang={language} onClick={setLanguage} t={t} />
    </>
  );
}

export default App;
