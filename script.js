
document.addEventListener("DOMContentLoaded", () => {

    /* CONTACT FORM ANIMATION */

    const emailToggle = document.getElementById("email-toggle");
    const contactForm = document.getElementById("contact-form");
    const formWrapper = document.getElementById("contact-form-wrapper");

    if (emailToggle && contactForm && formWrapper) {

        let formOpen = false;
        let animationTimer;
        let scrollTimer;

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        function scrollToFormEnd() {

            if (!formOpen) return;

            const rect = formWrapper.getBoundingClientRect();

            const targetPosition =
                window.scrollY +
                rect.bottom -
                window.innerHeight +
                30;

            window.scrollTo({
                top: Math.max(0, targetPosition),
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });
        }

        emailToggle.addEventListener("click", (event) => {

            event.preventDefault();

            clearTimeout(animationTimer);
            clearTimeout(scrollTimer);

            if (!formOpen) {

                formOpen = true;

                formWrapper.hidden = false;
                formWrapper.inert = false;

                formWrapper.classList.remove("closing");

                // اجازه می‌دهیم مرورگر حالت اولیه را اعمال کند
                requestAnimationFrame(() => {

                    if (!formOpen) return;

                    formWrapper.classList.add("open");

                });

                emailToggle.setAttribute("aria-expanded", "true");

                // اسکرول پس از کامل شدن باز شدن فرم
                scrollTimer = setTimeout(() => {

                    if (!formOpen) return;

                    requestAnimationFrame(() => {
                        scrollToFormEnd();
                    });

                }, prefersReducedMotion ? 50 : 550);

            } else {

                formOpen = false;

                emailToggle.setAttribute("aria-expanded", "false");

                formWrapper.classList.remove("open");
                formWrapper.classList.add("closing");

                formWrapper.inert = true;

                animationTimer = setTimeout(() => {

                    formWrapper.hidden = true;
                    formWrapper.classList.remove("closing");

                }, prefersReducedMotion ? 0 : 250);
            }
        });
    }


    /* FORM SUBMISSION */

    const sendButton = document.getElementById("send-button");
    const formStatus = document.getElementById("form-status");

    if (contactForm && sendButton && formStatus) {

        contactForm.addEventListener("submit", async (event) => {

            event.preventDefault();

            sendButton.disabled = true;
            sendButton.textContent = "Sending...";
            formStatus.textContent = "";

            try {

                const response = await fetch(contactForm.action, {
                    method: "POST",
                    body: new FormData(contactForm),
                    headers: {
                        Accept: "application/json"
                    }
                });

                if (response.ok) {

                    formStatus.textContent =
                        "Message sent successfully.";

                    contactForm.reset();

                } else {

                    formStatus.textContent =
                        "Something went wrong. Please try again.";
                }

            } catch (error) {

                formStatus.textContent =
                    "Connection error. Please try again.";
            }

            sendButton.disabled = false;
            sendButton.textContent = "Send Message ↗";
        });
    }


    /* GREEN MOUSE GLOW */

    const canUseMouse = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (canUseMouse) {

        const mouseGlow = document.createElement("div");

        mouseGlow.className = "mouse-glow";
        document.body.appendChild(mouseGlow);

        window.addEventListener("pointermove", (event) => {

            mouseGlow.style.left = `${event.clientX}px`;
            mouseGlow.style.top = `${event.clientY}px`;

            mouseGlow.classList.add("visible");
        });

        document.addEventListener("mouseleave", () => {
            mouseGlow.classList.remove("visible");
        });

        document.addEventListener("mouseenter", () => {
            mouseGlow.classList.add("visible");
        });
    }

});
