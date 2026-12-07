document.addEventListener("DOMContentLoaded", () => {
    const printButton = document.querySelector("#print-cv");
    const yearElement = document.querySelector("#current-year");

    if (printButton) {
        printButton.addEventListener("click", () => {
            window.print();
        });
    }

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const target = document.querySelector(link.getAttribute("href"));

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    const navigationLinks = document.querySelectorAll('nav a[href^="#"]');
    const sections = document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window && navigationLinks.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    navigationLinks.forEach((link) => {
                        link.removeAttribute("aria-current");
                    });

                    const activeLink = document.querySelector(
                        `nav a[href="#${entry.target.id}"]`
                    );

                    if (activeLink) {
                        activeLink.setAttribute("aria-current", "page");
                    }
                }
            });
        }, {
            rootMargin: "-20% 0px -65% 0px"
        });

        sections.forEach((section) => observer.observe(section));
    }
});
