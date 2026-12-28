// Exo 6 : Gestion Persons complète (ajout, suppression, édition) en Single Page App (AJAX)

// Tableau d'objets : copie côté client des personnes (voir slide 40, cours JavaScript)
var persons = [];

var lignes = 0;         
var total_points = 0;     

// Objet XMLHttpRequest utilisé pour la consultation (voir slides 68 et 69, cours AJAX)
var httpRequest;

init();

function init() {
    getPersons();
}

function actualiser() {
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

            // Récupérer le tableau (getElementsByTagName : slides 80 à 83, cours JavaScript)
            var table = document.getElementsByTagName("table")[0];
            // Récupérer les lignes de données, sans l'en-tête
            // (getElementsByClassName : slides 71 à 74, cours JavaScript)
            var rows = table.getElementsByClassName("row");
            // On supprime donc toujours la première ligne tant qu'il en reste(remove : slides 100 à 103, cours JavaScript)
            while (rows.length > 0) {
                rows[0].remove();
            }

        
            lignes = 0;
            total_points = 0;

        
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

function doInsert(id, nom, prenom, points) {
    lignes++;                                 
    total_points = total_points + points;       
    doInsertRowTable(id, nom, prenom, points);   
    update_summary();                            
}

// Construit une ligne <tr> avec 6 colonnes et l'ajoute au tableau
// (création d'éléments : slides 104 et 105, cours JavaScript ; table : slides 112 à 117, cours HTML)
function doInsertRowTable(id, nom, prenom, points) {
    // Le tableau HTML
    var table = document.getElementsByTagName("table")[0];

    var row = document.createElement("tr");
    row.setAttribute("class", "row");            // setAttribute : slide 107, cours JavaScript

    // Création des 6 colonnes (createElement : slide 104, cours JavaScript)
    var col1 = document.createElement("td");
    var col2 = document.createElement("td");
    var col3 = document.createElement("td");
    var col4 = document.createElement("td");
    var col5 = document.createElement("td");
    var col6 = document.createElement("td");

    // Contenu des 4 premières colonnes (innerText : slide 91, cours JavaScript)
    col1.innerText = id;
    col2.innerText = nom;
    col3.innerText = prenom;
    col4.innerText = points;

    // Colonne 5 : une case à cocher pour sélectionner la ligne à supprimer
    var chk = document.createElement("input");
    chk.setAttribute("type", "checkbox");
    col5.append(chk);                            // append : slide 98, cours JavaScript

   // Colonne 6
    var btnEdit = document.createElement("button");
    btnEdit.innerText = "Edit";                  
    btnEdit.onclick = function () {              // événement onclick (slides 53, 54 et 136 à 139, cours JavaScript)
        editRow(btnEdit);
    };
    col6.append(btnEdit);

    // Classes CSS de chaque colonne (voir style.css et slides 27 et 28, cours CSS)
    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");
    col6.setAttribute("class", "col_edit");

    // On ajoute les colonnes à la ligne, puis la ligne au tableau
    row.append(col1);
    row.append(col2);
    row.append(col3);
    row.append(col4);
    row.append(col5);
    row.append(col6);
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
    var nom = elt_nom.value;
    var prenom = elt_prenom.value;
    var points = parseInt(elt_points.value);

    // Validation : champs vides ou points non numériques (if/else : slide 42, cours JavaScript)
    if (nom == "" || prenom == "" || Number.isNaN(points)) {
        alert("Formulaire incomplet !");
    } else {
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

                doInsert(id, nom, prenom, points);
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

function deleteRow() {
    // confirm : boîte de confirmation (fenêtres du BOM : slide 116, cours JavaScript)
    if (confirm('Voulez-vous vraiment supprimer les lignes ?')) {
        var table = document.getElementsByTagName("table")[0];
        var rows = table.getElementsByClassName("row");

        var i = 0;
        // Boucle while (voir slide 44, cours JavaScript)
        while (i < rows.length) {
            if (rows[i].childNodes[4].firstChild.checked) {
                total_points = total_points - parseInt(rows[i].childNodes[3].innerText);

                var id = parseInt(rows[i].firstChild.innerText);
                deletePerson(id);

                rows[i].remove();
                persons.splice(i, 1);
                i--;      
                lignes--;
            }
            i++;
        }
        alert("Ligne(s) supprimée(s) avec succès !");
        update_summary();
    }
}

// Requête AJAX DELETE vers /api/persons/<id> (verbe DELETE : slide 71, cours HTTP)
function deletePerson(id) {
    var requete = new XMLHttpRequest();
    requete.open('DELETE', '/api/persons/' + id);
    requete.send();
}


function editRow(btnEdit) {
    // Afficher le formulaire d'édition et cacher celui d'ajout(propriété hidden : voir slide 93, cours JavaScript)
    document.getElementById("form_edit_container").hidden = false;
    document.getElementById("form_container").hidden = true;

    // Récupérer la ligne tr en remontant dans les parents du bouton :bouton -> td -> tr (parentNode : slide 89, cours JavaScript)
    var tr = btnEdit.parentNode.parentNode;

    // Récupérer les colonnes de la ligne (childNodes : slide 89, cours JavaScript)
    var td_id = tr.childNodes[0];
    var td_nom = tr.childNodes[1];
    var td_prenom = tr.childNodes[2];
    var td_points = tr.childNodes[3];

    var elt_id = document.getElementById("form_edit_id");
    var elt_nom = document.getElementById("form_edit_nom");
    var elt_prenom = document.getElementById("form_edit_prenom");
    var elt_points = document.getElementById("form_edit_points");

    elt_id.value = td_id.innerText;
    elt_nom.value = td_nom.innerText;
    elt_prenom.value = td_prenom.innerText;
    elt_points.value = td_points.innerText;
}

function annulerEdit() {
    document.getElementById("form_edit_container").hidden = true;
    document.getElementById("form_container").hidden = false;
}

function doEditData() {
    // Récupérer les champs du formulaire d'édition
    var elt_id = document.getElementById("form_edit_id");
    var elt_nom = document.getElementById("form_edit_nom");
    var elt_prenom = document.getElementById("form_edit_prenom");
    var elt_points = document.getElementById("form_edit_points");

    var id = elt_id.value;
    var nom = elt_nom.value;
    var prenom = elt_prenom.value;
    var points = parseInt(elt_points.value);

    // Validation des champs
    if (nom == "" || prenom == "" || Number.isNaN(points)) {
        alert("Formulaire incomplet !");
    } else {
        // Requête PUT vers /api/persons/<id> (verbe PUT : slide 71, cours HTTP)
        var requete = new XMLHttpRequest();
        requete.open("PUT", "/api/persons/" + id);
        requete.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

    
        requete.onreadystatechange = function () {
            if (requete.readyState === 4 && requete.status === 200) {
                actualiser();
            }
        };

        var data = "valNom=" + encodeURIComponent(nom)
                 + "&valPrenom=" + encodeURIComponent(prenom)
                 + "&valPoints=" + points;
        requete.send(data);

        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";
        annulerEdit();
    }
}

// Bouton "Console Tableau" : affiche le tableau d'objets dans la console du navigateur(console.log : slide 33, cours JavaScript ; ouvrir la console avec F12)
function consoleTableau() {
    console.log(persons);
}