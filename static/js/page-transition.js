document.addEventListener("DOMContentLoaded", () => {
    // Fade out effect on link click
    document.querySelectorAll("a").forEach(link => {
        if (link.hostname === window.location.hostname) {  // internal links only
            link.addEventListener("click", (e) => {
                // Ignore links that open in new tab
                if (link.target === "_blank") return;

                e.preventDefault();
                document.body.classList.add("fade-out");

                setTimeout(() => {
                    window.location.href = link.href;
                }, 400); // match CSS transition duration
            });
        }
    });
});
