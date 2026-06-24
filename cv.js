

const btnTheme = document.getElementById('theme-toggle');

// Au chargement de la page, on vérifie si l'utilisateur avait choisi le mode sombre
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    btnTheme.textContent = '☀️';
}

// Au clic sur le bouton
btnTheme.addEventListener('click', function () {
    document.body.classList.toggle('dark'); // ajoute ou enlève la classe "dark"

    // On change l'icône du bouton
    if (document.body.classList.contains('dark')) {
        btnTheme.textContent = '☀️';
        localStorage.setItem('theme', 'dark'); // on sauvegarde le choix
    } else {
        btnTheme.textContent = '🌙';
        localStorage.setItem('theme', 'light'); // on sauvegarde le choix
    }
});


/* 
   PARTIE 2 : MENU HAMBURGER (mobile)
   - Au clic sur le hamburger, le menu s'ouvre/ferme
   - Smooth scroll quand on clique sur un lien
 */

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

// Au clic sur le bouton hamburger
hamburger.addEventListener('click', function () {
    navMenu.classList.toggle('open'); // ajoute ou enlève la classe "open"
});

// Fermer le menu quand on clique sur un lien
const liensNav = document.querySelectorAll('#nav-menu a');
liensNav.forEach(function (lien) {
    lien.addEventListener('click', function () {
        navMenu.classList.remove('open'); // ferme le menu

        // Smooth scroll : défilement fluide vers la section
        const cible = document.querySelector(lien.getAttribute('href'));
        if (cible) {
            cible.scrollIntoView({ behavior: 'smooth' });
        }
    });
});


/*
   PARTIE 3 : ANIMATION DES BARRES DE COMPÉTENCES
   - On utilise IntersectionObserver
   - Quand une barre devient visible à l'écran,
     on lui applique la largeur stockée dans data-niveau
 */

const barres = document.querySelectorAll('.barre');

// IntersectionObserver : surveille quand les barres apparaissent à l'écran
const observateur = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
            // La barre est visible : on l'anime
            const barre = entree.target;
            const niveau = barre.getAttribute('data-niveau'); // ex: "85"
            barre.style.width = niveau + '%'; // on applique la largeur
        }
    });
});

// On observe chaque barre
barres.forEach(function (barre) {
    observateur.observe(barre);
});


/* 
   PARTIE 4 : FORMULAIRE DE CONTACT AVEC VALIDATION
   - On vérifie que les champs ne sont pas vides
   - On vérifie que l'email est valide
*/

const btnEnvoyer = document.getElementById('btn-envoyer');

btnEnvoyer.addEventListener('click', function () {

    // Récupérer les valeurs des champs
    const nom = document.getElementById('contact-nom').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    // Récupérer les zones d'erreur
    const erreurNom = document.getElementById('erreur-nom');
    const erreurEmail = document.getElementById('erreur-email');
    const erreurMessage = document.getElementById('erreur-message');
    const succesMessage = document.getElementById('succes-message');

    // Réinitialiser les messages d'erreur
    erreurNom.textContent = '';
    erreurEmail.textContent = '';
    erreurMessage.textContent = '';
    succesMessage.textContent = '';

    // Variable pour suivre si le formulaire est valide
    let valide = true;

    // Vérification du nom
    if (nom === '') {
        erreurNom.textContent = 'Veuillez entrer votre nom.';
        valide = false;
    }

    // Vérification de l'email
    if (email === '') {
        erreurEmail.textContent = 'Veuillez entrer votre email.';
        valide = false;
    } else if (!email.includes('@') || !email.includes('.')) {
        // Vérification simple du format email
        erreurEmail.textContent = 'Veuillez entrer un email valide.';
        valide = false;
    }

    // Vérification du message
    if (message === '') {
        erreurMessage.textContent = 'Veuillez entrer un message.';
        valide = false;
    }

    // Si tout est valide, on affiche le message de succès
    if (valide) {
        succesMessage.textContent = '✅ Message envoyé avec succès !';

        // Vider les champs après envoi
        document.getElementById('contact-nom').value = '';
        document.getElementById('contact-email').value = '';
        document.getElementById('contact-message').value = '';
    }
});


/* 
   PARTIE 5 : BOUTON RETOUR EN HAUT
   - Le bouton apparaît quand on scrolle vers le bas
   - Au clic, on remonte en haut de la page
 */

const btnRetour = document.getElementById('back-to-top');

// Surveiller le scroll de la page
window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
        // On a scrollé plus de 300px : on affiche le bouton
        btnRetour.style.display = 'block';
    } else {
        // On est en haut : on cache le bouton
        btnRetour.style.display = 'none';
    }
});

// Au clic sur le bouton, remonter en haut
btnRetour.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
