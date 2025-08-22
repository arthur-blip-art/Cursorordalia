# 🔮 Tarot Digital

Une application de cartomancie pour jouer au tarot sur votre téléphone de manière digitalisée.

## ✨ Fonctionnalités

- **Tirage de 1 carte** : Pour des questions simples et directes
- **Tirage de 3 cartes** : Passé, présent, futur
- **Croix Celtique** : Tirage complet de 10 cartes
- **78 cartes du tarot** : Arcanes majeurs et mineurs avec interprétations
- **Interface mobile** : Optimisée pour smartphone

## 🚀 Installation

### Prérequis
- Python 3.7 ou supérieur
- pip (gestionnaire de paquets Python)

### Étapes d'installation

1. **Cloner le projet** (si vous l'avez téléchargé depuis GitHub)
2. **Installer les dépendances** :
   ```bash
   pip install -r requirements.txt
   ```

## 🎯 Utilisation

### Lancer l'application
```bash
python main.py
```

### Comment jouer
1. **Choisissez votre type de tirage** :
   - 1 carte : Question simple
   - 3 cartes : Passé, présent, futur
   - Croix celtique : Lecture complète

2. **Interprétez les cartes** :
   - Chaque carte affiche son nom, type et signification
   - Les arcanes majeurs ont des significations plus profondes
   - Les arcanes mineurs sont plus spécifiques au quotidien

3. **Nouveau tirage** : Cliquez sur "Nouveau Tirage" pour recommencer

## 🎴 Structure des cartes

### Arcanes Majeurs (22 cartes)
- **Le Bateleur** à **Le Monde** : Symbolisent les grandes étapes de la vie
- **Le Mat** : La folie, la liberté, l'aventure

### Arcanes Mineurs (56 cartes)
- **Bâtons** : Élément Feu - Créativité, action, passion
- **Coupes** : Élément Eau - Émotions, amour, intuition
- **Épées** : Élément Air - Intellect, communication, vérité
- **Deniers** : Élément Terre - Matériel, travail, prospérité

## 🔧 Développement

### Structure du projet
```
tarot-digital/
├── main.py              # Application principale
├── data/
│   └── cards.json      # Données des 78 cartes
├── requirements.txt     # Dépendances Python
└── README.md           # Ce fichier
```

### Ajouter des fonctionnalités
- **Images des cartes** : Ajoutez des fichiers .jpg dans un dossier `images/`
- **Nouveaux tirages** : Modifiez `main.py` pour ajouter d'autres patterns
- **Interprétations** : Éditez `data/cards.json` pour personnaliser les significations

## 📱 Versions futures

- [ ] Images des cartes
- [ ] Animations de tirage
- [ ] Historique des tirages
- [ ] Mode sombre/clair
- [ ] Export des tirages
- [ ] Plus de patterns de tirage

## 🤝 Contribution

N'hésitez pas à contribuer au projet en :
- Signalant des bugs
- Proposant de nouvelles fonctionnalités
- Améliorant les interprétations des cartes
- Ajoutant des traductions

## 📄 Licence

Ce projet est open source et disponible sous licence MIT.

---

**🔮 Bonne cartomancie ! Que les cartes vous guident vers la sagesse.**
