import React from 'react';
import './LanguageSwitcher.css';

function LanguageSwitcher({ language, onChange }) {
	const isSpanish = language === 'es';
	return (
		<div className="lang-switcher">
			<button
				className={`lang-btn active ${isSpanish ? 'to-es' : 'to-en'}`}
				onClick={() => onChange(isSpanish ? 'en' : 'es')}
				aria-label={isSpanish ? 'Switch to English' : 'Cambiar a Español'}
			>
				{isSpanish ? (
					<>
						<span className="flag es" />
						<span className="lang-label">ES</span>
					</>
				) : (
					<>
						<span className="flag uk" />
						<span className="lang-label">EN</span>
					</>
				)}
			</button>
		</div>
	);
}

export default LanguageSwitcher;
