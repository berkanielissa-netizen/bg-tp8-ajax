#Exo 6 : Gestion Persons COMPLÈTE 

# Les verbes HTTP GET/POST/PUT/DELETE ( voir slide 71, cours HTTP) 

from flask import Flask, request, jsonify, make_response, render_template

# Connecteur Flask-MySQL (voir slides 94 à 98, cours BD)
# Installation : pip install flask-mysql (voir slide 95, cours BD)
from flaskext.mysql import MySQL

# Instanciation de l'application Flask (voir slides 99 et 100, cours Flask)
app = Flask(__name__)

# On crée une instance du connecteur (voir slide 99, cours BD)
mysql = MySQL()

# Configuration du connecteur : hôte, port, utilisateur, mot de passe, base(voir slides 101 et 102, cours BD). La base db_persons doit déjà exister.
app.config['MYSQL_DATABASE_HOST'] = 'localhost'
app.config['MYSQL_DATABASE_PORT'] = 3306
app.config['MYSQL_DATABASE_USER'] = 'root'
app.config['MYSQL_DATABASE_PASSWORD'] = 'root1234' 
app.config['MYSQL_DATABASE_DB'] = 'db_persons'

# On initialise le connecteur avec la configuration de l'application (voir slide 100, cours BD)
mysql.init_app(app)

# Route "/" : renvoie l'unique page de l'application (la template index.html)(voir slides 113 à 116, cours Flask)
@app.route('/')
def index():
    return render_template('index.html')



# Endpoint de CONSULTATION : GET /api/persons (code 200)(voir slides 103 à 105, cours BD pour la lecture ; slide 124, cours AJAX)

@app.route('/api/persons', methods=["GET"])
def selectPersons():
    # Connexion à la BD (voir slide 109, cours BD)
    conn = mysql.connect()
    cursor = conn.cursor()

    # Requête SQL SELECT (voir slides 46 et 50, cours BD)
    cursor.execute("SELECT id, nom, prenom, points FROM PERSON")

    data = cursor.fetchall()
    row_headers = [x[0] for x in cursor.description]

    cursor.close()
    conn.close()

    # On transforme chaque ligne en dictionnaire {colonne: valeur}(liste de dictionnaires : voir slide 32, cours Flask)
    json_data = []
    for result in data:
        json_data.append(dict(zip(row_headers, result)))

    # Envoi des données sous format JSON avec le code 200 (OK)(voir slide 78, cours HTTP)
    return make_response(jsonify(json_data), 200)


# Endpoint d'INSERTION : POST /api/persons (code 201)(voir slides 106 à 110, cours BD pour l'insertion ; slide 124, cours AJAX)
@app.route('/api/persons', methods=["POST"])
def insertPerson():
    # Récupération des données du formulaire envoyé dans le corps de la requête POST(voir slides 108 et 109, cours BD ; slides 134 et 135, cours Flask)
    nom    = request.form["valNom"]
    prenom = request.form["valPrenom"]
    points = request.form["valPoints"]

  
    conn = mysql.connect()
    cursor = conn.cursor()

    
    cursor.execute("SELECT max(id) FROM PERSON")
    max_ID = cursor.fetchall()[0][0]
    if max_ID is None:         
        max_ID = 0
    new_ID = str(max_ID + 1)

    # Requête SQL INSERT (voir slides 46 et 109, cours BD)
    req = "INSERT INTO person VALUES(" + new_ID + ", '" + nom + "', '" + prenom + "', " + points + ")"
    cursor.execute(req)

    # On confirme la requête (voir slide 109, cours BD)
    conn.commit()
    cursor.close()
    conn.close()

    # On retourne l'id de la personne créée : le JavaScript en aura besoin
    # pour afficher la nouvelle ligne
    json_data = [{'id': int(new_ID)}]

    # Code 201 : ressource créée (voir slide 78, cours HTTP)
    return make_response(jsonify(json_data), 201)

# L'id de la personne à modifier est donné dans l'URL(voir slide 124, cours AJAX ; verbe PUT : slide 71, cours HTTP)

@app.route('/api/persons/<string:id>', methods=["PUT"])
def updatePerson(id):

    nom    = request.form["valNom"]
    prenom = request.form["valPrenom"]
    points = request.form["valPoints"]
    conn = mysql.connect()
    cursor = conn.cursor()

    # Requête SQL UPDATE (voir slide 46, cours BD)
    cursor.execute("UPDATE person SET nom='" + nom + "', prenom='" + prenom +
                   "', points=" + points + " WHERE id=" + id)


    conn.commit()
    cursor.close()
    conn.close()

    return make_response("Record updated", 200)


# Endpoint de SUPPRESSION : DELETE /api/persons/<id> (code 204)(voir slide 124, cours AJAX ; verbe DELETE : slide 71, cours HTTP)
@app.route('/api/persons/<string:id>', methods=["DELETE"])
def deletePerson(id):

    conn = mysql.connect()
    cursor = conn.cursor()

    # Requête SQL DELETE (voir slide 46, cours BD)
    cursor.execute("DELETE FROM person WHERE id=" + id)
    conn.commit()
    cursor.close()
    conn.close()

    
    return make_response("Record deleted", 204)


# Lancement du serveur sur le port 5000 (voir slides 88 à 92, cours Flask)
if __name__ == '__main__':
    app.run(port=5000, debug=True)