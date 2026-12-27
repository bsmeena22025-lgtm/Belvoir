// ==================== 1. BOOK CATALOG DATA ====================
const BOOKS = [
    {
        id: 1,
        title: "The Midnight Archives",
        author: "Elena Vance",
        mood: "Mystery",
        cover: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80",
        description: "Between silence and memory lies a hidden archive of forgotten journals. Read with custom mood themes or listen hands-free anytime.",
        chapters: [
            "The rain tapped steadily against the arched windows of the Belvoir reading room. At precisely midnight, the brass clock above the fireplace chimed, and Clara finally slid the iron key into the restricted drawer.",
            "Inside lay three leather-bound notebooks, their pages scented with cedar and old ink. The first entry was dated forty years earlier, written in a sharp, deliberate hand that seemed to anticipate her arrival.",
            "\"If you are reading this,\" the inscription began, \"then the labyrinth has already shifted. Trust only the margins, for the main text was written to deceive casual observers.\"",
            "Clara adjusted the warm lamp beside her desk. Every word felt strangely luminous in the quiet hall, as though the archive itself were listening to her breath and waiting for her next decision.",
            "She turned to the second page and found a sketched map of the library basement—a corridor that did not exist on any modern blueprint, leading directly beneath the silent courtyard."
        ]
    },
    {
        id: 2,
        title: "Rain Over Tea & Cedar",
        author: "Haruki Sato",
        mood: "Calm & Cozy",
        cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
        description: "Slow afternoons in a mountain bookshop where every guest leaves behind a recipe and a memory.",
        chapters: [
            "Steam curled lazily from the ceramic teapot as the autumn mist drifted over the cedar ridge. Downstairs, the wooden sign creaked gently in the breeze, signaling that the shop was open.",
            "Kenji never hurried his mornings. He swept the stone steps, arranged the poetry volumes near the window seat, and left a small bowl of roasted chestnuts by the counter for anyone seeking warmth.",
            "By noon, a traveler carrying a worn canvas satchel stepped inside. She did not ask for directions or a bestseller; she simply asked for a book that felt like sitting beside a quiet hearth.",
            "\"Then start here,\" Kenji smiled, sliding a clothbound essay collection across the oak table. \"Read slowly. The rain is in no hurry to stop.\""
        ]
    },
    {
        id: 3,
        title: "Architecture of Stillness",
        author: "Dr. Aris Thorne",
        mood: "Deep Focus",
        cover: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80",
        description: "A practical guide to reclaiming attention, structuring creative work, and building mental clarity.",
        chapters: [
            "Attention is not an infinite reservoir; it is a fragile beam of light. When scattered across a dozen notifications, it warms nothing. When gathered onto a single page, it transforms how we think.",
            "Deep focus begins before the first sentence is written or read. It begins with designing an environment that removes friction—clear lighting, deliberate pacing, and the courage to leave trivial noise unanswered.",
            "Notice how your mind resists silence during the first five minutes. That restlessness is simply momentum from a hurried world. Stay with the page until the static settles into clarity.",
            "Mastery is rarely loud. It is built in quiet, uninterrupted intervals repeated faithfully day after day."
        ]
    },
    {
        id: 4,
        title: "Letters From Lisbon",
        author: "Sofia Mendes",
        mood: "Romance",
        cover: "https://images.unsplash.com/photo-1474932430478-367dbb6832c1?auto=format&fit=crop&w=600&q=80",
        description: "Two strangers exchange handwritten postcards tucked inside secondhand novels across Lisbon's hillside cafes.",
        chapters: [
            "The tram rattled past yellow tiles and blooming bougainvillea as Ines opened the secondhand novel she had bought near Chiado. Between pages forty and forty-one rested a cream postcard stamped from Alfama.",
            "\"To whoever finds this next,\" the cursive read, \"the best view of the river is not from the famous terrace, but from the quiet bench beside the bookbinder's alley at dusk.\"",
            "Intrigued, she walked there that evening with a fountain pen in her pocket. The sunset poured amber light over the Tagus, and on the wooden bench sat a second book waiting with a ribbon bookmark.",
            "She smiled, wrote three lines in the margin, and wondered how someone she had never met could already feel so familiar."
        ]
    },
    {
        id: 5,
        title: "Orbital Drift: Station Nine",
        author: "Marcus Vance",
        mood: "Sci-Fi",
        cover: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        description: "When a deep-space listening post intercepts a signal from Earth's future, the crew must decide whether to answer.",
        chapters: [
            "Beyond the shadow of Europa, Station Nine rotated in absolute silence. Inside the observation dome, Commander Lyra watched the telemetry screen flicker with a harmonic pattern no natural star could produce.",
            "\"It's repeating every forty-two seconds,\" the navigator murmured, adjusting the spectral filter. \"And the encryption protocol uses our own archive keys—keys we haven't generated yet.\"",
            "Lyra leaned closer to the glowing glass. Outside, Jupiter filled half the horizon in bands of storm and gold. Whatever waited at the other end of the transmission already knew their names.",
            "\"Record everything,\" she ordered softly. \"And prepare a response.\""
        ]
    },
    {
        id: 6,
        title: "The Watchmaker's Paradox",
        author: "Julian Graves",
        mood: "Mystery",
        cover: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=600&q=80",
        description: "An antique pocket watch stops at the exact minute a famous detective disappears in wintertime Prague.",
        chapters: [
            "Snow drifted across the cobblestones of Old Town Square as Inspector Novak examined the silver pocket watch left on the velvet counter. Its hands were frozen at 11:47.",
            "\"He wound it every evening without fail,\" the shopkeeper whispered. \"A mechanism this precise does not stop by accident. Someone—or something—interrupted the balance wheel.\"",
            "Under the jeweler's loupe, Novak spotted a microscopic engraving etched inside the brass casing: a street number and a single word—Belvoir."
        ]
    }
];

// ==================== 2. APP STATE (PERSISTENT VIA LOCALSTORAGE) ====================
const state = {
    currentView: "home",
    activeMood: "All",
    searchQuery: "",
    savedIds: JSON.parse(localStorage.getItem("belvoir_saved") || "[]"),
    highlights: JSON.parse(localStorage.getItem("belvoir_highlights") || "[]"),
    readerTheme: localStorage.getItem("belvoir_theme") || "night",
    fontSize: parseInt(localStorage.getItem("belvoir_fontsize") || "19", 10),
    currentBookId: null,
    selectedText: "",
    user: JSON.parse(localStorage.getItem("belvoir_user") || "null"),
    // Audio narrator state
    isSpeaking: false,
    isPaused: false,
    speechRate: 1,
    // Web Audio ambient sound
    audioCtx: null,
    ambientNode: null
};

const SPEEDS = [0.75, 1, 1.25, 1.5, 2];

// ==================== 3. DOM ELEMENTS ====================
const el = {
    navLinks: document.querySelectorAll(".nav-link"),
    logo: document.querySelector(".logo"),
    searchInput: document.getElementById("global-search-input"),
    views: document.querySelectorAll(".view-section"),
    moodPills: document.querySelectorAll(".mood-pill"),
    homeSectionTitle: document.getElementById("home-section-title"),
    homeGrid: document.getElementById("home-book-grid"),
    ebooksGrid: document.getElementById("ebooks-grid"),
    audiobooksGrid: document.getElementById("audiobooks-grid"),
    heroReadBtn: document.getElementById("hero-read-btn"),
    heroListenBtn: document.getElementById("hero-listen-btn"),
    heroSaveBtn: document.getElementById("hero-save-btn"),
    libTabs: document.querySelectorAll(".lib-tab"),
    libSavedContainer: document.getElementById("library-saved-container"),
    libHighlightsContainer: document.getElementById("library-highlights-container"),
    feedbackForm: document.getElementById("feedback-form"),
    // Reader Modal
    readerModal: document.getElementById("reader-modal"),
    readerCloseBtn: document.getElementById("reader-close-btn"),
    readerProgressFill: document.getElementById("reader-progress-fill"),
    readerPercent: document.getElementById("reader-percent"),
    themeBtns: document.querySelectorAll(".theme-btn"),
    ambientSelect: document.getElementById("ambient-sound-select"),
    fontDecBtn: document.getElementById("font-dec-btn"),
    fontIncBtn: document.getElementById("font-inc-btn"),
    readerListenSwitchBtn: document.getElementById("reader-listen-switch-btn"),
    readerContent: document.getElementById("reader-content"),
    readerTitle: document.getElementById("reader-title"),
    readerMeta: document.getElementById("reader-meta"),
    readerBody: document.getElementById("reader-body"),
    // Selection & Lookup
    selectionPopup: document.getElementById("selection-popup"),
    selDefineBtn: document.getElementById("sel-define-btn"),
    selSearchBtn: document.getElementById("sel-search-btn"),
    selHighlightBtn: document.getElementById("sel-highlight-btn"),
    selSpeakBtn: document.getElementById("sel-speak-btn"),
    lookupDrawer: document.getElementById("lookup-drawer"),
    lookupWord: document.getElementById("lookup-word"),
    lookupCloseBtn: document.getElementById("lookup-close-btn"),
    lookupResult: document.getElementById("lookup-result"),
    lookupGoogleLink: document.getElementById("lookup-google-link"),
    // Audio Player Modal
    playerModal: document.getElementById("player-modal"),
    playerCloseBtn: document.getElementById("player-close-btn"),
    playerCover: document.getElementById("player-cover"),
    playerTitle: document.getElementById("player-title"),
    playerAuthor: document.getElementById("player-author"),
    playerStatus: document.getElementById("player-status"),
    audioRestartBtn: document.getElementById("audio-restart-btn"),
    audioPlayBtn: document.getElementById("audio-play-btn"),
    audioSpeedBtn: document.getElementById("audio-speed-btn"),
    // Toast
    toast: document.getElementById("toast")
};

// ==================== 4. TOAST HELPER ====================
let toastTimer;
function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), 2600);
}

// ==================== 5. NAVIGATION & VIEWS ====================
function switchView(viewName) {
    state.currentView = viewName;
    el.views.forEach(sec => sec.classList.remove("active"));
    const target = document.getElementById(`${viewName}-view`);
    if (target) target.classList.add("active");

    el.navLinks.forEach(link => {
        link.classList.toggle("active", link.dataset.view === viewName);
    });

    if (viewName === "library") renderLibrary();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

el.navLinks.forEach(link => {
    link.addEventListener("click", () => switchView(link.dataset.view));
});

if (el.logo) {
    el.logo.addEventListener("click", () => switchView("home"));
}

// ==================== 6. BOOK RENDERING & FILTERS ====================
function createBookCardHTML(book) {
    const isSaved = state.savedIds.includes(book.id);
    return `
        <div class="book-card" data-id="${book.id}">
            <div class="book-cover-wrap" data-action="read" data-id="${book.id}">
                <img src="${book.cover}" alt="${book.title}" loading="lazy">
                <span class="book-mood-tag">${book.mood}</span>
            </div>
            <div class="book-info">
                <div>
                    <div class="book-title">${book.title}</div>
                    <div class="book-author">${book.author}</div>
                </div>
                <div class="card-actions">
                    <button class="card-btn read" data-action="read" data-id="${book.id}">📖 Read</button>
                    <button class="card-btn listen" data-action="listen" data-id="${book.id}">🎧 Listen</button>
                    <button class="card-btn lib ${isSaved ? "saved" : ""}" data-action="save" data-id="${book.id}" title="Save to My Library">
                        ${isSaved ? "✓" : "+"}
                    </button>
                </div>
            </div>
        </div>
    `;
}

function getFilteredBooks() {
    return BOOKS.filter(book => {
        const matchesMood = state.activeMood === "All" || book.mood === state.activeMood;
        const q = state.searchQuery.trim().toLowerCase();
        const matchesSearch = !q ||
            book.title.toLowerCase().includes(q) ||
            book.author.toLowerCase().includes(q) ||
            book.mood.toLowerCase().includes(q);
        return matchesMood && matchesSearch;
    });
}

function renderAllGrids() {
    const filtered = getFilteredBooks();

    // Home Grid
    if (filtered.length === 0) {
        el.homeGrid.innerHTML = `<p style="color:#aaa;">No books found matching your filter. Try another mood or keyword.</p>`;
    } else {
        el.homeGrid.innerHTML = filtered.map(createBookCardHTML).join("");
    }

    // E-Books & Audiobooks Grids
    el.ebooksGrid.innerHTML = BOOKS.map(createBookCardHTML).join("");
    el.audiobooksGrid.innerHTML = BOOKS.map(createBookCardHTML).join("");

    // Update Hero Save button state
    const heroSaved = state.savedIds.includes(1);
    el.heroSaveBtn.textContent = heroSaved ? "✓ In My Library" : "+ My Library";
}

// Mood Pill Click
el.moodPills.forEach(pill => {
    pill.addEventListener("click", () => {
        el.moodPills.forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        state.activeMood = pill.dataset.mood;
        el.homeSectionTitle.textContent = state.activeMood === "All"
            ? "Trending on Belvoir"
            : `${state.activeMood} Picks`;
        renderAllGrids();
    });
});

// Global Search Input
el.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    if (state.currentView !== "home") switchView("home");
    el.homeSectionTitle.textContent = state.searchQuery.trim()
        ? `Search results for "${state.searchQuery.trim()}"`
        : (state.activeMood === "All" ? "Trending on Belvoir" : `${state.activeMood} Picks`);
    renderAllGrids();
});

// Event Delegation for Book Cards
document.addEventListener("click", (e) => {
    const target = e.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;
    const id = parseInt(target.dataset.id, 10);
    if (!id) return;

    if (action === "read") openReader(id);
    if (action === "listen") openPlayer(id);
    if (action === "save") toggleSaveBook(id);
});

// Hero Buttons
el.heroReadBtn.addEventListener("click", () => openReader(1));
el.heroListenBtn.addEventListener("click", () => openPlayer(1));
el.heroSaveBtn.addEventListener("click", () => toggleSaveBook(1));

// ==================== 7. MY LIBRARY (SAVED & HIGHLIGHTS) ====================
function toggleSaveBook(bookId) {
    const idx = state.savedIds.indexOf(bookId);
    const book = BOOKS.find(b => b.id === bookId);
    if (idx === -1) {
        state.savedIds.push(bookId);
        showToast(`Saved "${book.title}" to My Library`);
    } else {
        state.savedIds.splice(idx, 1);
        showToast(`Removed "${book.title}" from My Library`);
    }
    localStorage.setItem("belvoir_saved", JSON.stringify(state.savedIds));
    renderAllGrids();
    if (state.currentView === "library") renderLibrary();
}

function renderLibrary() {
    // Saved Books
    const savedBooks = BOOKS.filter(b => state.savedIds.includes(b.id));
    if (savedBooks.length === 0) {
        el.libSavedContainer.innerHTML = `<p style="color:#aaa; padding:20px 0;">Your library is empty. Click "+ My Library" on any book to save it here.</p>`;
    } else {
        el.libSavedContainer.innerHTML = `<div class="book-grid">${savedBooks.map(createBookCardHTML).join("")}</div>`;
    }

    // Saved Highlights
    if (state.highlights.length === 0) {
        el.libHighlightsContainer.innerHTML = `<p style="color:#aaa; padding:20px 0;">No highlights yet. Select any text while reading a book and click "✨ Highlight".</p>`;
    } else {
        el.libHighlightsContainer.innerHTML = state.highlights.map((h, i) => `
            <div style="background:#1e1e1e; border:1px solid #2c2c2c; border-left:4px solid #E50914; padding:16px; border-radius:8px; margin-bottom:14px;">
                <p style="color:#fff; font-size:15px; margin-bottom:8px;">"${h.text}"</p>
                <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px; color:#aaa;">
                    <span>📖 ${h.bookTitle} • ${h.date}</span>
                    <button onclick="deleteHighlight(${i})" style="background:none; border:none; color:#ff6b72; cursor:pointer;">Delete</button>
                </div>
            </div>
        `).join("");
    }
}

window.deleteHighlight = function(index) {
    state.highlights.splice(index, 1);
    localStorage.setItem("belvoir_highlights", JSON.stringify(state.highlights));
    renderLibrary();
    showToast("Highlight removed");
};

el.libTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        el.libTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        const isSavedTab = tab.dataset.libTab === "saved";
        el.libSavedContainer.style.display = isSavedTab ? "block" : "none";
        el.libHighlightsContainer.style.display = isSavedTab ? "none" : "block";
    });
});

// ==================== 8. SCROLLABLE READER & MOOD THEMES ====================
function openReader(bookId) {
    const book = BOOKS.find(b => b.id === bookId);
    if (!book) return;
    state.currentBookId = bookId;

    el.readerTitle.textContent = book.title;
    el.readerMeta.textContent = `${book.author} • ${book.mood}`;
    el.readerBody.innerHTML = book.chapters.map(p => `<p>${p}</p>`).join("");

    applyReaderTheme(state.readerTheme);
    el.readerContent.style.fontSize = `${state.fontSize}px`;
    el.readerModal.classList.add("active");
    el.readerModal.scrollTop = 0;
    updateReadProgress();
    document.body.style.overflow = "hidden";
}

function closeReader() {
    el.readerModal.classList.remove("active");
    hideSelectionPopup();
    el.lookupDrawer.classList.remove("active");
    stopAmbientSound();
    el.ambientSelect.value = "off";
    document.body.style.overflow = "";
}

function applyReaderTheme(theme) {
    state.readerTheme = theme;
    localStorage.setItem("belvoir_theme", theme);
    el.readerModal.className = `reader-modal active theme-${theme}`;
    el.themeBtns.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.theme === theme);
    });
}

function updateReadProgress() {
    const scrollTop = el.readerModal.scrollTop;
    const scrollHeight = el.readerModal.scrollHeight - el.readerModal.clientHeight;
    const percent = scrollHeight > 0 ? Math.min(100, Math.round((scrollTop / scrollHeight) * 100)) : 0;
    el.readerProgressFill.style.width = `${percent}%`;
    el.readerPercent.textContent = `${percent}% read`;
}

el.readerModal.addEventListener("scroll", updateReadProgress);
el.readerCloseBtn.addEventListener("click", closeReader);

el.themeBtns.forEach(btn => {
    btn.addEventListener("click", () => applyReaderTheme(btn.dataset.theme));
});

el.fontIncBtn.addEventListener("click", () => {
    state.fontSize = Math.min(28, state.fontSize + 2);
    el.readerContent.style.fontSize = `${state.fontSize}px`;
    localStorage.setItem("belvoir_fontsize", state.fontSize);
});

el.fontDecBtn.addEventListener("click", () => {
    state.fontSize = Math.max(14, state.fontSize - 2);
    el.readerContent.style.fontSize = `${state.fontSize}px`;
    localStorage.setItem("belvoir_fontsize", state.fontSize);
});

el.readerListenSwitchBtn.addEventListener("click", () => {
    const id = state.currentBookId;
    closeReader();
    if (id) openPlayer(id);
});

// ==================== 9. WEB AUDIO AMBIENT SOUND GENERATOR ====================
function stopAmbientSound() {
    if (state.ambientNode) {
        try { state.ambientNode.stop(); } catch (_) {}
        state.ambientNode = null;
    }
}

function playAmbientSound(type) {
    stopAmbientSound();
    if (type === "off") return;

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return showToast("Ambient audio not supported in this browser");

    if (!state.audioCtx) state.audioCtx = new AudioContext();
    if (state.audioCtx.state === "suspended") state.audioCtx.resume();

    const bufferSize = state.audioCtx.sampleRate * 2;
    const buffer = state.audioCtx.createBuffer(1, bufferSize, state.audioCtx.sampleRate);
    const data = buffer.getChannelData(0);

    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        // Brown/Pink filtered noise for soft rain or cozy warm hum
        data[i] = (lastOut + (0.04 * white)) / 1.04;
        lastOut = data[i];
        data[i] *= type === "rain" ? 1.8 : 2.5;
    }

    const noise = state.audioCtx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = state.audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = type === "rain" ? 900 : 240;

    const gain = state.audioCtx.createGain();
    gain.gain.value = type === "rain" ? 0.12 : 0.18;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(state.audioCtx.destination);
    noise.start();
    state.ambientNode = noise;
    showToast(type === "rain" ? "🌧️ Soft Rain playing" : "🔥 Cozy Hum playing");
}

el.ambientSelect.addEventListener("change", (e) => playAmbientSound(e.target.value));

// ==================== 10. TEXT SELECTION POPUP & INSTANT LOOKUP ====================
function hideSelectionPopup() {
    el.selectionPopup.style.display = "none";
}

el.readerBody.addEventListener("mouseup", () => {
    setTimeout(() => {
        const selection = window.getSelection();
        const text = selection.toString().trim();
        if (!text || text.length < 2) {
            hideSelectionPopup();
            return;
        }
        state.selectedText = text;
        const rect = selection.getRangeAt(0).getBoundingClientRect();
        el.selectionPopup.style.display = "flex";
        const top = Math.max(70, rect.top - 48);
        const left = Math.min(window.innerWidth - 280, Math.max(12, rect.left));
        el.selectionPopup.style.top = `${top}px`;
        el.selectionPopup.style.left = `${left}px`;
    }, 10);
});

// Meaning Lookup (Dictionary API)
el.selDefineBtn.addEventListener("click", async () => {
    const raw = state.selectedText;
    const singleWord = raw.split(/\s+/)[0].replace(/[^a-zA-Z-]/g, "");
    hideSelectionPopup();

    el.lookupWord.textContent = raw;
    el.lookupGoogleLink.href = `https://www.google.com/search?q=define+${encodeURIComponent(raw)}`;
    el.lookupResult.textContent = "Looking up meaning...";
    el.lookupDrawer.classList.add("active");

    if (!singleWord) {
        el.lookupResult.textContent = "Select a word to look up its definition, or use Google Search below.";
        return;
    }

    try {
        const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(singleWord)}`);
        if (!res.ok) throw new Error("Not found");
        const data = await res.json();
        const meaning = data[0]?.meanings?.[0];
        const def = meaning?.definitions?.[0]?.definition;
        const pos = meaning?.partOfSpeech || "";
        el.lookupResult.innerHTML = def
            ? `<strong style="color:#fff;">(${pos})</strong> ${def}`
            : `No direct dictionary entry found for "${raw}". Click below to search on Google.`;
    } catch {
        el.lookupResult.textContent = `Could not fetch offline definition for "${raw}". Use the Google link below for full details.`;
    }
});

// Instant Web Search
el.selSearchBtn.addEventListener("click", () => {
    window.open(`https://www.google.com/search?q=${encodeURIComponent(state.selectedText)}`, "_blank");
    hideSelectionPopup();
});

// Save Highlight
el.selHighlightBtn.addEventListener("click", () => {
    const book = BOOKS.find(b => b.id === state.currentBookId);
    state.highlights.unshift({
        text: state.selectedText,
        bookTitle: book ? book.title : "Belvoir Book",
        date: new Date().toLocaleDateString()
    });
    localStorage.setItem("belvoir_highlights", JSON.stringify(state.highlights));
    hideSelectionPopup();
    showToast("✨ Highlight saved to My Library");
});

// Speak Selected Text
el.selSpeakBtn.addEventListener("click", () => {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(state.selectedText);
        window.speechSynthesis.speak(utter);
    }
    hideSelectionPopup();
});

el.lookupCloseBtn.addEventListener("click", () => el.lookupDrawer.classList.remove("active"));

// ==================== 11. AUDIOBOOK PLAYER (SPEECH SYNTHESIS) ====================
function openPlayer(bookId) {
    const book = BOOKS.find(b => b.id === bookId);
    if (!book) return;
    state.currentBookId = bookId;
    stopNarration();

    el.playerCover.src = book.cover;
    el.playerTitle.textContent = book.title;
    el.playerAuthor.textContent = book.author;
    el.playerStatus.textContent = "Ready to listen";
    el.audioPlayBtn.textContent = "▶️ Play";
    el.audioSpeedBtn.textContent = `${state.speechRate}x`;
    el.playerModal.classList.add("active");
}

function stopNarration() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    state.isSpeaking = false;
    state.isPaused = false;
    el.audioPlayBtn.textContent = "▶️ Play";
    el.playerStatus.textContent = "Stopped";
}

function startNarration() {
    if (!("speechSynthesis" in window)) {
        showToast("Speech narration is not supported in this browser");
        return;
    }
    const book = BOOKS.find(b => b.id === state.currentBookId);
    if (!book) return;

    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(book.chapters.join(" "));
    utter.rate = state.speechRate;
    utter.onstart = () => {
        state.isSpeaking = true;
        state.isPaused = false;
        el.audioPlayBtn.textContent = "⏸️ Pause";
        el.playerStatus.textContent = `Narrating at ${state.speechRate}x...`;
    };
    utter.onend = () => {
        state.isSpeaking = false;
        state.isPaused = false;
        el.audioPlayBtn.textContent = "▶️ Play";
        el.playerStatus.textContent = "Chapter finished";
    };
    window.speechSynthesis.speak(utter);
}

el.audioPlayBtn.addEventListener("click", () => {
    if (!state.isSpeaking) {
        startNarration();
    } else if (!state.isPaused) {
        window.speechSynthesis.pause();
        state.isPaused = true;
        el.audioPlayBtn.textContent = "▶️ Resume";
        el.playerStatus.textContent = "Paused";
    } else {
        window.speechSynthesis.resume();
        state.isPaused = false;
        el.audioPlayBtn.textContent = "⏸️ Pause";
        el.playerStatus.textContent = `Narrating at ${state.speechRate}x...`;
    }
});

el.audioRestartBtn.addEventListener("click", () => startNarration());

el.audioSpeedBtn.addEventListener("click", () => {
    const nextIdx = (SPEEDS.indexOf(state.speechRate) + 1) % SPEEDS.length;
    state.speechRate = SPEEDS[nextIdx];
    el.audioSpeedBtn.textContent = `${state.speechRate}x`;
    if (state.isSpeaking) startNarration();
});

el.playerCloseBtn.addEventListener("click", () => {
    stopNarration();
    el.playerModal.classList.remove("active");
});

// ==================== 12. FEEDBACK FORM ====================
if (el.feedbackForm) {
    el.feedbackForm.addEventListener("submit", (e) => {
        e.preventDefault();
        showToast("Thanks! Your book request has been sent.");
        el.feedbackForm.reset();
    });
}

// ==================== 13. SIGN IN / PROFILE MODAL (AUTO-INJECTED) ====================
function setupAuthUI() {
    const navRight = document.querySelector(".nav-right");
    if (!navRight) return;
    navRight.style.display = "flex";
    navRight.style.alignItems = "center";
    navRight.style.gap = "12px";

    // Navbar Sign In / User button
    const authBtn = document.createElement("button");
    authBtn.id = "auth-nav-btn";
    authBtn.className = "btn btn-listen";
    authBtn.style.padding = "8px 16px";
    authBtn.style.fontSize = "13px";
    navRight.appendChild(authBtn);

    // Login Modal HTML
    const modal = document.createElement("div");
    modal.id = "auth-modal";
    modal.className = "player-modal-bg";
    modal.innerHTML = `
        <div class="player-card" style="text-align:left;">
            <button class="player-close" id="auth-close-btn">&times;</button>
            <h3 style="margin-bottom:6px; font-size:22px;">Welcome to Belvoir</h3>
            <p style="color:#aaa; font-size:13px; margin-bottom:20px;">Sign in to sync your saved books, moods, and highlights.</p>
            <form id="auth-form" class="contact-form">
                <input type="text" id="auth-name" placeholder="Your Name" required>
                <input type="email" id="auth-email" placeholder="Email Address" required>
                <input type="password" id="auth-pass" placeholder="Password" required>
                <button type="submit" class="btn btn-listen" style="width:100%;">Sign In</button>
            </form>
        </div>
    `;
    document.body.appendChild(modal);

    function updateAuthButton() {
        authBtn.textContent = state.user ? `👤 ${state.user.name} (Logout)` : "Sign In";
    }

    authBtn.addEventListener("click", () => {
        if (state.user) {
            state.user = null;
            localStorage.removeItem("belvoir_user");
            updateAuthButton();
            showToast("Signed out");
        } else {
            modal.classList.add("active");
        }
    });

    document.getElementById("auth-close-btn").addEventListener("click", () => {
        modal.classList.remove("active");
    });

    document.getElementById("auth-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("auth-name").value.trim();
        const email = document.getElementById("auth-email").value.trim();
        state.user = { name, email };
        localStorage.setItem("belvoir_user", JSON.stringify(state.user));
        modal.classList.remove("active");
        updateAuthButton();
        showToast(`Welcome back, ${name}!`);
        e.target.reset();
    });

    updateAuthButton();
}

// ==================== 14. INITIALIZE APP ====================
renderAllGrids();
setupAuthUI();