import React, { useState, useEffect } from 'react';
import './Card.css';
import Phrase from './phrase';
import phrases from '../Data/phrases.json';

function Card({ language }) {
	const [backgroundColor, setBackgroundColor] = useState('#ffffff');
	const [cardColor, setCardColor] = useState('#f4f4f9');
	const [currentPhrase, setCurrentPhrase] = useState(
		() => phrases[Math.floor(Math.random() * phrases.length)],
	);
	const [translated, setTranslated] = useState(null);
	const [lastLang, setLastLang] = useState('es');
	const [copied, setCopied] = useState(false);

	// Traduce la frase actual cada vez que cambian el idioma o la frase
	useEffect(() => {
		if (language === 'es') {
			setTranslated(null);
			setLastLang('es');
		} else if (language === 'en') {
			fetch(
				`https://api.mymemory.translated.net/get?q=${encodeURIComponent(
					currentPhrase.phrase,
				)}&langpair=es|en`,
			)
				.then((res) => res.json())
				.then((data) => {
					setTranslated({
						...currentPhrase,
						phrase: data.responseData.translatedText,
					});
					setLastLang('en');
				})
				.catch(() => {
					setTranslated({ ...currentPhrase, phrase: 'Translation error' });
					setLastLang('en');
				});
		}
		// eslint-disable-next-line
	}, [language, currentPhrase]);

	const changeBackgroundColor = () => {
		const accessibleColors = [
			'#FF5733',
			'#33FF57',
			'#3357FF',
			'#FFC300',
			'#DAF7A6',
		];
		const randomColor =
			accessibleColors[Math.floor(Math.random() * accessibleColors.length)];
		setBackgroundColor(randomColor);
		document.body.style.backgroundColor = randomColor;

		const cardColors = {
			'#FF5733': '#FFD1C1',
			'#33FF57': '#C1FFD1',
			'#3357FF': '#C1D1FF',
			'#FFC300': '#FFF1C1',
			'#DAF7A6': '#F1FFC1',
		};
		setCardColor(cardColors[randomColor]);

		// Cambiar frase aleatoria y traducir si es necesario
		let newPhrase;
		do {
			newPhrase = phrases[Math.floor(Math.random() * phrases.length)];
		} while (newPhrase.phrase === currentPhrase.phrase && phrases.length > 1);
		setCurrentPhrase(newPhrase);
		// La traducción se actualizará automáticamente por el useEffect
	};

	const handleCopy = () => {
		const textToCopy =
			(translated ? translated.phrase : currentPhrase.phrase) +
			(translated ? `\n- ${translated.author}` : `\n- ${currentPhrase.author}`);
		navigator.clipboard.writeText(textToCopy);
		setCopied(true);
		setTimeout(() => setCopied(false), 1200);
	};

	return (
		<div className="card" style={{ backgroundColor: cardColor }}>
			<Phrase phrase={translated ? translated : currentPhrase} />
			<button
				className="card-button"
				type="button"
				onClick={changeBackgroundColor}
			>
				Ver otra frase
			</button>
			<div className="card-icons">
				<a
					href="https://www.linkedin.com/"
					className="icon"
					title="LinkedIn"
					aria-label="LinkedIn"
					target="_blank"
					rel="noopener noreferrer"
				>
					<i className="fab fa-linkedin-in"></i>
				</a>
				<a
					href="https://www.facebook.com/"
					className="icon"
					title="Facebook"
					aria-label="Facebook"
					target="_blank"
					rel="noopener noreferrer"
				>
					<i className="fab fa-facebook-f"></i>
				</a>
				<a
					href="https://twitter.com/"
					className="icon"
					title="Twitter"
					aria-label="Twitter"
					target="_blank"
					rel="noopener noreferrer"
				>
					<i className="fab fa-twitter"></i>
				</a>
				<a
					href="https://www.instagram.com/"
					className="icon"
					title="Instagram"
					aria-label="Instagram"
					target="_blank"
					rel="noopener noreferrer"
				>
					<i className="fab fa-instagram"></i>
				</a>
				<a
					href="https://web.telegram.org/"
					className="icon"
					title="Telegram"
					aria-label="Telegram"
					target="_blank"
					rel="noopener noreferrer"
				>
					<i className="fab fa-telegram-plane"></i>
				</a>
				<a
					href="https://web.whatsapp.com/"
					className="icon"
					title="WhatsApp"
					aria-label="WhatsApp"
					target="_blank"
					rel="noopener noreferrer"
				>
					<i className="fab fa-whatsapp"></i>
				</a>
				<button
					className="icon"
					title="Copiar"
					aria-label="Copiar"
					onClick={handleCopy}
				>
					<i className="far fa-copy"></i>
					{copied ? ' Copiado!' : ''}
				</button>
			</div>
		</div>
	);
}

export default Card;
