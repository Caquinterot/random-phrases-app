import './App.css';
import Card from './components/card';
import React, { useState } from 'react';
import LanguageSwitcher from './components/LanguageSwitcher';

function App() {
	const [language, setLanguage] = useState('es');

	return (
		<div className="app-container">
			<LanguageSwitcher language={language} onChange={setLanguage} />
			<Card language={language} />
		</div>
	);
}

export default App;
