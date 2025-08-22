import { draw, replayReading, Reading, SPREADS } from '../lib/draw';
import { buildShareUrl, parseShareUrl } from '../lib/share';

describe('draw function', () => {
  test('should draw cards with specified spread', () => {
    const reading = draw({
      spreadId: 'three',
      revProb: 0.25,
      seed: 12345,
      language: 'fr'
    });

    expect(reading).toBeDefined();
    expect(reading.spreadId).toBe('three');
    expect(reading.cards).toHaveLength(3);
    expect(reading.seed).toBe(12345);
    expect(reading.revProb).toBe(0.25);
    expect(reading.language).toBe('fr');
  });

  test('should generate different readings with different seeds', () => {
    const reading1 = draw({
      spreadId: 'three',
      revProb: 0.25,
      seed: 12345,
      language: 'fr'
    });

    const reading2 = draw({
      spreadId: 'three',
      revProb: 0.25,
      seed: 67890,
      language: 'fr'
    });

    // Les lectures devraient être différentes
    expect(reading1.seed).not.toBe(reading2.seed);
    
    // Au moins une carte devrait être différente
    const cards1 = reading1.cards.map(c => c.card.id);
    const cards2 = reading2.cards.map(c => c.card.id);
    expect(cards1).not.toEqual(cards2);
  });

  test('should respect revProb parameter', () => {
    const reading = draw({
      spreadId: 'three',
      revProb: 0, // 0% de cartes renversées
      seed: 12345,
      language: 'fr'
    });

    // Toutes les cartes devraient être droites
    const reversedCount = reading.cards.filter(c => c.orientation === 'reversed').length;
    expect(reversedCount).toBe(0);
  });

  test('should respect revProb parameter at 100%', () => {
    const reading = draw({
      spreadId: 'three',
      revProb: 1, // 100% de cartes renversées
      seed: 12345,
      language: 'fr'
    });

    // Toutes les cartes devraient être renversées
    const reversedCount = reading.cards.filter(c => c.orientation === 'reversed').length;
    expect(reversedCount).toBe(3);
  });

  test('should validate spreadId parameter', () => {
    expect(() => {
      draw({
        spreadId: 'invalid_spread',
        revProb: 0.25,
        language: 'fr'
      });
    }).toThrow('Spread inconnu: invalid_spread');
  });

  test('should validate revProb parameter', () => {
    expect(() => {
      draw({
        spreadId: 'three',
        revProb: 1.5, // Valeur invalide
        language: 'fr'
      });
    }).toThrow('revProb doit être entre 0 et 1');
  });

  test('should assign positions for spreads with defined positions', () => {
    const reading = draw({
      spreadId: 'three',
      revProb: 0.25,
      seed: 12345,
      language: 'fr'
    });

    expect(reading.cards[0].position).toBe('Passé');
    expect(reading.cards[1].position).toBe('Présent');
    expect(reading.cards[2].position).toBe('Futur');
  });
});

describe('replayReading function', () => {
  test('should replay reading exactly with same seed', () => {
    const originalReading = draw({
      spreadId: 'three',
      revProb: 0.25,
      seed: 12345,
      language: 'fr'
    });

    const replayedReading = replayReading(originalReading);

    // Les lectures devraient être identiques
    expect(replayedReading.seed).toBe(originalReading.seed);
    expect(replayedReading.spreadId).toBe(originalReading.spreadId);
    expect(replayedReading.revProb).toBe(originalReading.revProb);
    expect(replayedReading.language).toBe(originalReading.language);
    expect(replayedReading.cards).toHaveLength(originalReading.cards.length);

    // Vérifie que chaque carte est identique
    for (let i = 0; i < originalReading.cards.length; i++) {
      const originalCard = originalReading.cards[i];
      const replayedCard = replayedReading.cards[i];
      
      expect(replayedCard.card.id).toBe(originalCard.card.id);
      expect(replayedCard.orientation).toBe(originalCard.orientation);
      expect(replayedCard.position).toBe(originalCard.position);
    }
  });
});

describe('SPREADS configuration', () => {
  test('should have valid spread configurations', () => {
    expect(SPREADS.single).toBeDefined();
    expect(SPREADS.three).toBeDefined();
    expect(SPREADS.celtic_cross).toBeDefined();

    expect(SPREADS.single.cardCount).toBe(1);
    expect(SPREADS.three.cardCount).toBe(3);
    expect(SPREADS.celtic_cross.cardCount).toBe(10);
  });

  test('should have positions for three card spread', () => {
    expect(SPREADS.three.positions).toEqual(['Passé', 'Présent', 'Futur']);
  });

  test('should have positions for celtic cross spread', () => {
    expect(SPREADS.celtic_cross.positions).toHaveLength(10);
    expect(SPREADS.celtic_cross.positions?.[0]).toBe('Situation actuelle');
    expect(SPREADS.celtic_cross.positions?.[9]).toBe('Résultat final');
  });
});

describe('Integration with share module', () => {
  test('should build and parse share URL correctly', () => {
    const reading = draw({
      spreadId: 'three',
      revProb: 0.25,
      seed: 12345,
      language: 'fr'
    });

    const shareUrl = buildShareUrl(reading, 'https://example.com');
    const parsed = parseShareUrl(shareUrl);

    expect(parsed.valid).toBe(true);
    expect(parsed.seed).toBe(12345);
    expect(parsed.spreadId).toBe('three');
    expect(parsed.revProb).toBe(0.25);
    expect(parsed.language).toBe('fr');
  });

  test('should replay reading from share URL', () => {
    const originalReading = draw({
      spreadId: 'three',
      revProb: 0.25,
      seed: 12345,
      language: 'fr'
    });

    const shareUrl = buildShareUrl(originalReading, 'https://example.com');
    const parsed = parseShareUrl(shareUrl);

    expect(parsed.valid).toBe(true);

    const replayedReading = draw({
      spreadId: parsed.spreadId,
      revProb: parsed.revProb,
      seed: parsed.seed,
      language: parsed.language
    });

    // Les lectures devraient être identiques
    expect(replayedReading.seed).toBe(originalReading.seed);
    expect(replayedReading.cards).toHaveLength(originalReading.cards.length);

    // Vérifie que chaque carte est identique
    for (let i = 0; i < originalReading.cards.length; i++) {
      const originalCard = originalReading.cards[i];
      const replayedCard = replayedReading.cards[i];
      
      expect(replayedCard.card.id).toBe(originalCard.card.id);
      expect(replayedCard.orientation).toBe(originalCard.orientation);
    }
  });
});
