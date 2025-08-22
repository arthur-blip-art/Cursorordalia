'use client';

import { useEffect, useState } from 'react';
import { draw, Reading } from '@/lib/draw';
import { parseCurrentUrl, ParsedShareParams } from '@/lib/share';
import Link from 'next/link';

export default function ReadPage() {
  const [reading, setReading] = useState<Reading | null>(null);
  const [params, setParams] = useState<ParsedShareParams | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Parse l'URL au chargement de la page
    const urlParams = parseCurrentUrl();
    setParams(urlParams);

    if (!urlParams.valid) {
      setError(`URL invalide: ${urlParams.errors.join(', ')}`);
      setIsLoading(false);
      return;
    }

    // Rejoue le tirage avec les paramètres de l'URL
    try {
      const replayedReading = draw({
        spreadId: urlParams.spreadId,
        revProb: urlParams.revProb,
        seed: urlParams.seed,
        language: urlParams.language
      });
      
      setReading(replayedReading);
    } catch (err) {
      setError('Erreur lors du rejeu du tirage');
      console.error('Erreur de rejeu:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-cream-50 text-gray-900">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-lg text-gray-600">Chargement du tirage...</p>
          </div>
        </div>
      </main>
    );
  }

  if (error || !params?.valid) {
    return (
      <main className="min-h-screen bg-cream-50 text-gray-900">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
              <h1 className="text-2xl font-serif text-red-800 mb-4">
                Erreur de lecture
              </h1>
              <p className="text-red-600 mb-4">
                {error || 'Impossible de lire ce tirage'}
              </p>
              {params?.errors && (
                <ul className="text-sm text-red-500 text-left max-w-md mx-auto">
                  {params.errors.map((err, index) => (
                    <li key={index} className="mb-1">• {err}</li>
                  ))}
                </ul>
              )}
            </div>
            
            <Link 
              href="/"
              className="inline-block bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (!reading) {
    return (
      <main className="min-h-screen bg-cream-50 text-gray-900">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-lg text-gray-600">Aucun tirage trouvé</p>
            <Link 
              href="/"
              className="inline-block bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors mt-4"
            >
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-cream-50 text-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-8">
          <Link 
            href="/"
            className="inline-block text-blue-600 hover:text-blue-800 mb-4 transition-colors"
          >
            ← Retour à l'accueil
          </Link>
          <h1 className="text-3xl font-serif text-gray-900 mb-2">
            Tirage partagé
          </h1>
          <p className="text-gray-600">
            Ce tirage a été partagé avec vous et sera exactement rejoué
          </p>
        </header>

        {/* Résumé du tirage */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h2 className="font-medium text-blue-900 mb-2">
              Informations du tirage
            </h2>
            <div className="text-sm text-blue-800 space-y-1">
              <p>Type: {reading.spreadId === 'three' ? 'Passé - Présent - Futur' : reading.spreadId}</p>
              <p>Seed: {reading.seed}</p>
              <p>Probabilité renversement: {Math.round(reading.revProb * 100)}%</p>
              <p>Langue: {reading.language === 'fr' ? 'Français' : 'English'}</p>
            </div>
          </div>
        </div>

        {/* Cartes du tirage */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-serif text-gray-900 mb-6 text-center">
              {reading.spreadId === 'three' ? 'Passé - Présent - Futur' : 'Tirage'}
            </h2>
            
            {/* Grille des cartes */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {reading.cards.map((drawnCard, index) => (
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

            {/* Note de fiabilité */}
            <div className="text-center text-sm text-gray-600 bg-gray-50 rounded-lg p-4">
              <p>
                <strong>Fiabilité garantie :</strong> Ce tirage sera exactement rejoué 
                grâce au seed {reading.seed}. Partagez ce lien pour que d'autres puissent 
                voir le même tirage.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="max-w-2xl mx-auto mt-8 text-center">
          <Link 
            href="/"
            className="inline-block bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Faire un nouveau tirage
          </Link>
        </div>
      </div>
    </main>
  );
}
