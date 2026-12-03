document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("productGrid");
    const cards = Array.from(grid.querySelectorAll(".product_card"));
    const noMsg = document.getElementById("no_products_message");
    const resultText = document.getElementById("resultText");
    const chipsBox = document.getElementById("chips");

    const headerSearchForm = document.getElementById("searchForm");
    const headerSearch = document.querySelector('#searchForm input[name="search"]');
    const sidebarSearch = document.getElementById("sidebarSearch");
    const sortSelect = document.getElementById("sortSelect");
    const availableOnly = document.getElementById("availableOnly");
    const categoryBoxes = Array.from(document.querySelectorAll('input[name="category"]'));
    const subBoxes = Array.from(document.querySelectorAll('input[name="subcategory"]'));
    const periodBoxes = Array.from(document.querySelectorAll('input[name="period"]'));
    const sidebar = document.getElementById("sidebar");
    const toggleBtn = document.getElementById("filtersToggle");

    const PAGE_SIZE = 6; // products per page
    const pagination = document.getElementById("pagination");
    let page = 1;

    cards.forEach((card, i) => (card.dataset.order = i));
    const totalEl = document.getElementById("totalCount");
    if (totalEl) totalEl.textContent = cards.length;

    // Subcategory counts
    subBoxes.forEach((box) => {
        const count = cards.filter((c) => c.dataset.subcategory === box.value).length;
        box.closest(".check_row").querySelector("em").textContent = count;
    });

    const checked = (boxes) => boxes.filter((b) => b.checked).map((b) => b.value);
    const periodLabel = { day: "Per day", week: "Per week", month: "Per month" };

    /* ---------- Category accordion ---------- */
    function setOpen(group, open) {
        const btn = group.querySelector(".cat_toggle");
        btn.setAttribute("aria-expanded", String(open));
        group.querySelector(".sub_list").hidden = !open;
    }

    document.querySelectorAll(".cat_toggle").forEach((btn) => {
        btn.addEventListener("click", () => {
            const group = btn.closest(".cat_group");
            setOpen(group, btn.getAttribute("aria-expanded") !== "true");
        });
    });

    // "All Electronics" and individual subcategories exclude each other
    categoryBoxes.forEach((box) => {
        box.addEventListener("change", () => {
            if (box.checked) {
                subBoxes.filter((s) => s.dataset.parent === box.value).forEach((s) => (s.checked = false));
            }
            render();
        });
    });

    subBoxes.forEach((box) => {
        box.addEventListener("change", () => {
            if (box.checked) {
                categoryBoxes.filter((c) => c.value === box.dataset.parent).forEach((c) => (c.checked = false));
            }
            render();
        });
    });

    /* ---------- Render ---------- */
    // Any filter/sort change goes back to page 1
    function render() {
        page = 1;
        update();
    }

    function update() {
        const query = sidebarSearch.value.trim().toLowerCase();
        const categories = checked(categoryBoxes);
        const subs = checked(subBoxes);
        const periods = checked(periodBoxes);
        const onlyAvailable = availableOnly.checked;

        const visible = cards.filter((card) => {
            const text = (card.dataset.name + " " + card.dataset.keywords + " " + card.dataset.category).toLowerCase();
            if (query && !text.includes(query)) return false;
            if (categories.length || subs.length) {
                const ok =
                    categories.includes(card.dataset.category) ||
                    subs.includes(card.dataset.subcategory);
                if (!ok) return false;
            }
            if (periods.length && !periods.includes(card.dataset.period)) return false;
            if (onlyAvailable && card.dataset.available !== "true") return false;
            return true;
        });

        const sorters = {
            recommended: (a, b) => a.dataset.order - b.dataset.order,
            "name-asc": (a, b) => a.dataset.name.localeCompare(b.dataset.name),
            "name-desc": (a, b) => b.dataset.name.localeCompare(a.dataset.name),
            "price-asc": (a, b) => a.dataset.daily - b.dataset.daily,
            "price-desc": (a, b) => b.dataset.daily - a.dataset.daily,
        };
        visible.sort(sorters[sortSelect.value]);

        const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
        page = Math.min(page, totalPages);
        const start = (page - 1) * PAGE_SIZE;
        const pageItems = visible.slice(start, start + PAGE_SIZE);

        cards.forEach((card) => (card.hidden = true));
        pageItems.forEach((card) => {
            card.hidden = false;
            grid.appendChild(card);
        });

        noMsg.hidden = visible.length !== 0;
        resultText.textContent = visible.length
            ? `Showing ${start + 1}–${start + pageItems.length} of ${visible.length}`
            : "No items found";

        renderPagination(totalPages);

        renderChips(query, categories, subs, periods, onlyAvailable);
    }

    function renderPagination(totalPages) {
        pagination.innerHTML = "";
        pagination.hidden = totalPages <= 1;
        if (totalPages <= 1) return;

        const addBtn = (label, target, { active = false, disabled = false, nav = false } = {}) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "page_btn" + (active ? " active" : "") + (nav ? " nav_btn" : "");
            btn.textContent = label;
            btn.disabled = disabled;
            if (active) btn.setAttribute("aria-current", "page");
            else if (!nav) btn.setAttribute("aria-label", `Page ${label}`);
            btn.addEventListener("click", () => {
                page = target;
                update();
                document.querySelector(".result_bar").scrollIntoView({ behavior: "smooth", block: "start" });
            });
            pagination.appendChild(btn);
        };

        const addDots = () => {
            const dots = document.createElement("span");
            dots.className = "page_dots";
            dots.textContent = "…";
            pagination.appendChild(dots);
        };

        addBtn("Prev", page - 1, { disabled: page === 1, nav: true });

        // First, last and the pages around the current one
        let last = 0;
        for (let p = 1; p <= totalPages; p++) {
            if (p === 1 || p === totalPages || Math.abs(p - page) <= 1) {
                if (p - last > 1) addDots();
                addBtn(String(p), p, { active: p === page });
                last = p;
            }
        }

        addBtn("Next", page + 1, { disabled: page === totalPages, nav: true });
    }

    function renderChips(query, categories, subs, periods, onlyAvailable) {
        chipsBox.innerHTML = "";

        const addChip = (label, onRemove) => {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "chip";
            chip.setAttribute("aria-label", `Remove filter ${label}`);
            chip.innerHTML = `${label} <span aria-hidden="true">×</span>`;
            chip.addEventListener("click", () => {
                onRemove();
                render();
            });
            chipsBox.appendChild(chip);
        };

        if (query) {
            addChip(`“${sidebarSearch.value.trim()}”`, () => {
                sidebarSearch.value = "";
                headerSearch.value = "";
            });
        }
        categories.forEach((value) =>
            addChip(`All ${value}`, () => categoryBoxes.forEach((b) => b.value === value && (b.checked = false)))
        );
        subs.forEach((value) =>
            addChip(value, () => subBoxes.forEach((b) => b.value === value && (b.checked = false)))
        );
        periods.forEach((value) =>
            addChip(periodLabel[value], () => periodBoxes.forEach((b) => b.value === value && (b.checked = false)))
        );
        if (onlyAvailable) {
            addChip("Available only", () => (availableOnly.checked = false));
        }
    }

    function resetAll() {
        sidebarSearch.value = "";
        headerSearch.value = "";
        sortSelect.value = "recommended";
        availableOnly.checked = false;
        [...categoryBoxes, ...subBoxes, ...periodBoxes].forEach((b) => (b.checked = false));
        document.querySelectorAll(".cat_group").forEach((g) => setOpen(g, false));
        render();
    }

    /* ---------- Search (header + sidebar in sync) ---------- */
    headerSearchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        sidebarSearch.value = headerSearch.value;
        render();
    });
    headerSearch.addEventListener("input", () => {
        sidebarSearch.value = headerSearch.value;
        render();
    });
    sidebarSearch.addEventListener("input", () => {
        headerSearch.value = sidebarSearch.value;
        render();
    });

    sortSelect.addEventListener("change", render);
    availableOnly.addEventListener("change", render);
    periodBoxes.forEach((b) => b.addEventListener("change", render));

    /* ---------- Buttons ---------- */
    document.getElementById("clearAll").addEventListener("click", resetAll);
    document.getElementById("resetFilters").addEventListener("click", resetAll);
    document.getElementById("applyFilters").addEventListener("click", () => {
        render();
        sidebar.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
        grid.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    toggleBtn.addEventListener("click", () => {
        const open = sidebar.classList.toggle("open");
        toggleBtn.setAttribute("aria-expanded", String(open));
    });

    /* ---------- Grid size + wishlist hearts ---------- */
    document.querySelectorAll(".view_btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".view_btn").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            grid.classList.toggle("cols-2", btn.dataset.cols === "2");
        });
    });

    grid.addEventListener("click", (e) => {
        const heart = e.target.closest(".card_wish");
        if (!heart) return;
        heart.setAttribute("aria-pressed", String(heart.getAttribute("aria-pressed") !== "true"));
    });

    render();
});