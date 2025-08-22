from kivy.app import App
from kivy.uix.boxlayout import BoxLayout
from kivy.uix.button import Button
from kivy.uix.label import Label
from kivy.core.window import Window
from kivy.uix.screenmanager import ScreenManager, Screen
import json
import random
import os

class TarotCard:
    def __init__(self, name, meaning, image_path, card_type):
        self.name = name
        self.meaning = meaning
        self.image_path = image_path
        self.card_type = card_type  # "major" ou "minor"

class TarotApp(App):
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.cards = []
        self.load_cards()
        
    def load_cards(self):
        """Charge les cartes depuis le fichier JSON"""
        try:
            with open('data/cards.json', 'r', encoding='utf-8') as f:
                cards_data = json.load(f)
                for card_data in cards_data:
                    card = TarotCard(
                        name=card_data['name'],
                        meaning=card_data['meaning'],
                        image_path=card_data.get('image_path', ''),
                        card_type=card_data['type']
                    )
                    self.cards.append(card)
        except FileNotFoundError:
            print("Fichier de cartes non trouvé, création des cartes par défaut...")
            self.create_default_cards()
    
    def create_default_cards(self):
        """Crée des cartes par défaut si le fichier JSON n'existe pas"""
        # Quelques cartes majeures pour commencer
        default_cards = [
            {"name": "Le Bateleur", "meaning": "Nouveau départ, créativité, opportunités", "type": "major"},
            {"name": "La Papesse", "meaning": "Intuition, sagesse, mystère", "type": "major"},
            {"name": "L'Impératrice", "meaning": "Fécondité, abondance, créativité", "type": "major"},
            {"name": "L'Empereur", "meaning": "Autorité, structure, leadership", "type": "major"},
            {"name": "Le Pape", "meaning": "Spiritualité, tradition, enseignement", "type": "major"}
        ]
        
        for card_data in default_cards:
            card = TarotCard(
                name=card_data['name'],
                meaning=card_data['meaning'],
                image_path='',
                card_type=card_data['type']
            )
            self.cards.append(card)
    
    def draw_cards(self, count=1):
        """Tire un nombre spécifique de cartes"""
        if count > len(self.cards):
            count = len(self.cards)
        return random.sample(self.cards, count)
    
    def build(self):
        """Construit l'interface principale"""
        # Configuration de la fenêtre
        Window.size = (400, 700)  # Format mobile
        
        # Création du gestionnaire d'écrans
        sm = ScreenManager()
        
        # Écran principal
        main_screen = MainScreen(name='main')
        sm.add_widget(main_screen)
        
        # Écran de tirage
        reading_screen = ReadingScreen(name='reading')
        sm.add_widget(reading_screen)
        
        return sm

class MainScreen(Screen):
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.setup_ui()
    
    def setup_ui(self):
        """Configure l'interface de l'écran principal"""
        layout = BoxLayout(orientation='vertical', padding=20, spacing=20)
        
        # Titre
        title = Label(
            text='🔮 Tarot Digital 🔮',
            size_hint_y=None,
            height=60,
            font_size='24sp'
        )
        layout.add_widget(title)
        
        # Boutons de tirage
        draw_1_btn = Button(
            text='Tirer 1 Carte',
            size_hint_y=None,
            height=60,
            background_color=(0.2, 0.6, 0.8, 1)
        )
        draw_1_btn.bind(on_press=lambda x: self.draw_cards(1))
        
        draw_3_btn = Button(
            text='Tirer 3 Cartes',
            size_hint_y=None,
            height=60,
            background_color=(0.8, 0.4, 0.2, 1)
        )
        draw_3_btn.bind(on_press=lambda x: self.draw_cards(3))
        
        draw_cross_btn = Button(
            text='Croix Celtique',
            size_hint_y=None,
            height=60,
            background_color=(0.6, 0.2, 0.8, 1)
        )
        draw_cross_btn.bind(on_press=lambda x: self.draw_cards(10))
        
        # Ajout des boutons
        layout.add_widget(draw_1_btn)
        layout.add_widget(draw_3_btn)
        layout.add_widget(draw_cross_btn)
        
        # Espaceur
        layout.add_widget(Label(size_hint_y=1))
        
        # Bouton historique
        history_btn = Button(
            text='Historique des Tirages',
            size_hint_y=None,
            height=50,
            background_color=(0.3, 0.3, 0.3, 1)
        )
        layout.add_widget(history_btn)
        
        self.add_widget(layout)
    
    def draw_cards(self, count):
        """Change vers l'écran de tirage"""
        app = App.get_running_app()
        reading_screen = self.manager.get_screen('reading')
        reading_screen.setup_reading(count)
        self.manager.current = 'reading'

class ReadingScreen(Screen):
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.setup_ui()
    
    def setup_ui(self):
        """Configure l'interface de l'écran de tirage"""
        self.layout = BoxLayout(orientation='vertical', padding=20, spacing=15)
        
        # Bouton retour
        back_btn = Button(
            text='← Retour',
            size_hint_y=None,
            height=40,
            background_color=(0.5, 0.5, 0.5, 1)
        )
        back_btn.bind(on_press=self.go_back)
        self.layout.add_widget(back_btn)
        
        # Zone de contenu
        self.content_layout = BoxLayout(orientation='vertical', spacing=10)
        self.layout.add_widget(self.content_layout)
        
        self.add_widget(self.layout)
    
    def setup_reading(self, card_count):
        """Configure l'affichage du tirage"""
        # Nettoyer le contenu précédent
        self.content_layout.clear_widgets()
        
        # Titre du tirage
        title_text = f"Tirage de {card_count} carte{'s' if card_count > 1 else ''}"
        title = Label(
            text=title_text,
            size_hint_y=None,
            height=50,
            font_size='20sp'
        )
        self.content_layout.add_widget(title)
        
        # Tirage des cartes
        app = App.get_running_app()
        drawn_cards = app.draw_cards(card_count)
        
        # Affichage des cartes
        for i, card in enumerate(drawn_cards):
            card_widget = self.create_card_widget(card, i + 1)
            self.content_layout.add_widget(card_widget)
        
        # Bouton nouveau tirage
        new_reading_btn = Button(
            text='Nouveau Tirage',
            size_hint_y=None,
            height=50,
            background_color=(0.2, 0.8, 0.2, 1)
        )
        new_reading_btn.bind(on_press=lambda x: self.setup_reading(card_count))
        self.content_layout.add_widget(new_reading_btn)
    
    def create_card_widget(self, card, position):
        """Crée un widget pour afficher une carte"""
        card_layout = BoxLayout(orientation='vertical', size_hint_y=None, height=120)
        
        # Nom de la carte
        name_label = Label(
            text=f"{position}. {card.name}",
            size_hint_y=None,
            height=30,
            font_size='16sp'
        )
        card_layout.add_widget(name_label)
        
        # Type de carte
        type_label = Label(
            text=f"Type: {card.card_type.capitalize()}",
            size_hint_y=None,
            height=25,
            font_size='12sp'
        )
        card_layout.add_widget(type_label)
        
        # Signification
        meaning_label = Label(
            text=card.meaning,
            size_hint_y=None,
            height=40,
            font_size='12sp',
            text_size=(None, None),
            halign='left',
            valign='top'
        )
        card_layout.add_widget(meaning_label)
        
        # Séparateur
        separator = Label(
            text='─' * 50,
            size_hint_y=None,
            height=20
        )
        card_layout.add_widget(separator)
        
        return card_layout
    
    def go_back(self, instance):
        """Retourne à l'écran principal"""
        self.manager.current = 'main'

if __name__ == '__main__':
    TarotApp().run()
