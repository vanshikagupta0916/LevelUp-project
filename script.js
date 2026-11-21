// =============================================
// LEVELUP - COMPLETE GAME SYSTEM
// (kept to: variables, conditions, loops, arrays,
//  strings, functions, objects, click events, DOM)
// =============================================


// =============================================
// DEFAULT QUESTS
// =============================================

function createDefaultQuests() {

    return [
        {
            id: "study1",
            title: "Study Sprint",
            description: "Study for 30 minutes",
            category: "Study",
            xp: 20,
            difficulty: "Medium",
            completed: false,
            custom: false
        },

        {
            id: "coding1",
            title: "Code Practice",
            description: "Practice one coding question",
            category: "Coding",
            xp: 30,
            difficulty: "Hard",
            completed: false,
            custom: false
        },

        {
            id: "study2",
            title: "Assignment Progress",
            description: "Complete one assignment task",
            category: "Study",
            xp: 25,
            difficulty: "Medium",
            completed: false,
            custom: false
        },

        {
            id: "growth1",
            title: "Reading Quest",
            description: "Read for 10 minutes",
            category: "Growth",
            xp: 10,
            difficulty: "Easy",
            completed: false,
            custom: false
        },

        {
            id: "wellness1",
            title: "Recharge",
            description: "Take a short break and stretch",
            category: "Wellness",
            xp: 10,
            difficulty: "Easy",
            completed: false,
            custom: false
        }
    ];
}


// =============================================
// PLAYER DATA
// =============================================

function createFreshData() {

    return {
        playerName: "Player One",

        totalXP: 0,
        completed: 0,

        day: 1,
        streak: 0,
        doneToday: false,

        nextCustomId: 1,

        categoryXP: {
            Study: 0,
            Coding: 0,
            Growth: 0,
            Wellness: 0
        },

        categoryCompleted: {
            Study: 0,
            Coding: 0,
            Growth: 0,
            Wellness: 0
        },

        unlockedBadges: [],

        quests: createDefaultQuests()
    };
}

let data = createFreshData();


// =============================================
// LEVEL SYSTEM
// 100 XP = 1 LEVEL
// =============================================

function getLevel() {
    return Math.floor(data.totalXP / 100) + 1;
}

function getCurrentLevelXP() {
    return data.totalXP % 100;
}


// =============================================
// ACHIEVEMENT DEFINITIONS
// =============================================

const achievements = [
    {
        id: "first",
        name: "First Steps",
        icon: "⚡",
        description: "Complete your first quest.",
        bonus: 10,
        condition: () => data.completed >= 1
    },

    {
        id: "collector",
        name: "Quest Collector",
        icon: "🏆",
        description: "Complete 10 quests in total.",
        bonus: 25,
        condition: () => data.completed >= 10
    },

    {
        id: "coder",
        name: "Code Explorer",
        icon: "💻",
        description: "Complete 5 Coding quests.",
        bonus: 25,
        condition: () => data.categoryCompleted.Coding >= 5
    },

    {
        id: "streak",
        name: "Steady Progress",
        icon: "🔥",
        description: "Complete quests on 3 consecutive days.",
        bonus: 30,
        condition: () => data.streak >= 3
    },

    {
        id: "level5",
        name: "Level Champion",
        icon: "👑",
        description: "Reach Level 5.",
        bonus: 50,
        condition: () => getLevel() >= 5
    }
];


// =============================================
// TOAST NOTIFICATIONS
// =============================================

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message + "   ✕";

    toast.classList.add("show");
}

function hideToast() {

    document.getElementById("toast").classList.remove("show");
}


// =============================================
// COMPLETE QUEST
// =============================================

function completeQuest(id) {

    // Find the quest with this id
    let quest = null;

    for (let i = 0; i < data.quests.length; i++) {
        if (data.quests[i].id === id) {
            quest = data.quests[i];
        }
    }

    if (quest === null || quest.completed) {
        return;
    }

    const oldLevel = getLevel();


    // Mark complete
    quest.completed = true;


    // Award XP
    data.totalXP += quest.xp;

    data.completed += 1;


    // Category stats
    data.categoryXP[quest.category] += quest.xp;

    data.categoryCompleted[quest.category] += 1;


    // First quest of the day adds 1 to the streak
    if (!data.doneToday) {
        data.doneToday = true;
        data.streak += 1;
    }


    // Check badges
    const newlyUnlocked = checkAchievements();


    // Refresh interface
    renderAll();


    // Notification
    let message = "";

    if (getLevel() > oldLevel) {
        message = "🎉 LEVEL UP! You are now Level " + getLevel() + "!";
    } else {
        message = "⚡ Quest completed! +" + quest.xp + " XP earned!";
    }

    if (newlyUnlocked.length > 0) {

        let names = "";

        for (let i = 0; i < newlyUnlocked.length; i++) {

            if (i > 0) {
                names += ", ";
            }

            names += newlyUnlocked[i].name;
        }

        message += "  🏆 Achievement unlocked: " + names + "!";
    }

    showToast(message);
}


// =============================================
// ACHIEVEMENT CHECKER
// =============================================

function checkAchievements() {

    const newlyUnlocked = [];

    let checking = true;


    // Repeat because bonus XP can unlock other badges
    while (checking) {

        checking = false;

        for (const badge of achievements) {

            const alreadyUnlocked =
                data.unlockedBadges.includes(badge.id);

            if (!alreadyUnlocked && badge.condition()) {

                data.unlockedBadges.push(badge.id);

                // Badge bonus XP
                data.totalXP += badge.bonus;

                newlyUnlocked.push(badge);

                checking = true;
            }
        }
    }

    return newlyUnlocked;
}


// =============================================
// QUEST ICONS
// =============================================

function getCategoryIcon(category) {

    const icons = {
        Study: "📚",
        Coding: "💻",
        Growth: "🌱",
        Wellness: "🌿"
    };

    return icons[category] || "⚡";
}


// =============================================
// SAFE TEXT HELPER
// =============================================

function escapeHTML(text) {

    return String(text || "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}


// =============================================
// QUEST CARDS (returns HTML text)
// =============================================

function createQuestCard(quest) {

    const categoryClass = quest.category.toLowerCase();

    let cardClass = "quest-card";
    let buttonClass = "complete-btn";
    let buttonText = "Complete Quest";
    let disabled = "";

    if (quest.completed) {
        cardClass += " completed";
        buttonClass += " done";
        buttonText = "✓ Completed";
        disabled = "disabled";
    }

    return `
        <div class="${cardClass}">

            <div class="quest-left">

                <div class="quest-icon ${categoryClass}">
                    ${getCategoryIcon(quest.category)}
                </div>

                <div class="quest-details">

                    <h3>${escapeHTML(quest.title)}</h3>

                    <p>${escapeHTML(quest.description || "Complete this quest.")}</p>

                    <div class="quest-meta">

                        <span class="category-pill ${categoryClass}">
                            ${quest.category}
                        </span>

                        <span class="difficulty-pill">
                            ${quest.difficulty}
                        </span>

                        <span class="quest-xp">
                            +${quest.xp} XP
                        </span>

                    </div>

                </div>

            </div>

            <button class="${buttonClass}" ${disabled}
                onclick="completeQuest('${quest.id}')">
                ${buttonText}
            </button>

        </div>
    `;
}


// =============================================
// RENDER QUESTS
// =============================================

let activeFilter = "All";

function renderQuests() {

    // Dashboard only shows today's default quests (max 4)
    let dashboardHTML = "";
    let shown = 0;

    for (const quest of data.quests) {

        if (!quest.custom && shown < 4) {
            dashboardHTML += createQuestCard(quest);
            shown++;
        }
    }

    document.getElementById("questContainer").innerHTML = dashboardHTML;


    // Filtered quest board
    let boardHTML = "";

    for (const quest of data.quests) {

        if (activeFilter === "All" || quest.category === activeFilter) {
            boardHTML += createQuestCard(quest);
        }
    }

    if (boardHTML === "") {

        boardHTML = `
            <div class="empty-state">
                No quests found in this category.
            </div>
        `;
    }

    document.getElementById("allQuests").innerHTML = boardHTML;
}


// =============================================
// RENDER SKILL TREE
// =============================================

function renderSkills() {

    const paths = [
        {
            category: "Study",
            title: "Study Path",
            icon: "📚",
            description: "Build your learning abilities.",
            milestones: [
                { name: "Study Starter", xp: 0 },
                { name: "Focus Builder", xp: 50 },
                { name: "Knowledge Master", xp: 150 }
            ]
        },

        {
            category: "Coding",
            title: "Coding Path",
            icon: "💻",
            description: "Strengthen your coding skills.",
            milestones: [
                { name: "Code Rookie", xp: 0 },
                { name: "Logic Explorer", xp: 75 },
                { name: "Bug Slayer", xp: 200 }
            ]
        },

        {
            category: "Growth",
            title: "Growth Path",
            icon: "🌱",
            description: "Grow through daily habits.",
            milestones: [
                { name: "New Adventurer", xp: 0 },
                { name: "Routine Builder", xp: 50 },
                { name: "Consistency Pro", xp: 150 }
            ]
        }
    ];


    let html = "";

    for (const path of paths) {

        const categoryXP = data.categoryXP[path.category];

        let nodesHTML = "";

        for (let i = 0; i < path.milestones.length; i++) {

            const milestone = path.milestones[i];

            const unlocked = categoryXP >= milestone.xp;

            const available = !unlocked &&
                i > 0 &&
                categoryXP >= path.milestones[i - 1].xp;


            let statusClass = "locked";
            let statusIcon = "🔒";

            if (unlocked) {
                statusClass = "unlocked";
                statusIcon = "✓";
            } else if (available) {
                statusClass = "available";
                statusIcon = "✦";
            }


            nodesHTML += `
                <div class="skill-node ${statusClass}">

                    <div class="node-circle">
                        ${statusIcon}
                    </div>

                    <div>
                        <h4>${milestone.name}</h4>
                        <p>${milestone.xp} category XP required</p>
                    </div>

                </div>
            `;
        }


        html += `
            <div class="skill-card ${path.category.toLowerCase()}">

                <div class="skill-header">

                    <div class="skill-icon">
                        ${path.icon}
                    </div>

                    <div>
                        <h3>${path.title}</h3>
                        <p>${path.description}</p>
                    </div>

                </div>

                <p class="skill-total">
                    ${categoryXP} ${path.category} XP earned
                </p>

                ${nodesHTML}

            </div>
        `;
    }

    document.getElementById("skillTree").innerHTML = html;
}


// =============================================
// RENDER ACHIEVEMENTS
// =============================================

function renderAchievements() {

    let html = "";

    for (const badge of achievements) {

        const unlocked = data.unlockedBadges.includes(badge.id);

        let statusClass = "locked";
        let statusText = "🔒 LOCKED";

        if (unlocked) {
            statusClass = "unlocked";
            statusText = "✓ UNLOCKED";
        }

        html += `
            <div class="badge-card ${statusClass}">

                <div class="badge-icon">
                    ${badge.icon}
                </div>

                <h3>${badge.name}</h3>

                <p>${badge.description}</p>

                <p>Bonus: +${badge.bonus} XP</p>

                <span class="badge-status">
                    ${statusText}
                </span>

            </div>
        `;
    }

    document.getElementById("achievementGrid").innerHTML = html;
    document.getElementById("dashboardBadges").innerHTML = html;

    document.getElementById("badgeCount").textContent =
        data.unlockedBadges.length;
}


// =============================================
// UPDATE DASHBOARD
// =============================================

function updateDashboard() {

    const level = getLevel();

    const currentXP = getCurrentLevelXP();

    const percentage = currentXP;


    // Dashboard statistics
    document.getElementById("level").textContent = level;

    document.getElementById("totalXP").textContent = data.totalXP;

    document.getElementById("completed").textContent = data.completed;

    document.getElementById("streak").textContent = data.streak;


    // Level progress
    document.getElementById("progressLevel").textContent = level;

    document.getElementById("xpText").textContent =
        currentXP + " / 100 XP";

    document.getElementById("nextLevelText").textContent =
        (100 - currentXP) + " XP to next level";

    document.getElementById("xpFill").style.width = percentage + "%";

    document.getElementById("xpPercentage").textContent = percentage + "%";


    // Header
    document.getElementById("topLevel").textContent = level;

    document.getElementById("welcomeText").textContent =
        "Welcome back, " + data.playerName + "!";

    document.getElementById("sideName").textContent = data.playerName;

    document.getElementById("sideLevel").textContent =
        "Level " + level + " Player";


    // Profile
    document.getElementById("profileName").textContent = data.playerName;

    document.getElementById("profileAvatar").textContent =
        data.playerName.charAt(0).toUpperCase();

    document.getElementById("profileLevelText").textContent =
        "Level " + level + " Adventurer";

    document.getElementById("profileXP").textContent = data.totalXP;

    document.getElementById("profileCompleted").textContent = data.completed;

    document.getElementById("profileBadges").textContent =
        data.unlockedBadges.length;


    // Day counter
    document.getElementById("dateDisplay").textContent = "Day " + data.day;
}


// =============================================
// RENDER EVERYTHING
// =============================================

function renderAll() {

    updateDashboard();

    renderQuests();

    renderSkills();

    renderAchievements();
}


// =============================================
// NAVIGATION
// =============================================

function showPage(pageID, title) {

    const navButtons = document.querySelectorAll(".nav-btn");

    const pages = document.querySelectorAll(".page");


    for (const button of navButtons) {
        button.classList.remove("active");
    }

    for (const page of pages) {
        page.classList.remove("active");
    }


    document.getElementById(pageID).classList.add("active");

    document.getElementById("nav-" + pageID).classList.add("active");

    document.getElementById("pageTitle").textContent = title;
}


// =============================================
// QUEST FILTERS
// =============================================

function setFilter(category) {

    activeFilter = category;

    const filterButtons = document.querySelectorAll(".filter-btn");

    for (const button of filterButtons) {

        button.classList.remove("active");

        if (button.textContent.trim() === category) {
            button.classList.add("active");
        }
    }

    renderQuests();
}


// =============================================
// CREATE CUSTOM QUEST
// =============================================

const modal = document.getElementById("questModal");

function openModal() {
    modal.classList.add("show");
}

function closeModal() {
    modal.classList.remove("show");
}

// Click on the dark background closes the window
modal.onclick = function (event) {

    if (event.target === modal) {
        closeModal();
    }
};


function createQuest() {

    const title = document.getElementById("questTitle").value.trim();

    const description =
        document.getElementById("questDescription").value.trim();

    const category = document.getElementById("questCategory").value;

    const xp = Number(document.getElementById("questDifficulty").value);


    // Form validation
    if (title === "") {
        showToast("Please enter a quest name.");
        return;
    }


    const difficultyNames = {
        10: "Easy",
        20: "Medium",
        30: "Hard",
        50: "Epic"
    };


    const newQuest = {

        id: "custom-" + data.nextCustomId,

        title: title,

        description: description || "Complete your custom quest.",

        category: category,

        xp: xp,

        difficulty: difficultyNames[xp],

        completed: false,

        custom: true
    };

    data.nextCustomId += 1;

    data.quests.push(newQuest);


    renderAll();


    document.getElementById("questForm").reset();

    closeModal();


    showToast("✨ New quest created!");
}


// =============================================
// PROFILE NAME
// =============================================

function saveName() {

    const input = document.getElementById("nameInput");

    const newName = input.value.trim();


    // Form validation
    if (newName === "") {
        showToast("Please enter a name.");
        return;
    }


    data.playerName = newName.substring(0, 20);


    renderAll();


    input.value = "";

    showToast("Profile updated successfully!");
}


// =============================================
// NEXT DAY (demo button - replaces real dates)
// =============================================

function startNextDay() {

    // Missing a day breaks the streak
    if (!data.doneToday) {
        data.streak = 0;
    }

    data.doneToday = false;

    data.day += 1;


    // Daily quests become available again
    for (const quest of data.quests) {
        quest.completed = false;
    }


    renderAll();

    showToast("🌅 Day " + data.day + " begins. Quests are ready again!");
}


// =============================================
// RESET DATA
// =============================================

function resetProgress() {

    const confirmReset = confirm(
        "Are you sure you want to reset all LevelUp progress? This cannot be undone."
    );


    if (!confirmReset) {
        return;
    }


    data = createFreshData();

    renderAll();

    showToast("Your demo progress has been reset.");
}


// =============================================
// INITIAL START
// =============================================

renderAll();

showToast("⚡ Welcome to LevelUp! Start your first quest.");