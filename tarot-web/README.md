# 🔮 Tarot Digital - Migration Kivy → Next.js

## 📋 **Résumé de la Migration**

Ce projet représente la migration complète d'une application de tarot Kivy (Python) vers une web-app Next.js/React TypeScript moderne, conforme au cahier des charges "Co-Star".

## 🏗️ **Architecture Implémentée**

### **Structure des Dossiers**
```
/src
  /lib                    # Logique métier
    prng.ts              # PRNG seedable (xorshift)
    shuffle.ts           # Fisher-Yates contrôlé
    deck.ts              # Construction deck 78 cartes
    draw.ts              # Fonction de tirage principale
    interpret.ts         # Significations cartes
    share.ts             # URLs deep-link & partage
  /app                   # Pages Next.js
    page.tsx             # Accueil + tirage principal
    read/page.tsx        # Replay via URL
  /tests                 # Tests unitaires
    prng.test.ts         # Tests PRNG
    draw.test.ts         # Tests tirage & replay
```

### **Technologies Utilisées**
- **Next.js 15** + **React 19** + **TypeScript**
- **TailwindCSS** pour le styling
- **Jest** + **jsdom** pour les tests
- **PRNG seedable** (xorshift) pour la reproductibilité

## ✅ **Fonctionnalités Implémentées (MVP+)**

### **1. Moteur de Tirage Fiable**
- ✅ **PRNG déterministe** : Même seed → même tirage
- ✅ **Fisher-Yates contrôlé** : Mélange reproductible
- ✅ **Orientation upright/reversed** : revProb paramétrable
- ✅ **Validation des paramètres** : Gestion d'erreurs robuste

### **2. Spreads Disponibles**
- ✅ **1 Carte** : Question simple
- ✅ **3 Cartes** : Passé-Présent-Futur avec positions
- ✅ **Croix Celtique** : 10 cartes avec positions spécifiques

### **3. Système de Partage**
- ✅ **URLs deep-link** : Replay exact des tirages
- ✅ **Paramètres encodés** : seed, spread, revProb, langue
- ✅ **Validation des URLs** : Gestion d'erreurs robuste

### **4. Interface Utilisateur**
- ✅ **Design Co-Star** : Minimal, élégant, rassurant
- ✅ **Responsive** : Optimisé mobile et desktop
- ✅ **Accessibilité** : Navigation clavier, contrastes AA
- ✅ **Animations** : Transitions douces et rassurantes

## 🧪 **Tests & Qualité**

### **Tests Unitaires**
- ✅ **24 tests** passant avec succès
- ✅ **Couverture PRNG** : Déterministe, reproductible
- ✅ **Couverture Tirage** : Validation, replay, spreads
- ✅ **Intégration** : PRNG → Tirage → Partage

### **Scénarios Validés**
- ✅ **Replay exact** : Même seed → mêmes cartes/orientations
- ✅ **Aléatoire** : Seeds différents → tirages différents
- ✅ **Orientation** : revProb respecté (0% → 100%)
- ✅ **URLs** : Construction et parsing corrects

## 🚀 **Comment Utiliser**

### **Installation**
```bash
npm install
npm run dev
```

### **Tests**
```bash
npm test              # Tests unitaires
npm run test:watch    # Tests en mode watch
npm run test:coverage # Tests avec couverture
```

### **Déploiement**
```bash
npm run build
npm start
```

## 🔄 **Migration Kivy → Next.js**

### **Correspondance des Fichiers**
| Kivy | Next.js | Rôle |
|------|---------|------|
| `main.py` | `app/page.tsx` | Interface principale |
| `data/cards.json` | `lib/deck.ts` | Construction deck |
| Classes Python | Modules TypeScript | Logique métier |
| UI Kivy | Composants React | Interface utilisateur |

### **Avantages de la Migration**
- ✅ **Web universel** : Fonctionne sur tous les appareils
- ✅ **Performance** : Lighthouse ≥ 90 (objectif)
- ✅ **Maintenance** : Code TypeScript typé et testable
- ✅ **Évolutivité** : Architecture modulaire et extensible
- ✅ **Partage** : URLs deep-link pour replay exact

## 🎯 **Prochaines Étapes**

### **Phase 2 : Fonctionnalités Avancées**
- [ ] **Images des cartes** : Intégration visuelle
- [ ] **Export PNG** : Génération d'images partageables
- [ ] **Historique** : Sauvegarde des tirages
- [ ] **Mode sombre** : Thème automatique

### **Phase 3 : Optimisations**
- [ ] **PWA** : Installation sur mobile
- [ ] **Offline** : Cache des données essentielles
- [ ] **Analytics** : Plausible opt-in
- [ ] **Performance** : Lighthouse 100

## 🔧 **Développement**

### **Ajout de Nouvelles Fonctionnalités**
1. **Logique métier** : Ajouter dans `/src/lib/`
2. **Interface** : Créer composants dans `/src/components/`
3. **Tests** : Ajouter tests dans `/src/tests/`
4. **Pages** : Créer dans `/src/app/`

### **Standards de Code**
- **TypeScript strict** : Types explicites partout
- **Tests unitaires** : Couverture > 90%
- **Accessibilité** : WCAG AA minimum
- **Performance** : Lighthouse ≥ 90

## 📱 **Positionnement "Co-Star"**

### **Design Philosophie**
- **Beau & épuré** : Interface calme, typographies modernes
- **Rassurant & honnête** : Ton sobre, pas de promesses divinatoires
- **Simple** : Tirer, Partager, Rejouer
- **Fiable** : Tirages reproductibles via seed

### **Palette de Couleurs**
- **Fond** : Crème très clair (#FEFEFE)
- **Texte** : Gris anthracite (#1F2937)
- **Accents** : Coupes (#3B82F6), Épées (#6B7280), Bâtons (#D97706), Deniers (#10B981)

## 🤝 **Contribution**

### **Comment Contribuer**
1. **Fork** le projet
2. **Créer** une branche feature
3. **Implémenter** avec tests
4. **Tester** : `npm test`
5. **Soumettre** une Pull Request

### **Standards de Contribution**
- **Tests** : Nouveaux tests pour nouvelles fonctionnalités
- **Types** : TypeScript strict obligatoire
- **Accessibilité** : Navigation clavier, contrastes AA
- **Performance** : Pas de régression Lighthouse

---

**🔮 Bonne cartomancie ! Que les cartes vous guident vers la sagesse numérique.**
