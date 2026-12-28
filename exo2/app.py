# Exo 2 : Single Page App (avec AJAX)
# json : permet de transformer la liste Python en texte JSON(voir slides 54 à 56 et 81, cours AJAX)
import json

# Flask et render_template (voir slides 99 et 113, cours Flask)
from flask import Flask, render_template

# Instanciation de l'application Flask (voir slides 99 et 100, cours Flask)
app = Flask(__name__)

# Liste de dictionnaires (voir slides 31 et 32, cours Flask)
persons = [
    {"id": 1, "nom": "JOHN",   "prenom": "DOE",     "points": 15},
    {"id": 2, "nom": "BOB",    "prenom": "CARLTON", "points": 9},
    {"id": 3, "nom": "RAYANE", "prenom": "SMITH",   "points": 13},
]

# Route "/" : renvoie la page unique de l'application (voir slides 113 à 116, cours Flask)
@app.route('/')
def index():
    return render_template('index.html')


# Route "/getData" : cette fois le serveur ne renvoie PAS une page HTML(voir slides 81 et 98 à 101, cours AJAX)
@app.route('/getData')
def doGetData():
    # json.dumps transforme la liste de dictionnaires en texte JSON
    persons_JSON = json.dumps(persons)
    return persons_JSON


# Lancement du serveur sur le port 5000 (voir slides 88 à 92, cours Flask)
if __name__ == '__main__':
    app.run(port=5000, debug=True)