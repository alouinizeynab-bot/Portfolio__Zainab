// PORTFOLIO — Fonctions écrites avec les notions du cours :
// variables, fonctions, if/else, tableaux, for, DOM, style et événements.

// ============================================================
// 06. PAGE PROJETS.HTML — MATIÈRES ET PROJETS
// ============================================================

// PROJETS : catégories 1 = IA/Data, 2 = Développement, 3 = ERP.
// 0 signifie afficher tous les projets.

function filtrerProjets(choix) {
    var categories = [1, 3, 2, 2, 1];
    var boutons = ["filtre-tous", "filtre-data", "filtre-dev", "filtre-erp"];
    var nombre = 0;

    for (var i = 0; i < 5; i++) {
        var projet = document.getElementById("projet" + (i + 1));

        if (choix == 0 || categories[i] == choix) {
            /*rétablit l'affichage normal du projet selon le CSS*/
            projet.style.display = "";
            nombre = nombre + 1;
        } else {
            /*Le projet est masqué.*/
            projet.style.display = "none";
        }
    }

    for (var j = 0; j < 4; j++) {
        document.getElementById(boutons[j]).style.backgroundColor = "#ffffff";
        document.getElementById(boutons[j]).style.color = "#16495a";
    }

    document.getElementById(boutons[choix]).style.backgroundColor = "#16495a";
    document.getElementById(boutons[choix]).style.color = "#ffffff";
    document.getElementById("nombre-projets").textContent =
        nombre + " projet(s) affiché(s)";
}



// ============================================================
// 08. PAGE QUIZ.HTML — QUIZ
// ============================================================


// ------------------------------------------------------------
// 1. Variable principale
// ------------------------------------------------------------

// QUIZ : la variable garde le numéro de la question affichée.

var questionActuelle = 1;


// ------------------------------------------------------------
// 2. Affichage des questions
// ------------------------------------------------------------

// Afficher uniquement le fieldset correspondant à la question actuelle.

function afficherQuestion() {
    for (var i = 1; i <= 12; i++) {
        if (i == questionActuelle) {
            document.getElementById("question" + i).style.display = "";
        } else {
            document.getElementById("question" + i).style.display = "none";
        }
    }

    document.getElementById("numero-question").textContent =
        "Question " + questionActuelle + " / 12";
    

    /*Si nous sommes dans la première question, on masque le bouton Précédent.*/
    if (questionActuelle == 1) {
        document.getElementById("precedent").style.display = "none";
    } else {
        document.getElementById("precedent").style.display = "";
    }

    /*Si nous sommes dans la dernière question, on masque Suivant et on affiche Terminer.*/
    if (questionActuelle == 12) {
        document.getElementById("suivant").style.display = "none";
        document.getElementById("terminer").style.display = "";
    } else {
        document.getElementById("suivant").style.display = "";
        document.getElementById("terminer").style.display = "none";
    }
}


// ------------------------------------------------------------
// 3. Vérification des réponses
// ------------------------------------------------------------

// Vérifie si l'une des trois réponses de la question est cochée.

function questionRepondue(numero) {
    if (document.getElementById("q" + numero + "a").checked == true ||
        document.getElementById("q" + numero + "b").checked == true ||
        document.getElementById("q" + numero + "c").checked == true) {
        return true;
    } else {
        return false;
    }
}


// ------------------------------------------------------------
// 4. Barre de progression
// ------------------------------------------------------------

// Compter les questions répondues et représenter le pourcentage par une largeur.
//Pour chaque question, on appelle la fonction questionRepondue(i). Si elle renvoie true, le compteur augmente de 1.

function actualiserProgression() {
    var nombre = 0;

    for (var i = 1; i <= 12; i++) {
        if (questionRepondue(i) == true) {
            nombre = nombre + 1;
        }
    }
    //Afficher le nombre de réponses
    document.getElementById("progression-texte").textContent =
        nombre + " / 12 réponses";
    //Modifier la barre de progression
    document.getElementById("barre-reponses").style.width =
        (nombre * 100 / 12) + "%";
}


// ------------------------------------------------------------
// 5. Initialisation du quiz
// ------------------------------------------------------------

function initialiserQuiz() {
    questionActuelle = 1;
    document.getElementById("carte-quiz").style.display = "";
    document.getElementById("resultat-quiz").style.display = "none";
    afficherQuestion();
    actualiserProgression();
}


// ------------------------------------------------------------
// 6. Navigation entre les questions
// ------------------------------------------------------------
//Bouton Suivant
function questionSuivante() {
    if (questionActuelle < 12) {
        questionActuelle = questionActuelle + 1;
        afficherQuestion();
    }
}

//Bouton Précédent
function questionPrecedente() {
    if (questionActuelle > 1) {
        questionActuelle = questionActuelle - 1;
        afficherQuestion();
    }
}


// ------------------------------------------------------------
// 7. Correction du quiz et calcul de la note
// ------------------------------------------------------------

// Calcul de la note et affichage des explications pour chaque réponse.

function corrigerQuiz() {
    //Stocker les bonnes réponses
    var bonnes = ["b", "a", "c", "b", "a", "c", "b", "a", "c", "a", "b", "c"];
    //Stocker les explications
    //&lt; et &gt; permettent d'afficher les signes < et >
    var corrections = [
        "HTML organise le contenu d’une page.",
        "&lt;!DOCTYPE html&gt; indique HTML5.",
        "&lt;nav&gt; représente un menu de navigation.",
        "src donne le chemin de l’image.",
        "&lt;ol&gt; crée une liste ordonnée.",
        "&lt;strong&gt; indique l’importance du texte.",
        "CSS gère l’apparence de la page.",
        "Le point sélectionne une classe.",
        "color change la couleur du texte.",
        "padding ajoute de l’espace intérieur.",
        "getElementById recherche un élément par son identifiant.",
        "checked vaut true si le bouton est sélectionné."
    ];

    var note = 0;
    var liste = "<h3>Correction détaillée</h3><ol>";

    //Parcourir les bonnes réponses
    for (var i = 0; i < 12; i++) {
        var numero = i + 1;
        /***  rechercher dans la page HTML le bouton radio correspondant à la bonne réponse. */
        var reponse = document.getElementById("q" + numero + bonnes[i]);
        var etat;

        if (reponse.checked == true) {
            note = note + 1;
            etat = "Correct";
        /* On appelle alors questionRepondue(numero) pour vérifier s'il a sélectionné une autre réponse.  Si oui, la réponse est incorrecte.*/
        } else if (questionRepondue(numero) == true) {
            etat = "À revoir";
        } else {
            etat = "Sans réponse";
        }

        liste = liste + "<li><strong>" + etat + " :</strong> " +
            corrections[i] + "</li>";
    }

    liste = liste + "</ol>";
    document.getElementById("note").textContent = "Votre note : " + note + " / 12";
    document.getElementById("correction").innerHTML = liste;

    if (note >= 10) {
        document.getElementById("message-score").textContent = "Excellent travail !";
    } else if (note >= 6) {
        document.getElementById("message-score").textContent = "Bon début, continuez !";
    } else {
        document.getElementById("message-score").textContent = "Vous pouvez progresser !";
    }

    document.getElementById("carte-quiz").style.display = "none";
    document.getElementById("resultat-quiz").style.display = "";
}


// ------------------------------------------------------------
// 8. Modification des réponses
// ------------------------------------------------------------

// Revenir au questionnaire sans perdre les réponses.

function modifierQuiz() {
    document.getElementById("resultat-quiz").style.display = "none";
    document.getElementById("carte-quiz").style.display = "";
    afficherQuestion();
    actualiserProgression();
}


// ------------------------------------------------------------
// 9. Réinitialisation du quiz
// ------------------------------------------------------------

// Effacer les cases cochées et remettre le quiz à la première question.

function effacerQuiz() {
    for (var i = 1; i <= 12; i++) {
        document.getElementById("q" + i + "a").checked = false;
        document.getElementById("q" + i + "b").checked = false;
        document.getElementById("q" + i + "c").checked = false;
    }

    document.getElementById("correction").innerHTML = "";
    document.getElementById("note").textContent = "";
    initialiserQuiz();
}


function recommencerQuiz() {
    effacerQuiz();
}