// contact.js
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        // Honeypot check (bots fill this field)
        const honeypot = contactForm.querySelector('input[name="_gotcha"]');
        if (honeypot && honeypot.value.trim() !== "") {
            // probable bot — stop silently
            console.warn("Honeypot filled — probable bot. Submission blocked.");
            return;
        }

        // Minimal client-side validation
        const message = contactForm.querySelector('textarea[name="message"]')?.value || "";
        if (message.trim().length < 10) {
            formStatus.textContent = "Le message est trop court (min. 10 caractères).";
            formStatus.className = "form-status error";
            return;
        }

        const button = contactForm.querySelector(".send-btn");
        const formData = new FormData(contactForm);

        button.textContent = "Envoi en cours...";
        button.disabled = true;
        formStatus.textContent = "";
        formStatus.className = "form-status";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                button.textContent = "Message envoyé";
                formStatus.textContent = "Votre message a bien été envoyé.";
                formStatus.className = "form-status success";
                contactForm.reset();

                // small delay then re-enable button
                setTimeout(() => {
                    button.textContent = "Envoyer le message";
                    button.disabled = false;
                }, 2500);
            } else {
                // formspree sometimes returns 422 or other codes
                button.textContent = "Envoyer le message";
                button.disabled = false;
                formStatus.textContent = "Erreur : le message n’a pas été envoyé.";
                formStatus.className = "form-status error";
                console.error("Form submission failed", response.status, await response.text());
            }
        } catch (err) {
            button.textContent = "Envoyer le message";
            button.disabled = false;
            formStatus.textContent = "Erreur de connexion. Réessayez.";
            formStatus.className = "form-status error";
            console.error("Contact form error:", err);
        }
    });
}