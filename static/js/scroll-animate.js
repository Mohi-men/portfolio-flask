// Observe elements and animate when visible
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("animate");
        }
    });
}, { threshold: 0.1 });

document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll(
        "section, .job, .project, .edu, .certificate, .achievement, .research-interests"
    );
    elements.forEach(el => observer.observe(el));
});
