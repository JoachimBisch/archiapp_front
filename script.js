// API Configuration
const API_CONFIG = {
  baseUrl: localStorage.getItem('apiUrl') || 'http://localhost:8080'
};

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

// Messages are now fetched from the API backend (see loadMessagesFromApi function)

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
            feedback.style.color = "red";
        }
        messageInput.focus();
        return false;
    }

    // Show loading feedback
    if (feedback) {
        feedback.textContent = "Envoi du message en cours...";
        feedback.style.color = "blue";
    }

    // POST message to the API
    fetch(API_CONFIG.baseUrl + '/msg/post', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            msg: msg,
            pseudo: pseudo
        })
    })
    .then(function(response) {
        if (!response.ok) {
            throw new Error('HTTP error, status = ' + response.status);
        }
        return response.json();
    })
    .then(function(data) {
        // Success: clear form and reload messages
        messageInput.value = "";
        if (pseudoInput) {
            pseudoInput.value = "";
        }
        
        if (feedback) {
            feedback.textContent = "Message envoyé avec succès !";
            feedback.style.color = "green";
        }
        
        // Reload messages from API to show the new message
        loadMessagesFromApi();
        
        messageInput.focus();
        return true;
    })
    .catch(function(error) {
        console.error("Erreur lors de l'envoi du message:", error);
        if (feedback) {
            feedback.textContent = "Erreur : Impossible d'envoyer le message. Vérifiez votre connexion et l'adresse du microservice.";
            feedback.style.color = "red";
        }
        messageInput.focus();
        return false;
    });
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

function loadMessagesFromApi() {
    const feedback = document.getElementById("form-feedback");
    
    fetch(API_CONFIG.baseUrl + '/msg/getAll')
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            // Ensure data is an array
            if (Array.isArray(data)) {
                update(data);
                if (feedback) {
                    feedback.textContent = "";
                }
            } else {
                throw new Error("Invalid response format");
            }
        })
        .catch(function(error) {
            console.error("Erreur lors du chargement des messages:", error);
            if (feedback) {
                feedback.textContent = "Erreur : Impossible de charger les messages. Vérifiez l'adresse du microservice.";
                feedback.style.color = "red";
            }
            // Still show empty list instead of hardcoded fallback
            update([]);
        });
}

function updateApiUrl(newUrl) {
    if (newUrl && newUrl.trim()) {
        // Remove trailing slash if present
        const cleanUrl = newUrl.trim().replace(/\/$/, '');
        API_CONFIG.baseUrl = cleanUrl;
        localStorage.setItem('apiUrl', cleanUrl);
        
        // Reload messages from new API
        loadMessagesFromApi();
    }
}

function initializeApiUrlInput() {
    const apiUrlInput = document.getElementById("api-url");
    const saveApiButton = document.getElementById("btn-save-api");
    
    if (apiUrlInput) {
        // Set current value from localStorage
        apiUrlInput.value = API_CONFIG.baseUrl;
        
        // Save on button click
        if (saveApiButton) {
            saveApiButton.addEventListener("click", function() {
                updateApiUrl(apiUrlInput.value);
            });
        }
        
        // Also save on Enter key in the input field
        apiUrlInput.addEventListener("keypress", function(event) {
            if (event.key === "Enter") {
                updateApiUrl(apiUrlInput.value);
            }
        });
    }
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
            loadMessagesFromApi();
        });
    }

    if (themeButton) {
        themeButton.addEventListener("click", toggleTheme);
    }

    initTheme();
    initializeApiUrlInput();
    // Load messages from API on page load
    loadMessagesFromApi();
});
