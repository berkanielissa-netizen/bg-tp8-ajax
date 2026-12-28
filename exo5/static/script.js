//Exo 5 : Gestion Persons en Single Page App (AJAX) : afficher, actualiser, ajouter

// Tableau d'objets : copie côté client des personnes (voir slide 40, cours JavaScript)

var persons = [];

// Compteurs utilisés par la ligne de résumé
var lignes = 0;          
var total_points = 0;    

// Objet XMLHttpRequest utilisé pour la consultation (voir slides 68 et 69, cours AJAX)
var httpRequest;

init();

function init() {
    // Au chargement de la page, on affiche automatiquement les données
    getPersons();
}

// Bouton "Actualiser" (onclick dans index.html, voir slides 53 et 54, cours JavaScript)
function actualiser() {
    // getPersons va récupérer les données du serveur
    getPersons();
}

// Requête AJAX GET vers /api/persons (voir slides 70 à 80, cours AJAX)
function getPersons() {
    // Étape 1 : créer l'objet XMLHttpRequest (voir slides 46 et 68, cours AJAX)
    httpRequest = new XMLHttpRequest();

    // Étape 2 : paramétrer la requête : méthode GET, route /api/persons (voir slide 73, cours AJAX)
    httpRequest.open('GET', '/api/persons');

    // Étape 3 : fonction de rappel (callback) appelée quand l'état change
    // (voir slide 74, cours AJAX ; callbacks : slide 47, cours JavaScript)
    httpRequest.onreadystatechange = doAfficherPersons;

    // Étape 4 : envoyer la requête (voir slide 75, cours AJAX)
    httpRequest.send();
}

// Appelée quand la réponse de GET /api/persons arrive (voir slides 77 à 80, cours AJAX)
function doAfficherPersons() {
    // readyState === DONE : la requête est terminée (voir slide 77, cours AJAX)
    if (httpRequest.readyState === XMLHttpRequest.DONE) {

        // status 200 : OK (voir slide 78, cours AJAX ; codes HTTP : slides 76 à 78, cours HTTP)
        if (httpRequest.status === 200) {

            // --- 1) On vide d'abord le tableau, pour ne pas accumuler les lignes ---
            // Récupérer le tableau (getElementsByTagName : slides 80 à 83, cours JavaScript)
            var table = document.getElementsByTagName("table")[0];
            // Récupérer les lignes de données, sans l'en-tête
            // (getElementsByClassName : slides 71 à 74, cours JavaScript)
            var rows = table.getElementsByClassName("row");
            // "rows" est une collection "vivante" : elle se met à jour à chaque remove().
            // On supprime donc toujours la première ligne tant qu'il en reste
            // (remove : slides 100 à 103, cours JavaScript)
            while (rows.length > 0) {
                rows[0].remove();
            }

            // Réinitialiser les compteurs
            lignes = 0;
            total_points = 0;

            // --- 2) On lit la réponse ---
            // responseText : le texte JSON reçu (voir slide 79, cours AJAX)
            var reponse = httpRequest.responseText;

            // JSON.parse : transforme le JSON en tableau JavaScript (voir slides 60 à 62, cours AJAX)
            persons = JSON.parse(reponse);

            // --- 3) On met à jour le DOM : une ligne par personne (voir slides 65 et 80, cours AJAX) ---
            for (var person of persons) {
                doInsert(person.id, person.nom, person.prenom, person.points);
            }
            // Résumé (nombre de lignes, total des points) : voir update_summary()
            update_summary();

        } else {
            // Données non reçues (alert : slide 116, cours JavaScript)
            alert('Petit soucis');
        }
    }
}


// NB : le paramètre "id" a été ajouté dans le TP (slide 52) : on affiche
// l'id réel de la base de données, et plus un numéro d'ordre.
function doInsert(id, nom, prenom, points) {
    lignes++;                                   
    total_points = total_points + points;        
    doInsertRowTable(id, nom, prenom, points);   
    update_summary();                            
}

// Construit une ligne <tr> avec 5 colonnes et l'ajoute au tableau
// (création d'éléments : slides 104 et 105, cours JavaScript ; table : slides 112 à 117, cours HTML)
function doInsertRowTable(id, nom, prenom, points) {
    // Le tableau HTML
    var table = document.getElementsByTagName("table")[0];

    // Création de la ligne ; la classe "row" permet de retrouver les lignes
    // de données (et pas l'en-tête) avec getElementsByClassName
    var row = document.createElement("tr");
    row.setAttribute("class", "row");            // setAttribute : slide 107, cours JavaScript

    // Création des 5 colonnes (createElement : slide 104, cours JavaScript)
    var col1 = document.createElement("td");
    var col2 = document.createElement("td");
    var col3 = document.createElement("td");
    var col4 = document.createElement("td");
    var col5 = document.createElement("td");

    // Contenu des 4 premières colonnes (innerText : slide 91, cours JavaScript)
    col1.innerText = id;
    col2.innerText = nom;
    col3.innerText = prenom;
    col4.innerText = points;

    // Colonne 5 : une case à cocher pour sélectionner la ligne à supprimer
    var chk = document.createElement("input");
    chk.setAttribute("type", "checkbox");
    col5.append(chk);                            // append : slide 98, cours JavaScript


    // Classes CSS de chaque colonne (voir style.css et slides 27 et 28, cours CSS)
    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");

    // On ajoute les colonnes à la ligne, puis la ligne au tableau
    row.append(col1);
    row.append(col2);
    row.append(col3);
    row.append(col4);
    row.append(col5);
    table.append(row);
}

// Met à jour la ligne de résumé : nombre de lignes et total des points
function update_summary() {
    // Retrouver les paragraphes par leur id (getElementById : slides 61 à 64, cours JavaScript)
    var p2 = document.getElementById("p2");
    var p3 = document.getElementById("p3");

    // Modifier leur texte (innerText : slide 91, cours JavaScript)
    p2.innerText = lignes + " ligne(s)";
    p3.innerText = "Total point(s)= " + total_points;
}

function doNewData() {
    // Retrouver les champs de saisie (getElementById : slides 61 à 64, cours JavaScript)
    var elt_nom = document.getElementById("form_nom");
    var elt_prenom = document.getElementById("form_prenom");
    var elt_points = document.getElementById("form_points");

    // Lire leur valeur ; parseInt convertit le texte en entier
    var nom = elt_nom.value;
    var prenom = elt_prenom.value;
    var points = parseInt(elt_points.value);

    // Validation : champs vides ou points non numériques (if/else : slide 42, cours JavaScript)
    if (nom == "" || prenom == "" || Number.isNaN(points)) {
        alert("Formulaire incomplet !");
    } else {
        // Requête AJAX POST vers /api/persons
        var requete = new XMLHttpRequest();
        requete.open("POST", "/api/persons");

        // Type de contenu envoyé : des données de formulaire
        // (voir slides 69 à 71, cours HTTP : Content-Type application/x-www-form-urlencoded)
        requete.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

        // Fonction anonyme exécutée quand l'état de la requête change
        // (autre façon d'écrire un callback : slide 47, cours JavaScript)
        requete.onreadystatechange = function () {
            // 4 = DONE ; 201 = "Créé" (voir slide 78, cours HTTP)
            if (requete.readyState === 4 && requete.status === 201) {
                var resp = JSON.parse(requete.response);
                var id = resp[0]["id"];

                // On insère la ligne dans le tableau HTML avec cet id
                doInsert(id, nom, prenom, points);
                // Et on met à jour le tableau d'objets
                persons.push({ id: id, nom: nom, prenom: prenom, points: points });
            }
        };

        // Corps de la requête : paires clé=valeur séparées par & (voir slide 71, cours HTTP).
        var data = "valNom=" + encodeURIComponent(nom)
                 + "&valPrenom=" + encodeURIComponent(prenom)
                 + "&valPoints=" + points;

        requete.send(data);
        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";
    }
}