// =====================================
// 1. GET HTML ELEMENTS
// =====================================

const clock = document.getElementById("clock");
const date = document.getElementById("date");

const siteName = document.getElementById("siteName");
const siteUrl = document.getElementById("siteUrl");
const siteCategory = document.getElementById("siteCategory");

const addWebsite = document.getElementById("addWebsite");
const websiteContainer = document.getElementById("websiteContainer");
const searchInput = document.getElementById("searchInput");
const themeToggle = document.getElementById("themeToggle");

// =====================================
// 2. WEBSITE DATA
// =====================================

let websites = JSON.parse(localStorage.getItem("websites")) || [];


let categories = JSON.parse(
    localStorage.getItem("categories")
) || [
    "Development",
    "Coding",
    "AI Tools",
    "Career",
    "Data Analytics",
    "College",
    "Daily Use"
];

let showFavoritesOnly = false;
let selectedCategory = "All";
// DRAG AND DROP
let draggedWebsiteId = null;

// =====================================
// 3. CLOCK AND DATE
// =====================================

function updateClock() {
  const now = new Date();

  clock.textContent = now.toLocaleTimeString();

  date.textContent = now.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

updateClock();
setInterval(updateClock, 1000);

// =====================================
// 4. SAVE WEBSITES
// =====================================

function saveWebsites() {
  localStorage.setItem("websites", JSON.stringify(websites));
}

// =====================================
// 5. DISPLAY WEBSITE CARDS
// =====================================

function displayWebsites() {
  websiteContainer.innerHTML = "";

  const searchValue = searchInput.value.toLowerCase();

  const filteredWebsites = websites.filter((site) => {
    const matchesSearch =
      site.name.toLowerCase().includes(searchValue) ||
      site.category.toLowerCase().includes(searchValue);

    const matchesFavorite = !showFavoritesOnly || site.favorite;

    const matchesCategory =
      selectedCategory === "All" || site.category === selectedCategory;

    return matchesSearch && matchesFavorite && matchesCategory;
  });

  if (filteredWebsites.length === 0) {
    websiteContainer.innerHTML = "<p>No websites found.</p>";

    return;
  }

  filteredWebsites.forEach((site) => {
    const card = document.createElement("div");

    card.className = "website-card";



// Enable dragging
card.draggable = true;

// When dragging starts
card.addEventListener("dragstart", () => {

    draggedWebsiteId = site.id;

    card.classList.add("dragging");

});

// Allow dropping
card.addEventListener("dragover", (event) => {

    event.preventDefault();

});

// When a card is dropped
card.addEventListener("drop", (event) => {

    event.preventDefault();

    const targetWebsiteId = site.id;

    if (
        !draggedWebsiteId ||
        draggedWebsiteId === targetWebsiteId
    ) {
        return;
    }

    const fromIndex = websites.findIndex(
        item => item.id === draggedWebsiteId
    );

    const toIndex = websites.findIndex(
        item => item.id === targetWebsiteId
    );

    if (fromIndex === -1 || toIndex === -1) {
        return;
    }

    // Move website in the array
    const [movedWebsite] = websites.splice(fromIndex, 1);

    websites.splice(toIndex, 0, movedWebsite);

    // Save new order
    saveWebsites();

    // Refresh cards
    displayWebsites();


    showToast("Website order updated!");

});

// When dragging ends
card.addEventListener("dragend", () => {

    card.classList.remove("dragging");

    draggedWebsiteId = null;

});


    const title = document.createElement("h3");

    const icon = document.createElement("img");

    icon.src = `https://www.google.com/s2/favicons?domain=${new URL(site.url).hostname}&sz=64`;

    icon.alt = "";

    icon.width = 32;
    icon.height = 32;

    icon.style.borderRadius = "8px";

    title.style.display = "flex";
    title.style.alignItems = "center";
    title.style.gap = "12px";

    title.appendChild(icon);

    const name = document.createElement("span");
    name.textContent = site.name;

    title.appendChild(name);

    const category = document.createElement("p");
    category.textContent = site.category;

    const link = document.createElement("a");
    link.textContent = "Visit Website →";
    link.href = site.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    // TRACK WEBSITE VISITS

link.addEventListener("click", () => {

    const currentWebsite = websites.find(
        item => item.id === site.id
    );

    if (currentWebsite) {

        currentWebsite.visits =
            (currentWebsite.visits || 0) + 1;

        currentWebsite.lastVisited =
            new Date().toISOString();

        saveWebsites();

        updateDashboardStats();

        displayRecentWebsites();

    }

});

    const favoriteButton = document.createElement("button");
    favoriteButton.textContent = site.favorite
      ? "★ Favorite"
      : "☆ Add Favorite";

    favoriteButton.addEventListener("click", () => {
      site.favorite = !site.favorite;

      saveWebsites();
      displayWebsites();
      updateDashboardStats();
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.style.marginLeft = "8px";

    deleteButton.addEventListener("click", () => {
      websites = websites.filter((item) => item.id !== site.id);

      saveWebsites();
      displayWebsites();

      updateDashboardStats();
      displayRecentWebsites();
    });

    card.appendChild(title);
    card.appendChild(category);
    card.appendChild(link);
    card.appendChild(document.createElement("br"));
    card.appendChild(document.createElement("br"));
    card.appendChild(favoriteButton);
    card.appendChild(deleteButton);

    websiteContainer.appendChild(card);
  });
}

// =====================================
// 6. ADD NEW WEBSITE
// =====================================

addWebsite.addEventListener("click", () => {
  const name = siteName.value.trim();
  let url = siteUrl.value.trim();
  const category = siteCategory.value;

  if (!name || !url) {
    alert("Please enter website name and URL.");

    return;
  }

  if (!/^https?:\/\//i.test(url)) {
    url = "https://" + url;
  }

  try {
    const parsedUrl = new URL(url);

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      throw new Error("Invalid protocol");
    }
  } catch {
    alert("Please enter a valid website URL.");
    return;
  }

const newWebsite = {
    id: Date.now().toString(),
    name: name,
    url: url,
    category: category,
    favorite: false,
    visits: 0,
    lastVisited: null
};

  websites.push(newWebsite);

  saveWebsites();

  displayWebsites();

  siteName.value = "";
  siteUrl.value = "";

  showToast("Website added successfully!");
});

// =====================================
// 7. SEARCH WEBSITES
// =====================================

searchInput.addEventListener("input", () => {
  displayWebsites();
});

// =====================================
// 8. CATEGORY FILTER
// =====================================


function createCategoryFilter() {

    const filter = document.createElement("select");

    filter.id = "categoryFilter";

    websiteContainer.parentElement.insertBefore(
        filter,
        websiteContainer
    );

    filter.addEventListener("change", () => {

        selectedCategory = filter.value;

        displayWebsites();

    });

}


createCategoryFilter();

// =====================================
// 9. FAVORITES FILTER
// =====================================

const favoritesButton = document.createElement("button");

favoritesButton.textContent = "★ Show Favorites";

favoritesButton.style.marginBottom = "15px";
favoritesButton.style.marginRight = "10px";

favoritesButton.addEventListener("click", () => {
  showFavoritesOnly = !showFavoritesOnly;

  favoritesButton.textContent = showFavoritesOnly
    ? "Show All Websites"
    : "★ Show Favorites";

  displayWebsites();
});

websiteContainer.parentElement.insertBefore(favoritesButton, websiteContainer);

// =====================================
// 10. DARK / LIGHT MODE
// =====================================

let isDarkMode = localStorage.getItem("theme") !== "light";

function applyTheme() {
  document.body.classList.toggle("light-mode", !isDarkMode);

  themeToggle.textContent = isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode";

  localStorage.setItem("theme", isDarkMode ? "dark" : "light");
}

themeToggle.addEventListener("click", () => {
  isDarkMode = !isDarkMode;

  applyTheme();
});

applyTheme();

// =====================================
// 11. INITIAL DISPLAY
// =====================================

displayWebsites();




// =====================================
// 12. SIDEBAR NAVIGATION
// =====================================

const allNav = document.getElementById("allNav");
const favoriteNav = document.getElementById("favoriteNav");
const addNav = document.getElementById("addNav");

const navigationButtons = [
    allNav,
    favoriteNav,
    addNav
];

function activateNavigation(activeButton) {

    navigationButtons.forEach(button => {
        button.classList.remove("active");
    });

    activeButton.classList.add("active");
}


// ALL WEBSITES

allNav.addEventListener("click", () => {

    showFavoritesOnly = false;
    selectedCategory = "All";

    searchInput.value = "";

    document.getElementById("categoryFilter").value = "All";

    const favButton = document.querySelector(
        ".websites-section > button"
    );

    if (favButton) {
        favButton.textContent = "★ Show Favorites";
    }

    activateNavigation(allNav);

    displayWebsites();

});


// FAVORITES

favoriteNav.addEventListener("click", () => {

    showFavoritesOnly = true;

    selectedCategory = "All";

    searchInput.value = "";

    document.getElementById("categoryFilter").value = "All";

    const favButton = document.querySelector(
        ".websites-section > button"
    );

    if (favButton) {
        favButton.textContent = "Show All Websites";
    }

    activateNavigation(favoriteNav);

    displayWebsites();

});


// ADD WEBSITE

addNav.addEventListener("click", () => {

    activateNavigation(addNav);

    document.getElementById("addSection").scrollIntoView({
        behavior: "smooth"
    });

    siteName.focus();

});



// TOAST NOTIFICATION

function showToast(message) {

    const oldToast = document.querySelector(".toast");

    if (oldToast) {
        oldToast.remove();
    }

    const toast = document.createElement("div");

    toast.className = "toast";
    toast.textContent = "✓ " + message;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 2500);

}




// =====================================
// CUSTOM CATEGORY MANAGEMENT
// =====================================

const newCategoryInput = document.getElementById("newCategory");
const addCategoryButton = document.getElementById("addCategory");

function saveCategories() {

    localStorage.setItem(
        "categories",
        JSON.stringify(categories)
    );

}


// UPDATE CATEGORY DROPDOWNS

function updateCategoryDropdowns() {

    const websiteDropdown =
        document.getElementById("siteCategory");

    const filterDropdown =
        document.getElementById("categoryFilter");

    const previousWebsiteCategory = websiteDropdown.value;

    websiteDropdown.innerHTML = "";

    categories.forEach(category => {

        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        websiteDropdown.appendChild(option);

    });

    if (categories.includes(previousWebsiteCategory)) {
        websiteDropdown.value = previousWebsiteCategory;
    }

    filterDropdown.innerHTML = "";

    const allOption = document.createElement("option");

    allOption.value = "All";
    allOption.textContent = "All";

    filterDropdown.appendChild(allOption);

    categories.forEach(category => {

        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        filterDropdown.appendChild(option);

    });

    filterDropdown.value = selectedCategory;

}


// CREATE NEW CATEGORY

addCategoryButton.addEventListener("click", () => {

    const categoryName = newCategoryInput.value.trim();

    if (!categoryName) {

        showToast("Enter a category name!");
        return;

    }

    const exists = categories.some(
        category => category.toLowerCase() === categoryName.toLowerCase()
    );

    if (exists) {

        showToast("Category already exists!");
        return;

    }

    categories.push(categoryName);

    saveCategories();

    updateCategoryDropdowns();

    newCategoryInput.value = "";

    showToast("New category created!");

});


// INITIALIZE CUSTOM CATEGORIES

updateCategoryDropdowns();




// =====================================
// VERSION 4.0 - IMPORT AND EXPORT
// =====================================

const exportBtn = document.getElementById("exportBtn");
const importBtn = document.getElementById("importBtn");
const importFile = document.getElementById("importFile");


// =====================================
// EXPORT BACKUP
// =====================================

exportBtn.addEventListener("click", () => {

    const backupData = {

        appName: "My Daily Hub",

        version: "4.0",

        exportDate: new Date().toISOString(),

        websites: websites,

        categories: categories

    };

    const jsonData = JSON.stringify(
        backupData,
        null,
        4
    );

    const blob = new Blob(
        [jsonData],
        { type: "application/json" }
    );

    const downloadURL = URL.createObjectURL(blob);

    const downloadLink = document.createElement("a");

    downloadLink.href = downloadURL;

    downloadLink.download = "my-daily-hub-backup.json";

    document.body.appendChild(downloadLink);

    downloadLink.click();

    downloadLink.remove();

    URL.revokeObjectURL(downloadURL);

    showToast("Backup downloaded successfully!");

});


// =====================================
// OPEN IMPORT FILE
// =====================================

importBtn.addEventListener("click", () => {

    importFile.click();

});


// =====================================
// IMPORT BACKUP
// =====================================

importFile.addEventListener("change", (event) => {

    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {

        try {

            const backup = JSON.parse(reader.result);

            if (
                !backup ||
                !Array.isArray(backup.websites) ||
                !Array.isArray(backup.categories)
            ) {

                throw new Error("Invalid backup format");

            }

            const validCategories = backup.categories.filter(
                category =>
                    typeof category === "string" &&
                    category.trim() !== ""
            );

            const validWebsites = backup.websites.filter(site => {

                if (
                    !site ||
                    typeof site.name !== "string" ||
                    typeof site.url !== "string" ||
                    typeof site.category !== "string"
                ) {
                    return false;
                }

                try {

                    const parsedURL = new URL(site.url);

                    return (
                        ["http:", "https:"].includes(parsedURL.protocol) &&
                        site.name.trim() !== "" &&
                        validCategories.includes(site.category)
                    );

                } catch {

                    return false;

                }

            }).map(site => ({

    id: String(site.id || Date.now() + Math.random()),

    name: site.name.trim(),

    url: site.url,

    category: site.category,

    favorite: site.favorite === true,

    visits: Number.isFinite(Number(site.visits))
        ? Math.max(0, Number(site.visits))
        : 0,

    lastVisited: site.lastVisited &&
        !isNaN(Date.parse(site.lastVisited))
        ? site.lastVisited
        : null

}));

            if (validWebsites.length === 0 && validCategories.length === 0) {

                throw new Error("No valid backup data found");

            }

            const confirmed = confirm(
                "Importing this backup will replace your current websites and categories. Continue?"
            );

            if (!confirmed) return;

            websites = validWebsites;

            categories = [...new Set(validCategories)];

            if (!categories.includes("Development")) {
                categories.unshift("Development");
            }

            saveWebsites();

            saveCategories();

            selectedCategory = "All";

            showFavoritesOnly = false;

            searchInput.value = "";

            updateCategoryDropdowns();
            

            displayWebsites();

updateDashboardStats();

displayRecentWebsites();

            document.getElementById("categoryFilter").value = "All";

            const favButton = document.querySelector(
                ".websites-section > button"
            );

            if (favButton) {
                favButton.textContent = "★ Show Favorites";
            }

            displayWebsites();

            showToast("Backup restored successfully!");

        } catch (error) {

            alert("Import failed: " + error.message);

        }

    };

    reader.onerror = () => {

        alert("Unable to read the selected file.");

    };

    reader.readAsText(file);

    // Allow importing the same file again
    importFile.value = "";

});


// =====================================
// PWA SERVICE WORKER REGISTRATION
// =====================================

if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker.register("./sw.js")
            .then(registration => {

                console.log(
                    "PWA Service Worker registered!",
                    registration.scope
                );

            })
            .catch(error => {

                console.error(
                    "Service Worker registration failed:",
                    error
                );

            });

    });

}





// =====================================
// DASHBOARD STATISTICS
// =====================================

function updateDashboardStats() {

    const total = websites.length;

    const favorites = websites.filter(
        site => site.favorite
    ).length;

    const visits = websites.reduce(
        (sum, site) => sum + (Number(site.visits) || 0),
        0
    );

    document.getElementById("totalWebsites").textContent = total;

    document.getElementById("totalFavorites").textContent = favorites;

    document.getElementById("totalVisits").textContent = visits;

}


// =====================================
// RECENTLY VISITED WEBSITES
// =====================================

function displayRecentWebsites() {

    const recentContainer =
        document.getElementById("recentWebsites");

    recentContainer.innerHTML = "";

    const recentSites = websites
        .filter(site => site.lastVisited)
        .sort((a, b) =>
            new Date(b.lastVisited) - new Date(a.lastVisited)
        )
        .slice(0, 5);

    if (recentSites.length === 0) {

        recentContainer.textContent =
            "No websites visited yet. Open a website to see it here.";

        return;
    }

    recentSites.forEach(site => {

        const card = document.createElement("div");

        card.className = "recent-card";

        const link = document.createElement("a");

        link.textContent = site.name;

        link.href = site.url;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        const details = document.createElement("p");

        details.textContent =
            "Visits: " + (site.visits || 0) +
            " · " +
            new Date(site.lastVisited).toLocaleDateString();

        card.appendChild(link);

        card.appendChild(details);

        recentContainer.appendChild(card);

    });

}


// INITIALIZE DASHBOARD

updateDashboardStats();

displayRecentWebsites();
