document.querySelectorAll(".boss-toggle").forEach((button) => {
    const list = button.nextElementSibling;

    if (!(list instanceof HTMLUListElement)) {
        throw new Error("Each boss toggle must be followed by its unordered list.");
    }

    button.addEventListener("click", () => {
        const expanded = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!expanded));
        list.setAttribute("aria-hidden", String(expanded));
        list.hidden = expanded;
    });
});
