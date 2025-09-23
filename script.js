document.addEventListener("DOMContentLoaded", function(){ 
    const dropZone = document.getElementById("drop-zone");
    const fileInput = document.getElementById("file-input");
    const uploadFile = document.getElementById("upload-file");
    const erreurFile = document.getElementById("erreur-file");
    const emailInput = document.getElementById("email-input");
    const erreurEmail = document.getElementById("erreur-email");
    const formPage = document.getElementById("form");
    const ticketPage = document.getElementById("ticket");
    const bouton = document.getElementById("btn");
    
    // Éléments du ticket
    const ticketName = document.getElementById("ticket-name");
    const ticketEmail = document.getElementById("ticket-email");
    const ticketFullname = document.getElementById("ticket-fullname");
    const ticketUsername = document.getElementById("ticket-username");
    const ticketAvatar = document.getElementById("ticket-avatar");

    formPage.classList.remove("hide");
    ticketPage.classList.add("hide");
    uploadFile.classList.remove("hide");
    erreurFile.classList.add("hide");
    erreurEmail.classList.add("hide");

    let selectedFile = null;
    let imageUrl = null;

    // Empêcher le comportement par défaut
    ["dragenter", "dragover", "dragleave", "drop"].forEach(eventName => {
        dropZone.addEventListener(eventName, e => e.preventDefault());
        document.body.addEventListener(eventName, e => e.preventDefault());
    });

    // Effet visuel drag & drop
    dropZone.addEventListener("dragenter", () => dropZone.classList.add("dragover"));
    dropZone.addEventListener("dragover", () => dropZone.classList.add("dragover"));
    dropZone.addEventListener("dragleave", () => dropZone.classList.remove("dragover"));
    dropZone.addEventListener("drop", () => dropZone.classList.remove("dragover"));

    // Gestion du drop
    dropZone.addEventListener("drop", e => {
        const files = e.dataTransfer.files;
        handleFiles(files);
    });

    // Gestion du click sur la zoneDrop
    dropZone.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", e => handleFiles(e.target.files));

    // Fonction de traitement des fichiers
    function handleFiles(files){
        if(!files || files.length === 0) return;
            
        const file = files[0];
        
        if(!["image/jpeg", "image/png"].includes(file.type)){
            showError("Format non supporté. Utilisez JPG ou PNG.");
            return;
        }
        
        if(file.size > 500 * 1024){
            showError("Fichier trop volumineux. Max: 500KB.");
            return;
        }

        selectedFile = file;
        
        // Créer une URL pour l'image
        if (imageUrl) {
            URL.revokeObjectURL(imageUrl);
        }
        imageUrl = URL.createObjectURL(file);
        
        // Afficher l'image dans la drop zone au lieu du texte
        dropZone.innerHTML = `
            <img src="${imageUrl}" alt="Preview" style="max-width: 50px; max-height: 50px; border-radius: 5px;">
            <div>${file.name}</div>
        `;
        
        uploadFile.classList.remove("hide");
        erreurFile.classList.add("hide");
    }

    function showError(message) {
        uploadFile.classList.add("hide");
        erreurFile.classList.remove("hide");
        erreurFile.innerHTML = `<img src="./assets/images/icon-info.svg" alt="info"> ${message}`;
    }

    // Validation au click du bouton submit
    bouton.addEventListener("click", () => {
        let valid = true;
        
        // Validation email
        if (!validateEmail(emailInput.value.trim())) {
            erreurEmail.classList.remove("hide");
            valid = false;
        } else {
            erreurEmail.classList.add("hide");
        }
        
        // Validation fichier
        if (!selectedFile) {
            showError("Veuillez sélectionner une image.");
            valid = false;
        }
        
        if(valid) {
            // Mettre à jour les informations du ticket
            updateTicketInfo();
            formPage.classList.add("hide");
            ticketPage.classList.remove("hide");
        } 
    });

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function updateTicketInfo() {
        // Mettre à jour l'avatar du ticket
        if (imageUrl) {
            ticketAvatar.src = imageUrl;
        }
        
        // Mettre à jour les autres informations
        const nomInput = document.getElementById("nom-input");
        const usernameInput = document.getElementById("username-input");
        
        ticketName.textContent = nomInput.value || "Utilisateur";
        ticketFullname.textContent = nomInput.value || "Utilisateur";
        ticketEmail.textContent = emailInput.value || "example@email.com";
        ticketUsername.textContent = usernameInput.value || "@username";
    }
});