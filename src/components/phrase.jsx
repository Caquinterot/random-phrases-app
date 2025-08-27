import React from 'react';
import './Phrase.css';

function Phrase({ phrase }) {
	if (!phrase) return null;
	return (
		<div className="phrase">
			<p className="phrase-text">“{phrase.phrase}”</p>
			<p className="phrase-author">- {phrase.author}</p>
		</div>
	);
}

export default Phrase;
