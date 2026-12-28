#  Exo 1 : Multi Page App (sans AJAX)
# On importe le module Flask et la fonction render_template (voir slides 99 et 113, cours Flask)
from flask import Flask, render_template

# On instancie une application Flask (voir slides 99 et 100, cours Flask)
app = Flask(__name__)

# Liste de dictionnaires : une personne = un dictionnaire clé:valeur(voir slides 31 et 32, cours Flask : dictionnaires et liste de dictionnaires)
persons = [
    {"id": 1, "nom": "JOHN",   "prenom": "DOE",     "points": 15},
    {"id": 2, "nom": "BOB",    "prenom": "CARLTON", "points": 9},
    {"id": 3, "nom": "RAYANE", "prenom": "SMITH",   "points": 13},
]

# render_template renvoie un fichier HTML du dossier "templates"(voir slides 113 à 116, cours Flask)
@app.route('/')
def index():
    return render_template('index.html')

# On passe la liste "persons" à la template (voir slides 133 à 135, cours Flask)
@app.route('/getData')
def getData():
    return render_template('data.html', persons=persons)


# Lancement du serveur Flask sur le port 5000 (voir slides 88 à 92, cours Flask)
if __name__ == '__main__':
    app.run(port=5000, debug=True)