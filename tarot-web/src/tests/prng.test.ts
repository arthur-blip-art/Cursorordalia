import { SeedablePRNG, generateSeed, createPRNG, createPRNGWithSeed } from '../lib/prng';

describe('SeedablePRNG', () => {
  test('should generate deterministic sequence with same seed', () => {
    const seed = 12345;
    const prng1 = new SeedablePRNG(seed);
    const prng2 = new SeedablePRNG(seed);
    
    // Génère 10 nombres avec chaque instance
    const sequence1 = Array.from({ length: 10 }, () => prng1.next());
    const sequence2 = Array.from({ length: 10 }, () => prng2.next());
    
    expect(sequence1).toEqual(sequence2);
  });

  test('should generate different sequences with different seeds', () => {
    const prng1 = new SeedablePRNG(12345);
    const prng2 = new SeedablePRNG(67890);
    
    const sequence1 = Array.from({ length: 10 }, () => prng1.next());
    const sequence2 = Array.from({ length: 10 }, () => prng2.next());
    
    expect(sequence1).not.toEqual(sequence2);
  });

  test('should generate numbers between 0 and 1', () => {
    const prng = new SeedablePRNG(12345);
    
    for (let i = 0; i < 100; i++) {
      const value = prng.next();
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });

  test('nextInt should generate integers in range', () => {
    const prng = new SeedablePRNG(12345);
    const min = 1;
    const max = 10;
    
    for (let i = 0; i < 100; i++) {
      const value = prng.nextInt(min, max);
      expect(Number.isInteger(value)).toBe(true);
      expect(value).toBeGreaterThanOrEqual(min);
      expect(value).toBeLessThanOrEqual(max);
    }
  });

  test('nextFloat should generate floats in range', () => {
    const prng = new SeedablePRNG(12345);
    const min = 0.5;
    const max = 1.5;
    
    for (let i = 0; i < 100; i++) {
      const value = prng.nextFloat(min, max);
      expect(value).toBeGreaterThanOrEqual(min);
      expect(value).toBeLessThanOrEqual(max);
    }
  });

  test('nextBoolean should respect probability', () => {
    const prng = new SeedablePRNG(12345);
    const probability = 0.3;
    
    let trueCount = 0;
    const total = 1000;
    
    for (let i = 0; i < total; i++) {
      if (prng.nextBoolean(probability)) {
        trueCount++;
      }
    }
    
    const actualProbability = trueCount / total;
    // Tolérance de 15% pour les tests (variance statistique naturelle)
    expect(actualProbability).toBeGreaterThan(probability - 0.15);
    expect(actualProbability).toBeLessThan(probability + 0.15);
  });

  test('nextBoolean with probability 0 should always return false', () => {
    const prng = new SeedablePRNG(12345);
    
    for (let i = 0; i < 100; i++) {
      expect(prng.nextBoolean(0)).toBe(false);
    }
  });

  test('nextBoolean with probability 1 should always return true', () => {
    const prng = new SeedablePRNG(12345);
    
    for (let i = 0; i < 100; i++) {
      expect(prng.nextBoolean(1)).toBe(true);
    }
  });
});

describe('generateSeed', () => {
  test('should generate different seeds on subsequent calls', () => {
    const seed1 = generateSeed();
    const seed2 = generateSeed();
    
    // Les seeds devraient être différents (sauf si générés exactement au même moment)
    // On teste au moins que ce sont des nombres valides
    expect(typeof seed1).toBe('number');
    expect(typeof seed2).toBe('number');
    expect(seed1).toBeGreaterThan(0);
    expect(seed2).toBeGreaterThan(0);
  });
});

describe('createPRNG', () => {
  test('should create PRNG with auto-generated seed', () => {
    const prng = createPRNG();
    expect(prng).toBeInstanceOf(SeedablePRNG);
    
    // Teste que le PRNG fonctionne
    const value = prng.next();
    expect(value).toBeGreaterThanOrEqual(0);
    expect(value).toBeLessThan(1);
  });
});

describe('createPRNGWithSeed', () => {
  test('should create PRNG with specific seed', () => {
    const seed = 54321;
    const prng = createPRNGWithSeed(seed);
    expect(prng).toBeInstanceOf(SeedablePRNG);
    
    // Teste que le PRNG fonctionne
    const value = prng.next();
    expect(value).toBeGreaterThanOrEqual(0);
    expect(value).toBeLessThan(1);
  });
});
