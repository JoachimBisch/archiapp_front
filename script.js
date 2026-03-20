function fact(n) {
    if (!Number.isInteger(n) || n < 0) {
        return null;
    }

    let resultat = 1;
    for (let i = 2; i <= n; i += 1) {
        resultat *= i;
    }
    return resultat;
}

function applique(f, tab) {
    const resultat = [];

    for (let i = 0; i < tab.length; i += 1) {
        resultat.push(f(tab[i]));
    }

    return resultat;
}

console.log("Factorielle de 6:", fact(6));
console.log("applique(fact, [1,2,3,4,5,6]):", applique(fact, [1, 2, 3, 4, 5, 6]));
console.log(
    "applique(function(n){ return n+1; }, [1,2,3,4,5,6]):",
    applique(function (n) { return n + 1; }, [1, 2, 3, 4, 5, 6])
);

var msgs = [
    { msg: "Hello World", pseudo: "Ada", date: "2026-03-06T08:00:00Z" },
    { msg: "Blah Blah", pseudo: "Linus", date: "2026-03-06T08:15:00Z" },
    { msg: "I love cats", pseudo: "Grace", date: "2026-03-06T08:30:00Z" }
];

function formatDate(dateValue) {
    if (!dateValue) {
        return "Date inconnue";
    }

    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) {
        return String(dateValue);
    }

    return date.toLocaleString("fr-FR");
}

function update(tab) {
    const list = document.getElementById("messages");
    if (!list) {
        return;
    }

    list.innerHTML = "";

    for (let i = 0; i < tab.length; i += 1) {
        const item = tab[i];
        const li = document.createElement("li");

        const pseudo = item.pseudo || "Anonyme";
        const msg = item.msg || "";
        const date = formatDate(item.date);

        const pseudoNode = document.createElement("strong");
        pseudoNode.textContent = pseudo;

        const sepNode = document.createTextNode(" · ");

        const dateNode = document.createElement("em");
        dateNode.textContent = date;

        const breakNode = document.createElement("br");

        const msgNode = document.createTextNode(msg);

        li.appendChild(pseudoNode);
        li.appendChild(sepNode);
        li.appendChild(dateNode);
        li.appendChild(breakNode);
        li.appendChild(msgNode);
        list.appendChild(li);
    }
}

function ajouterMessageDepuisFormulaire() {
    const pseudoInput = document.getElementById("pseudo");
    const messageInput = document.getElementById("nouveau-message");
    const feedback = document.getElementById("form-feedback");

    if (!messageInput) {
        return;
    }

    const pseudo = pseudoInput && pseudoInput.value.trim() ? pseudoInput.value.trim() : "Anonyme";
    const msg = messageInput.value.trim();

    if (!msg) {
        if (feedback) {
            feedback.textContent = "Veuillez écrire un message avant d'envoyer.";
        }
        messageInput.focus();
        return false;
    }

    msgs.push({
        msg: msg,
        pseudo: pseudo,
        date: new Date().toISOString()
    });

    messageInput.value = "";
    if (feedback) {
        feedback.textContent = "Message envoyé avec succès.";
    }
    update(msgs);
    messageInput.focus();

    return true;
}

function appliquerTheme(theme) {
    const darkModeActive = theme === "dark";
    document.body.classList.toggle("dark-mode", darkModeActive);

    const toggleButton = document.getElementById("btn-toggle-theme");
    if (toggleButton) {
        toggleButton.textContent = darkModeActive ? "Passer en mode clair" : "Passer en mode sombre";
    }
}

function initTheme() {
    const storedTheme = localStorage.getItem("theme");
    const currentTheme = storedTheme === "dark" ? "dark" : "light";
    appliquerTheme(currentTheme);
}

function toggleTheme() {
    const isDark = document.body.classList.contains("dark-mode");
    const nextTheme = isDark ? "light" : "dark";
    localStorage.setItem("theme", nextTheme);
    appliquerTheme(nextTheme);
}

document.addEventListener("DOMContentLoaded", function () {
    const formMessage = document.getElementById("form-message");
    const updateButton = document.getElementById("btn-update");
    const themeButton = document.getElementById("btn-toggle-theme");

    if (formMessage) {
        formMessage.addEventListener("submit", function (event) {
            event.preventDefault();
            ajouterMessageDepuisFormulaire();
        });
    }

    if (updateButton) {
        updateButton.addEventListener("click", function () {
            update(msgs);
        });
    }

    if (themeButton) {
        themeButton.addEventListener("click", toggleTheme);
    }

    initTheme();
    update(msgs);
});
