'use client';

import { useState } from 'react';
import { draw, getAvailableSpreads, Reading } from '@/lib/draw';
import { buildShareUrl } from '@/lib/share';

export default function HomePage() {
  const [currentReading, setCurrentReading] = useState<Reading | null>(null);
  const [selectedSpread, setSelectedSpread] = useState('three');
  const [revProb, setRevProb] = useState(0.25);
  const [language, setLanguage] = useState<'fr' | 'en'>('fr');
  const [isLoading, setIsLoading] = useState(false);

  const spreads = getAvailableSpreads();

  const handleDraw = async () => {
    setIsLoading(true);
    try {
      const reading = draw({
        spreadId: selectedSpread,
        revProb,
        language
      });
      setCurrentReading(reading);
    } catch (error) {
      console.error('Erreur lors du tirage:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleShare = async () => {
    if (!currentReading) return;
    
    try {
      const shareUrl = buildShareUrl(currentReading, window.location.origin);
      await navigator.clipboard.writeText(shareUrl);
      alert('Lien copié dans le presse-papiers !');
    } catch (error) {
      console.error('Erreur lors du partage:', error);
    }
  };

  const handleReplay = () => {
    if (!currentReading) return;
    
    try {
      const replayReading = draw({
        spreadId: currentReading.spreadId,
        revProb: currentReading.revProb,
        seed: currentReading.seed,
        language: currentReading.language
      });
      setCurrentReading(replayReading);
    } catch (error) {
      console.error('Erreur lors du replay:', error);
    }
  };

  return (
    <main className="min-h-screen bg-cream-50 text-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-serif text-gray-900 mb-4">
            🔮 Tarot Digital
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Une invitation à la réflexion, pas un verdict. 
            Tirage généré de manière pseudo-aléatoire fiable.
          </p>
        </header>

        {/* Contrôles de tirage */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 space-y-4">
            {/* Sélection du spread */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type de tirage
              </label>
              <select
                value={selectedSpread}
                onChange={(e) => setSelectedSpread(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {spreads.map((spread) => (
                  <option key={spread.id} value={spread.id}>
                    {spread.name} - {spread.description}
                  </option>
                ))}
              </select>
            </div>

            {/* Probabilité de renversement */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Probabilité de cartes renversées: {Math.round(revProb * 100)}%
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={revProb}
                onChange={(e) => setRevProb(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>

            {/* Langue */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Langue
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="fr"
                    checked={language === 'fr'}
                    onChange={(e) => setLanguage(e.target.value as 'fr' | 'en')}
                    className="mr-2"
                  />
                  Français
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="en"
                    checked={language === 'en'}
                    onChange={(e) => setLanguage(e.target.value as 'fr' | 'en')}
                    className="mr-2"
                  />
                  English
                </label>
              </div>
            </div>

            {/* Bouton de tirage */}
            <button
              onClick={handleDraw}
              disabled={isLoading}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Tirage en cours...' : 'Tirer les cartes'}
            </button>
          </div>
        </div>

        {/* Résultat du tirage */}
        {currentReading && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-serif text-gray-900 mb-4">
                {currentReading.spreadId === 'three' ? 'Passé - Présent - Futur' : 'Tirage'}
              </h2>
              
              {/* Cartes */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {currentReading.cards.map((drawnCard, index) => (
                  <div key={index} className="text-center">
                    <div className="bg-gray-100 rounded-lg p-4 mb-3 min-h-[200px] flex flex-col justify-center">
                      <h3 className="font-medium text-gray-900 mb-2">
                        {drawnCard.card.name_fr}
                      </h3>
                      {drawnCard.position && (
                        <p className="text-sm text-gray-600 mb-2">
                          {drawnCard.position}
                        </p>
                      )}
                      <div className={`inline-block px-2 py-1 rounded text-xs ${
                        drawnCard.orientation === 'reversed' 
                          ? 'bg-red-100 text-red-800' 
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {drawnCard.orientation === 'reversed' ? 'Renversée' : 'Droite'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Métadonnées */}
              <div className="text-sm text-gray-600 mb-6">
                <p>Seed: {currentReading.seed}</p>
                <p>Probabilité renversement: {Math.round(currentReading.revProb * 100)}%</p>
                <p>Langue: {currentReading.language === 'fr' ? 'Français' : 'English'}</p>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleShare}
                  className="flex-1 bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition-colors"
                >
                  Partager
                </button>
                <button
                  onClick={handleReplay}
                  className="flex-1 bg-purple-600 text-white py-2 px-4 rounded hover:bg-purple-700 transition-colors"
                >
                  Rejouer
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
