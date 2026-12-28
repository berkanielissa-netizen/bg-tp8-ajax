// TP8 - Exo 2 : logique AJAX (Single Page App)
// Variable globale : l'objet XMLHttpRequest qui envoie la requête au serveur(voir slides 43, 67 et 68, cours AJAX)
var httpRequest;

// Fonction exécutée au clic sur le bouton (voir slides 45 et 70 à 76, cours AJAX)
function getData() {
    // Étape 1 : on crée l'objet XMLHttpRequest (voir slides 46 et 68, cours AJAX)
    httpRequest = new XMLHttpRequest();

    // Étape 2 : open() initialise la requête : méthode GET, route /getData
    // (voir slides 47 et 73, cours AJAX ; verbe GET : slide 71, cours HTTP)
    httpRequest.open('GET', '/getData');

    // Étape 3 : onreadystatechange = fonction à appeler quand la réponse arrive.
    // C'est une fonction de rappel / callback (voir slide 47, cours JavaScript et slide 74, cours AJAX)
    httpRequest.onreadystatechange = doAfficherData;

    // Étape 4 : send() envoie la requête (voir slide 75, cours AJAX).
    httpRequest.send();
}


// Fonction appelée à chaque changement d'état de la requête (voir slides 74 à 80, cours AJAX)
function doAfficherData() {
    // readyState === DONE : la requête est terminée (voir slide 77, cours AJAX)
    if (httpRequest.readyState === XMLHttpRequest.DONE) {

        // status 200 : le serveur a répondu "OK" (voir slide 78, cours AJAX et slides 75 à 78, cours HTTP pour les codes de statut)
        if (httpRequest.status === 200) {

            // responseText : le contenu de la réponse, sous forme de TEXTE JSON(voir slide 79, cours AJAX)
            var reponse = httpRequest.responseText;

            // JSON.parse : transforme le texte JSON en tableau JavaScript(voir slides 60 à 62 et 64, cours AJAX ; tableau d'objets : slide 40, cours JavaScript)
            var persons = JSON.parse(reponse);

            
            var table = createTable();

            // On parcourt le tableau persons et on insère une ligne tr par personne(voir slides 65 et 80, cours AJAX ; boucle for...of : slide 44, cours JavaScript)
            for (var person of persons) {
                insertRow(person, table);
            }

            // On ajoute le tableau à la page (append : slide 98, cours JavaScript).
            
            document.body.append(table);

        } else {
            // Les données ne sont pas arrivées : on prévient l'utilisateur(alert : voir slide 116, cours JavaScript)
            alert('Petit soucis');
        }
    }
}


// Crée l'élément <table> avec sa ligne d'en-têtes et le retourne(création d'éléments : slides 104 et 105, cours JavaScript)
function createTable() {
    // Si un ancien tableau existe déjà, on le supprime pour ne pas empiler plusieurs tableaux à chaque clic (remove : slides 100 à 103, cours JavaScript)
    // (getElementById : slides 61 à 64, cours JavaScript)
    var ancien = document.getElementById("tableau");
    if (ancien) {
        ancien.remove();
    }

    // Création de l'élément table (createElement : slide 104, cours JavaScript)
    var table = document.createElement("table");
    // setAttribute : on donne un id et une bordure à la table (slide 107, cours JavaScript)
    table.setAttribute("id", "tableau");
    table.setAttribute("border", 1);

    // Création de la ligne d'en-têtes (tr = ligne, voir slide 115, cours HTML)
    var row = document.createElement("tr");

    // Création des 4 cellules d'en-tête (th, voir slide 117, cours HTML)
    var th_id     = document.createElement("th");
    var th_nom    = document.createElement("th");
    var th_prenom = document.createElement("th");
    var th_points = document.createElement("th");

    // innerText : le texte de chaque cellule (voir slide 91, cours JavaScript)
    th_id.innerText     = "Id";
    th_nom.innerText    = "Nom";
    th_prenom.innerText = "Prénom";
    th_points.innerText = "Points";

    // On ajoute les cellules à la ligne, puis la ligne à la table (append : slide 98)
    row.append(th_id);
    row.append(th_nom);
    row.append(th_prenom);
    row.append(th_points);
    table.append(row);

    return table;
}


// Ajoute une ligne (une personne) dans la table donnée en paramètre(voir slides 65 et 80, cours AJAX : "insérer des tr dans la table HTML")
function insertRow(person, table) {
    var row = document.createElement("tr");

    // Création des 4 cellules de données (td, voir slide 115, cours HTML)
    var td_id     = document.createElement("td");
    var td_nom    = document.createElement("td");
    var td_prenom = document.createElement("td");
    var td_points = document.createElement("td");

    
    td_id.innerText     = person["id"];
    td_nom.innerText    = person["nom"];
    td_prenom.innerText = person["prenom"];
    td_points.innerText = person["points"];


    row.append(td_id);
    row.append(td_nom);
    row.append(td_prenom);
    row.append(td_points);
    table.append(row);
}