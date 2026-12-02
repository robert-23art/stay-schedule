/* =========================================================
   STAY SCHEDULED
   MAIN APPLICATION SCRIPT
========================================================= */

/* =========================================================
   STORAGE
========================================================= */

const STORAGE_KEY = "stayScheduledDataV2";


/* =========================================================
   DEFAULT DATA
   Nieuwe gebruiker begint leeg.
========================================================= */

const DEFAULT_DATA = {
    routines: [],
    goals: [],

    stats: {
        focusMinutesToday: 0,
        focusSessionsThisWeek: 0
    },

    history: {},

    focus: {
        selectedMinutes: 25,
        remainingSeconds: 0,
        running: false,
        startedAt: null
    }
};


/* =========================================================
   GLOBAL STATE
========================================================= */

let appData = loadData();
let focusInterval = null;


/* =========================================================
   DATA HELPERS
========================================================= */

function loadData() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) {
            return structuredClone(DEFAULT_DATA);
        }

        const parsed = JSON.parse(saved);

        return {
            ...structuredClone(DEFAULT_DATA),
            ...parsed,
            stats: {
                ...DEFAULT_DATA.stats,
                ...(parsed.stats || {})
            },
            focus: {
                ...DEFAULT_DATA.focus,
                ...(parsed.focus || {})
            }
        };

    } catch (error) {
        console.error("Could not load Stay Scheduled data:", error);
        return structuredClone(DEFAULT_DATA);
    }
}


function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
}


function generateId(prefix = "id") {
    return (
        prefix +
        "_" +
        Date.now().toString(36) +
        "_" +
        Math.random().toString(36).substring(2, 8)
    );
}


function todayKey() {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


function getDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


function getHistoryDay(key = todayKey()) {
    if (!appData.history[key]) {
        appData.history[key] = {
            completedTasks: 0,
            totalTasks: 0,
            completedRoutines: 0
        };
    }

    return appData.history[key];
}


/* =========================================================
   ROUTINE HELPERS
========================================================= */

function getRoutineProgress(routine) {
    const total = routine.tasks.length;

    if (total === 0) {
        return {
            completed: 0,
            total: 0,
            percentage: 0
        };
    }

    const completed = routine.tasks.filter(task => task.completed).length;

    return {
        completed,
        total,
        percentage: Math.round((completed / total) * 100)
    };
}


function getRoutineStatus(routine) {
    const progress = getRoutineProgress(routine);

    if (progress.total === 0) {
        return "not-started";
    }

    if (progress.percentage === 100) {
        return "completed";
    }

    if (progress.completed > 0) {
        return "in-progress";
    }

    return "not-started";
}


function getRoutineStatusText(routine) {
    const status = getRoutineStatus(routine);

    if (status === "completed") {
        return "Completed";
    }

    if (status === "in-progress") {
        return "In Progress";
    }

    return "Not Started";
}


function getTodayTaskStats() {
    let total = 0;
    let completed = 0;

    appData.routines.forEach(routine => {
        routine.tasks.forEach(task => {
            total++;

            if (task.completed) {
                completed++;
            }
        });
    });

    return {
        total,
        completed,
        percentage: total === 0
            ? 0
            : Math.round((completed / total) * 100)
    };
}


function getLifetimeCompletedTasks() {
    return Object.values(appData.history).reduce(
        (total, day) => total + (day.completedTasks || 0),
        0
    );
}


function getLifetimeCompletedRoutines() {
    return Object.values(appData.history).reduce(
        (total, day) => total + (day.completedRoutines || 0),
        0
    );
}


/* =========================================================
   GOAL HELPERS
========================================================= */

function getGoalProgress(goal) {
    if (!goal.target || goal.target <= 0) {
        return 0;
    }

    return Math.min(
        100,
        Math.round((goal.current / goal.target) * 100)
    );
}


function getGoalRemaining(goal) {
    return Math.max(0, goal.target - goal.current);
}


function getGoalUnitText(goal, value) {
    const unit = goal.unit || "";

    return `${value}${unit ? " " + unit : ""}`;
}


function getAverageGoalProgress() {
    if (appData.goals.length === 0) {
        return 0;
    }

    const total = appData.goals.reduce(
        (sum, goal) => sum + getGoalProgress(goal),
        0
    );

    return Math.round(total / appData.goals.length);
}


/* =========================================================
   STREAK
========================================================= */

function getCurrentStreak() {
    let streak = 0;
    const date = new Date();

    while (true) {
        const key = getDateKey(date);
        const day = appData.history[key];

        if (!day || !day.completedTasks || day.completedTasks <= 0) {
            break;
        }

        streak++;

        date.setDate(date.getDate() - 1);
    }

    return streak;
}


/* =========================================================
   CATEGORY HELPERS
========================================================= */

function normalizeCategory(category) {
    return String(category || "")
        .toLowerCase()
        .replace(/\s+/g, "-");
}


function getCategoryStats() {
    const categories = {};

    appData.routines.forEach(routine => {
        const category = routine.category || "Custom";

        if (!categories[category]) {
            categories[category] = {
                total: 0,
                completed: 0
            };
        }

        routine.tasks.forEach(task => {
            categories[category].total++;

            if (task.completed) {
                categories[category].completed++;
            }
        });
    });

    return categories;
}


/* =========================================================
   HISTORY UPDATE
========================================================= */

function updateTodayHistory() {
    const stats = getTodayTaskStats();
    const day = getHistoryDay();

    day.completedTasks = stats.completed;
    day.totalTasks = stats.total;

    day.completedRoutines = appData.routines.filter(
        routine => getRoutineStatus(routine) === "completed"
    ).length;

    saveData();
}


/* =========================================================
   GENERAL DOM HELPERS
========================================================= */

function createElement(tag, className = "", text = "") {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== "") {
        element.textContent = text;
    }

    return element;
}


function clearElement(element) {
    while (element.firstChild) {
        element.removeChild(element.firstChild);
    }
}


function findSectionByHeading(text) {
    const sections = document.querySelectorAll(
        "section, .section, .routines-section, .goals-section"
    );

    return [...sections].find(section => {
        const heading = section.querySelector("h1, h2, h3");

        return heading &&
            heading.textContent.trim().toLowerCase().includes(
                text.toLowerCase()
            );
    });
}


/* =========================================================
   EMPTY STATE
========================================================= */

function createEmptyState({
    icon = "＋",
    title,
    description,
    buttonText,
    action
}) {
    const wrapper = createElement("div", "empty-state");

    const iconElement = createElement(
        "div",
        "empty-state-icon",
        icon
    );

    const content = createElement(
        "div",
        "empty-state-content"
    );

    const titleElement = createElement(
        "h3",
        "",
        title
    );

    const descriptionElement = createElement(
        "p",
        "",
        description
    );

    content.appendChild(titleElement);
    content.appendChild(descriptionElement);

    wrapper.appendChild(iconElement);
    wrapper.appendChild(content);

    if (buttonText) {
        const button = createElement(
            "button",
            "empty-state-button",
            buttonText
        );

        button.type = "button";

        if (action) {
            button.dataset.action = action;
        }

        wrapper.appendChild(button);
    }

    return wrapper;
}


/* =========================================================
   HOME PAGE
========================================================= */

function renderHome() {
    if (!document.querySelector(".home-top-bar")) {
        return;
    }

    renderHomeProfile();
    renderHomeSchedule();
    renderHomeProgress();
    renderHomeGoals();
    renderHomeStreak();
}


function renderHomeProfile() {
    const profileName = document.querySelector(".profile-name");

    if (profileName) {
        profileName.textContent = "Robert";
    }
}


function renderHomeStreak() {
    const streakNumber = document.querySelector(".streak-number");

    if (streakNumber) {
        streakNumber.textContent = getCurrentStreak();
    }
}


function renderHomeSchedule() {
    const sections = document.querySelectorAll(".section");

    const scheduleSection = [...sections].find(section => {
        const heading = section.querySelector(".section-header h2");

        return heading &&
            heading.textContent.toLowerCase().includes("schedule");
    });

    if (!scheduleSection) {
        return;
    }

    const header = scheduleSection.querySelector(".section-header");

    clearElementExcept(scheduleSection, header);

    if (appData.routines.length === 0) {
        scheduleSection.appendChild(
            createEmptyState({
                icon: "＋",
                title: "Your day starts here",
                description:
                    "Create your first routine and build a schedule that works for you.",
                buttonText: "Create Routine",
                action: "new-routine"
            })
        );

        return;
    }

    appData.routines.slice(0, 3).forEach(routine => {
        scheduleSection.appendChild(
            createHomeRoutineCard(routine)
        );
    });

    if (appData.routines.length > 3) {
        const seeAll = createElement(
            "button",
            "see-all",
            "See all routines"
        );

        seeAll.type = "button";
        seeAll.dataset.action = "open-routines";

        scheduleSection.appendChild(seeAll);
    }
}


function clearElementExcept(parent, keepElement) {
    [...parent.children].forEach(child => {
        if (child !== keepElement) {
            child.remove();
        }
    });
}


/* =========================================================
   HOME ROUTINE CARD
========================================================= */

function createHomeRoutineCard(routine) {
    const article = createElement(
        "article",
        `routine-card ${normalizeCategory(routine.category)}`
    );

    const progress = getRoutineProgress(routine);
    const status = getRoutineStatus(routine);

    const top = createElement("div", "routine-top");

    const icon = createElement(
        "div",
        "routine-icon",
        getCategoryIcon(routine.category)
    );

    const titleArea = createElement("div");

    const title = createElement(
        "h3",
        "routine-title",
        routine.name
    );

    const category = createElement(
        "p",
        "",
        `${routine.category || "Custom"}${routine.time ? " • " + routine.time : ""}`
    );

    titleArea.appendChild(title);
    titleArea.appendChild(category);

    const moreButton = createElement(
        "button",
        "more-button",
        "•••"
    );

    moreButton.type = "button";
    moreButton.dataset.action = "delete-routine";
    moreButton.dataset.id = routine.id;
    moreButton.setAttribute(
        "aria-label",
        `Delete ${routine.name}`
    );

    top.appendChild(icon);
    top.appendChild(titleArea);
    top.appendChild(moreButton);

    const progressWrapper = createElement(
        "div",
        "routine-progress"
    );

    const progressInfo = createElement(
        "div",
        "progress-info"
    );

    const progressText = createElement(
        "span",
        "",
        `${progress.completed} of ${progress.total} tasks`
    );

    const percentageText = createElement(
        "span",
        "",
        `${progress.percentage}%`
    );

    progressInfo.appendChild(progressText);
    progressInfo.appendChild(percentageText);

    const bar = createElement(
        "div",
        "progress-bar"
    );

    const fill = createElement(
        "div",
        "progress-fill"
    );

    fill.style.width = `${progress.percentage}%`;

    bar.appendChild(fill);
    progressWrapper.appendChild(progressInfo);
    progressWrapper.appendChild(bar);

    const tasksWrapper = createElement(
        "div",
        "routine-tasks"
    );

    routine.tasks.forEach(task => {
        const taskElement = createElement(
            "div",
            `routine-task ${task.completed ? "completed" : ""}`
        );

        const checkbox = createElement(
            "button",
            `task-checkbox ${task.completed ? "checked" : ""}`
        );

        checkbox.type = "button";
        checkbox.dataset.action = "toggle-task";
        checkbox.dataset.routineId = routine.id;
        checkbox.dataset.taskId = task.id;

        checkbox.innerHTML = task.completed ? "✓" : "";

        const text = createElement(
            "span",
            "",
            task.name
        );

        taskElement.appendChild(checkbox);
        taskElement.appendChild(text);

        tasksWrapper.appendChild(taskElement);
    });

    const bottom = createElement(
        "div",
        "routine-bottom"
    );

    const statusElement = createElement(
        "div",
        `status ${status}`
    );

    const dot = createElement(
        "span",
        "status-dot"
    );

    statusElement.appendChild(dot);
    statusElement.appendChild(
        document.createTextNode(getRoutineStatusText(routine))
    );

    const openButton = createElement(
        "button",
        "open-routine",
        "Open"
    );

    openButton.type = "button";
    openButton.dataset.action = "open-routine-detail";
    openButton.dataset.id = routine.id;

    bottom.appendChild(statusElement);
    bottom.appendChild(openButton);

    article.appendChild(top);
    article.appendChild(progressWrapper);
    article.appendChild(tasksWrapper);
    article.appendChild(bottom);

    return article;
}


/* =========================================================
   HOME PROGRESS
========================================================= */

function renderHomeProgress() {
    const cards = document.querySelectorAll(".progress-card");

    if (!cards.length) {
        return;
    }

    const stats = getTodayTaskStats();

    cards.forEach(card => {
        const percentage = card.querySelector(".progress-percentage");
        const fill = card.querySelector(".large-progress-fill");
        const description = card.querySelector(".progress-main p");

        if (percentage) {
            percentage.textContent = `${stats.percentage}%`;
        }

        if (fill) {
            fill.style.width = `${stats.percentage}%`;
        }

        if (description) {
            description.textContent =
                `${stats.completed} of ${stats.total} tasks completed today`;
        }
    });
}


/* =========================================================
   HOME GOALS
========================================================= */

function renderHomeGoals() {
    const sections = document.querySelectorAll(".section");

    const goalSection = [...sections].find(section => {
        const heading = section.querySelector(".section-header h2");

        return heading &&
            heading.textContent.toLowerCase().includes("goals");
    });

    if (!goalSection) {
        return;
    }

    const header = goalSection.querySelector(".section-header");

    clearElementExcept(goalSection, header);

    if (appData.goals.length === 0) {
        goalSection.appendChild(
            createEmptyState({
                icon: "◎",
                title: "No active goals yet",
                description:
                    "Set a goal, keep moving forward, and watch your progress grow.",
                buttonText: "Create Goal",
                action: "new-goal"
            })
        );

        return;
    }

    appData.goals.slice(0, 2).forEach(goal => {
        goalSection.appendChild(
            createHomeGoalCard(goal)
        );
    });

    if (appData.goals.length > 2) {
        const seeAll = createElement(
            "button",
            "see-all",
            "See all goals"
        );

        seeAll.type = "button";
        seeAll.dataset.action = "open-goals";

        goalSection.appendChild(seeAll);
    }
}


function createHomeGoalCard(goal) {
    const card = createElement(
        "div",
        `goal-card ${normalizeCategory(goal.category)}`
    );

    const progress = getGoalProgress(goal);

    const top = createElement(
        "div",
        "goal-card-top"
    );

    const icon = createElement(
        "div",
        "goal-icon",
        getGoalIcon(goal.category)
    );

    const info = createElement(
        "div",
        "goal-info"
    );

    const category = createElement(
        "span",
        "goal-category",
        goal.category
    );

    const title = createElement(
        "h3",
        "",
        goal.name
    );

    const description = createElement(
        "p",
        "",
        goal.description || "Keep working toward your goal."
    );

    info.appendChild(category);
    info.appendChild(title);
    info.appendChild(description);

    top.appendChild(icon);
    top.appendChild(info);

    const numbers = createElement(
        "div",
        "goal-numbers"
    );

    numbers.appendChild(
        createElement(
            "strong",
            "",
            getGoalUnitText(goal, goal.current)
        )
    );

    numbers.appendChild(
        createElement(
            "span",
            "",
            `/ ${getGoalUnitText(goal, goal.target)}`
        )
    );

    const progressBar = createElement(
        "div",
        "goal-progress"
    );

    const fill = createElement(
        "div",
        "goal-progress-fill"
    );

    fill.style.width = `${progress}%`;

    progressBar.appendChild(fill);

    const actions = createElement(
        "div",
        "goal-card-bottom"
    );

    const percentage = createElement(
        "span",
        "",
        `${progress}%`
    );

    const updateButton = createElement(
        "button",
        "open-routine",
        "Update"
    );

    updateButton.type = "button";
    updateButton.dataset.action = "update-goal";
    updateButton.dataset.id = goal.id;

    actions.appendChild(percentage);
    actions.appendChild(updateButton);

    card.appendChild(top);
    card.appendChild(numbers);
    card.appendChild(progressBar);
    card.appendChild(actions);

    return card;
}


/* =========================================================
   ROUTINES PAGE
========================================================= */

function renderRoutinesPage() {
    const page = document.querySelector(".routines-page");

    if (!page) {
        return;
    }

    const section = page.querySelector(".routines-section");

    if (!section) {
        return;
    }

    const header = section.querySelector(".routines-section-header");

    clearElementExcept(section, header);

    const count = page.querySelector(".routine-count");

    if (count) {
        count.textContent = appData.routines.length;
    }

    if (appData.routines.length === 0) {
        section.appendChild(
            createEmptyState({
                icon: "＋",
                title: "Your routines are waiting",
                description:
                    "Create your first routine and build a schedule that fits your day.",
                buttonText: "New Routine",
                action: "new-routine"
            })
        );

        return;
    }

    const activeFilter =
        document.querySelector(".filter-button.active");

    const filter = activeFilter
        ? activeFilter.textContent.trim()
        : "All";

    const filtered = filter === "All"
        ? appData.routines
        : appData.routines.filter(
            routine =>
                routine.category.toLowerCase() ===
                filter.toLowerCase()
        );

    if (filtered.length === 0) {
        section.appendChild(
            createEmptyState({
                icon: "⌕",
                title: "Nothing here yet",
                description:
                    `You don't have any ${filter.toLowerCase()} routines yet.`,
                buttonText: "New Routine",
                action: "new-routine"
            })
        );

        return;
    }

    filtered.forEach(routine => {
        section.appendChild(
            createRoutinePageCard(routine)
        );
    });
}


function createRoutinePageCard(routine) {
    const card = createElement(
        "article",
        `routine-page-card ${normalizeCategory(routine.category)}`
    );

    const progress = getRoutineProgress(routine);
    const status = getRoutineStatus(routine);

    const top = createElement(
        "div",
        "routine-page-top"
    );

    const icon = createElement(
        "div",
        "routine-page-icon",
        getCategoryIcon(routine.category)
    );

    const titleArea = createElement(
        "div",
        "routine-page-title"
    );

    const title = createElement(
        "h3",
        "",
        routine.name
    );

    const meta = createElement(
        "p",
        "",
        `${routine.category || "Custom"}${routine.time ? " • " + routine.time : ""}`
    );

    titleArea.appendChild(title);
    titleArea.appendChild(meta);

    const more = createElement(
        "button",
        "routine-more",
        "•••"
    );

    more.type = "button";
    more.dataset.action = "delete-routine";
    more.dataset.id = routine.id;

    top.appendChild(icon);
    top.appendChild(titleArea);
    top.appendChild(more);

    const progressArea = createElement(
        "div",
        "routine-page-progress"
    );

    const progressInfo = createElement(
        "div",
        "routine-page-progress-info"
    );

    progressInfo.appendChild(
        createElement(
            "span",
            "",
            `${progress.completed} of ${progress.total} tasks`
        )
    );

    progressInfo.appendChild(
        createElement(
            "span",
            "",
            `${progress.percentage}%`
        )
    );

    const bar = createElement(
        "div",
        "routine-page-progress-bar"
    );

    const fill = createElement(
        "div",
        `routine-page-progress-fill ${status === "completed" ? "completed" : ""}`
    );

    fill.style.width = `${progress.percentage}%`;

    bar.appendChild(fill);

    progressArea.appendChild(progressInfo);
    progressArea.appendChild(bar);

    const taskList = createElement(
        "div",
        "routine-tasks"
    );

    routine.tasks.forEach(task => {
        const taskElement = createElement(
            "div",
            `routine-task ${task.completed ? "completed" : ""}`
        );

        const checkbox = createElement(
            "button",
            `task-checkbox ${task.completed ? "checked" : ""}`
        );

        checkbox.type = "button";
        checkbox.dataset.action = "toggle-task";
        checkbox.dataset.routineId = routine.id;
        checkbox.dataset.taskId = task.id;

        checkbox.textContent = task.completed ? "✓" : "";

        const text = createElement(
            "span",
            "",
            task.name
        );

        taskElement.appendChild(checkbox);
        taskElement.appendChild(text);

        taskList.appendChild(taskElement);
    });

    const bottom = createElement(
        "div",
        "routine-page-bottom"
    );

    const statusElement = createElement(
        "span",
        `routine-status ${status}`,
        getRoutineStatusText(routine)
    );

    const openButton = createElement(
        "button",
        "routine-open",
        "Open"
    );

    openButton.type = "button";
    openButton.dataset.action = "open-routine-detail";
    openButton.dataset.id = routine.id;

    bottom.appendChild(statusElement);
    bottom.appendChild(openButton);

    card.appendChild(top);
    card.appendChild(progressArea);
    card.appendChild(taskList);
    card.appendChild(bottom);

    return card;
}


/* =========================================================
   ROUTINE FILTERS
========================================================= */

function setupRoutineFilters() {
    const filters = document.querySelectorAll(".filter-button");

    filters.forEach(button => {
        button.addEventListener("click", () => {
            filters.forEach(item =>
                item.classList.remove("active")
            );

            button.classList.add("active");

            renderRoutinesPage();
        });
    });
}


/* =========================================================
   PROGRESS PAGE
========================================================= */

function renderProgressPage() {
    const page = document.querySelector(".progress-page");

    if (!page) {
        return;
    }

    const today = getTodayTaskStats();

    updateProgressCircle(today.percentage);
    updateProgressDescription(today);
    updateProgressStats();
    updateWeekGraph();
    updateCategoryProgress();
    updateAchievements();
}


/* =========================================================
   TODAY'S PROGRESS CIRCLE
========================================================= */

function updateProgressCircle(percentage) {

    const circle = document.querySelector(".progress-circle");

    if (!circle) {
        return;
    }

    /*
       In jouw HTML staat:

       <span>0</span>
       <small>%</small>

       Daarom mag hier alleen het getal komen.
    */

    const number = circle.querySelector("span");

    if (number) {
        number.textContent = percentage;
    }


    /*
       Ook de grote 0% linksboven aanpassen.
    */

    const mainCard = document.querySelector(
        ".progress-main-card"
    );

    if (mainCard) {

        const heading = mainCard.querySelector(
            ".progress-main-top h2"
        );

        if (heading) {
            heading.textContent = `${percentage}%`;
        }
    }


    /*
       Voor CSS die eventueel --progress gebruikt.
    */

    circle.style.setProperty(
        "--progress",
        `${percentage}%`
    );
}


/* =========================================================
   TODAY'S PROGRESS DESCRIPTION
========================================================= */

function updateProgressDescription(today) {

    const card = document.querySelector(
        ".progress-main-card"
    );

    if (!card) {
        return;
    }


    const description = card.querySelector(
        ".progress-description"
    );

    if (description) {

        if (today.total === 0) {

            description.textContent =
                "Create a routine to start tracking your progress.";

        } else if (today.completed === today.total) {

            description.textContent =
                "Perfect day — every task is complete!";

        } else {

            description.textContent =
                `${today.completed} of ${today.total} tasks completed today`;

        }
    }


    /*
       Grote voortgangsbalk
    */

    const fill = card.querySelector(
        ".progress-bar.large .progress-fill"
    );

    if (fill) {
        fill.style.width = `${today.percentage}%`;
    }
}


/* =========================================================
   STATS
========================================================= */

function updateProgressStats() {

    const statCards = document.querySelectorAll(
        ".stat-card"
    );

    const values = [
        getCurrentStreak(),
        getLifetimeCompletedTasks(),
        getLifetimeCompletedRoutines(),
        getLifetimeCompletionRate()
    ];


    statCards.forEach((card, index) => {

        const number = card.querySelector(
            ".stat-number"
        );

        if (!number) {
            return;
        }


        if (index === 3) {

            number.textContent =
                `${values[index]}%`;

        } else {

            number.textContent =
                values[index];

        }

    });
}


/* =========================================================
   LIFETIME COMPLETION RATE
========================================================= */

function getLifetimeCompletionRate() {

    const historyDays = Object.values(
        appData.history
    );


    const total = historyDays.reduce(
        (sum, day) =>
            sum + (day.totalTasks || 0),
        0
    );


    const completed = historyDays.reduce(
        (sum, day) =>
            sum + (day.completedTasks || 0),
        0
    );


    if (total === 0) {
        return 0;
    }


    return Math.round(
        (completed / total) * 100
    );
}


/* =========================================================
   WEEK GRAPH
========================================================= */

function updateWeekGraph() {

    const weekCard = document.querySelector(
        ".week-card"
    );

    if (!weekCard) {
        return;
    }


    const dayCards = weekCard.querySelectorAll(
        ".day-progress"
    );

    if (!dayCards.length) {
        return;
    }


    /*
       Bepaal maandag van de huidige week.
       Daardoor blijven Mon → Sun altijd correct.
    */

    const today = new Date();

    const currentDay = today.getDay();

    const mondayOffset =
        currentDay === 0
            ? -6
            : 1 - currentDay;


    const monday = new Date(today);

    monday.setDate(
        today.getDate() + mondayOffset
    );


    const dayNames = [
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat",
        "Sun"
    ];


    dayCards.forEach((card, index) => {

        const date = new Date(monday);

        date.setDate(
            monday.getDate() + index
        );


        const key = getDateKey(date);

        const day = appData.history[key];


        const percentage =
            day && day.totalTasks > 0
                ? Math.round(
                    (day.completedTasks / day.totalTasks) *
                    100
                )
                : 0;


        /*
           Dagnaam correct instellen.
        */

        const label = card.querySelector(
            ":scope > span"
        );

        if (label) {
            label.textContent =
                dayNames[index];
        }


        /*
           Verticale balk.
           Alleen height aanpassen, niet width.
        */

        const bar = card.querySelector(
            ".day-bar"
        );

        if (bar) {

            const fill = bar.querySelector(
                ":scope > div"
            );

            if (fill) {
                fill.style.height =
                    `${percentage}%`;

                fill.style.width = "100%";
            }
        }


        /*
           Eventueel percentage-label,
           als je die later aan HTML toevoegt.
        */

        const percentageText =
            card.querySelector(
                ".day-percentage"
            );

        if (percentageText) {
            percentageText.textContent =
                `${percentage}%`;
        }

    });
}


/* =========================================================
   CATEGORY PROGRESS
========================================================= */

function updateCategoryProgress() {

    const categoryStats =
        getCategoryStats();

    const rows =
        document.querySelectorAll(
            ".category-row"
        );


    rows.forEach(row => {

        /*
           In jouw HTML staat de categorie in <strong>.
        */

        const label = row.querySelector(
            "strong"
        );

        if (!label) {
            return;
        }


        const categoryName =
            label.textContent.trim();


        const key = Object.keys(
            categoryStats
        ).find(category =>
            category.toLowerCase() ===
            categoryName.toLowerCase()
        );


        const stats = key
            ? categoryStats[key]
            : {
                total: 0,
                completed: 0
            };


        const percentage =
            stats.total === 0
                ? 0
                : Math.round(
                    (stats.completed /
                        stats.total) * 100
                );


        /*
           "12 completed" gedeelte
        */

        const details =
            row.querySelector(
                "div:first-child span"
            );

        if (details) {

            details.textContent =
                `${stats.completed} completed`;
        }


        /*
           Progress bar.
           Jouw HTML gebruikt gewoon .progress-fill.
        */

        const fill =
            row.querySelector(
                ".category-progress .progress-fill"
            );

        if (fill) {

            fill.style.width =
                `${percentage}%`;
        }


        /*
           Percentage rechts van de bar
        */

        const percentageText =
            row.querySelector(
                ".category-progress > span"
            );

        if (percentageText) {

            percentageText.textContent =
                `${percentage}%`;
        }

    });
}


/* =========================================================
   ACHIEVEMENTS
========================================================= */

function updateAchievements() {

    const badges =
        document.querySelectorAll(
            ".achievement-badge"
        );


    const streak =
        getCurrentStreak();

    const tasks =
        getLifetimeCompletedTasks();

    const routines =
        getLifetimeCompletedRoutines();

    const today =
        getTodayTaskStats();


    badges.forEach(badge => {

        const text =
            badge.textContent
                .toLowerCase();


        let unlocked = false;


        /*
           STREAK ACHIEVEMENTS
        */

        if (text.includes("7 day streak")) {

            unlocked =
                streak >= 7;

        } else if (
            text.includes("14 day streak")
        ) {

            unlocked =
                streak >= 14;

        } else if (
            text.includes("30 day streak")
        ) {

            unlocked =
                streak >= 30;


        /*
           TASK ACHIEVEMENTS
        */

        } else if (
            text.includes("100 tasks")
        ) {

            unlocked =
                tasks >= 100;

        } else if (
            text.includes("250 tasks")
        ) {

            unlocked =
                tasks >= 250;

        } else if (
            text.includes("500 tasks")
        ) {

            unlocked =
                tasks >= 500;


        /*
           ROUTINE ACHIEVEMENT
        */

        } else if (
            text.includes("10 routines")
        ) {

            unlocked =
                routines >= 10;


        /*
           PERFECT DAY
        */

        } else if (
            text.includes("perfect day")
        ) {

            unlocked =
                today.total > 0 &&
                today.completed ===
                today.total;


        /*
           FIRST WEEK
        */

        } else if (
            text.includes("first week")
        ) {

            unlocked =
                streak >= 7;


        /*
           EARLY BIRD
        */

        } else if (
            text.includes("early bird")
        ) {

            /*
               Voorlopig nog niet automatisch.
               Dit kunnen we later koppelen aan
               het voltooien van een ochtendroutine
               vóór een bepaalde tijd.
            */

            unlocked = false;


        /*
           FOCUS MASTER
        */

        } else if (
            text.includes("focus master")
        ) {

            unlocked =
                appData.stats.focusSessionsThisWeek >= 10;


        /*
           PERFECT WEEK
        */

        } else if (
            text.includes("perfect week")
        ) {

            unlocked =
                checkPerfectWeek();

        }


        /*
           Visueel unlocken / locken
        */

        if (unlocked) {

            badge.classList.remove(
                "locked"
            );

        } else {

            badge.classList.add(
                "locked"
            );

        }

    });
}


/* =========================================================
   PERFECT WEEK CHECK
========================================================= */

function checkPerfectWeek() {

    const today = new Date();

    const currentDay =
        today.getDay();

    const mondayOffset =
        currentDay === 0
            ? -6
            : 1 - currentDay;


    const monday =
        new Date(today);

    monday.setDate(
        today.getDate() + mondayOffset
    );


    /*
       Een week telt alleen als er
       daadwerkelijk taken waren op die dag
       én alle taken compleet waren.
    */

    for (let i = 0; i < 7; i++) {

        const date =
            new Date(monday);

        date.setDate(
            monday.getDate() + i
        );


        const key =
            getDateKey(date);

        const day =
            appData.history[key];


        if (
            !day ||
            day.totalTasks === 0 ||
            day.completedTasks !==
                day.totalTasks
        ) {

            return false;
        }
    }


    return true;
}

/* =========================================================
   GOALS PAGE
========================================================= */

function renderGoalsPage() {
    const page = document.querySelector(".goals-page");

    if (!page) {
        return;
    }

    const sections = page.querySelectorAll(".goals-section");

    if (sections.length) {
        const activeSection = sections[0];
        const header =
            activeSection.querySelector(".goals-section-header");

        clearElementExcept(activeSection, header);

        if (appData.goals.length === 0) {
            activeSection.appendChild(
                createEmptyState({
                    icon: "◎",
                    title: "No goals yet",
                    description:
                        "Choose something you want to achieve and start tracking your progress.",
                    buttonText: "New Goal",
                    action: "new-goal"
                })
            );
        } else {
            appData.goals.forEach(goal => {
                activeSection.appendChild(
                    createGoalPageCard(goal)
                );
            });
        }
    }

    updateGoalSummary(page);
}


function createGoalPageCard(goal) {
    const progress = getGoalProgress(goal);

    const card = createElement(
        "article",
        `goal-card ${normalizeCategory(goal.category)}`
    );

    const top = createElement(
        "div",
        "goal-card-top"
    );

    const icon = createElement(
        "div",
        "goal-icon",
        getGoalIcon(goal.category)
    );

    const info = createElement(
        "div",
        "goal-info"
    );

    const category = createElement(
        "span",
        "goal-category",
        goal.category
    );

    const title = createElement(
        "h3",
        "",
        goal.name
    );

    const description = createElement(
        "p",
        "",
        goal.description || "Keep moving forward."
    );

    info.appendChild(category);
    info.appendChild(title);
    info.appendChild(description);

    const more = createElement(
        "button",
        "routine-more",
        "•••"
    );

    more.type = "button";
    more.dataset.action = "delete-goal";
    more.dataset.id = goal.id;

    top.appendChild(icon);
    top.appendChild(info);
    top.appendChild(more);

    const progressInfo = createElement(
        "div",
        "goal-progress-info"
    );

    progressInfo.appendChild(
        createElement(
            "span",
            "",
            `${getGoalUnitText(goal, goal.current)} / ${getGoalUnitText(goal, goal.target)}`
        )
    );

    progressInfo.appendChild(
        createElement(
            "span",
            "",
            `${progress}%`
        )
    );

    const progressBar = createElement(
        "div",
        "goal-progress-bar"
    );

    const fill = createElement(
        "div",
        "goal-progress-fill"
    );

    fill.style.width = `${progress}%`;

    progressBar.appendChild(fill);

    const bottom = createElement(
        "div",
        "goal-card-bottom"
    );

    const remaining = getGoalRemaining(goal);

    bottom.appendChild(
        createElement(
            "span",
            "",
            remaining === 0
                ? "Goal completed"
                : `${getGoalUnitText(goal, remaining)} remaining`
        )
    );

    const update = createElement(
        "button",
        "routine-open",
        "Update"
    );

    update.type = "button";
    update.dataset.action = "update-goal";
    update.dataset.id = goal.id;

    bottom.appendChild(update);

    card.appendChild(top);
    card.appendChild(progressInfo);
    card.appendChild(progressBar);
    card.appendChild(bottom);

    return card;
}


function updateGoalSummary(page) {
    const summaryCards = page.querySelectorAll(
        ".goal-summary-card"
    );

    const active = appData.goals.length;
    const average = getAverageGoalProgress();

    const values = [
        active,
        0,
        average,
        getGoalAchievements()
    ];

    summaryCards.forEach((card, index) => {
        const strong = card.querySelector("strong");

        if (strong) {
            strong.textContent = values[index];
        }
    });
}


function getGoalAchievements() {
    let count = 0;

    appData.goals.forEach(goal => {
        if (getGoalProgress(goal) >= 100) {
            count++;
        }
    });

    return count;
}


/* =========================================================
   FOCUS PAGE
========================================================= */

function renderFocusPage() {
    const page = document.querySelector(".focus-page");

    if (!page) {
        return;
    }

    updateFocusTimerDisplay();

    const taskCard = page.querySelector(".focus-task-card");

    if (taskCard) {
        const activeTask = findNextIncompleteTask();

        const title =
            taskCard.querySelector("h3");

        const description =
            taskCard.querySelector("p");

        if (activeTask) {
            if (title) {
                title.textContent = activeTask.task.name;
            }

            if (description) {
                description.textContent =
                    activeTask.routine.name +
                    (activeTask.routine.time
                        ? ` • ${activeTask.routine.time}`
                        : "");
            }
        } else {
            if (title) {
                title.textContent = "No active task";
            }

            if (description) {
                description.textContent =
                    "Create a routine and add tasks to start focusing.";
            }
        }
    }

    const statCards = page.querySelectorAll(
        ".focus-stat-card"
    );

    if (statCards[0]) {
        const number =
            statCards[0].querySelector("strong");

        if (number) {
            number.textContent =
                `${appData.stats.focusMinutesToday} min`;
        }
    }

    if (statCards[1]) {
        const number =
            statCards[1].querySelector("strong");

        if (number) {
            number.textContent =
                appData.stats.focusSessionsThisWeek;
        }
    }
}


function findNextIncompleteTask() {
    for (const routine of appData.routines) {
        for (const task of routine.tasks) {
            if (!task.completed) {
                return {
                    routine,
                    task
                };
            }
        }
    }

    return null;
}


/* =========================================================
   FOCUS TIMER
========================================================= */

function setupFocusTimer() {
    const page = document.querySelector(".focus-page");

    if (!page) {
        return;
    }

    const durationButtons =
        document.querySelectorAll(".focus-time-button");

    durationButtons.forEach(button => {
        button.addEventListener("click", () => {
            if (appData.focus.running) {
                return;
            }

            durationButtons.forEach(item =>
                item.classList.remove("active")
            );

            button.classList.add("active");

            const minutes = parseInt(
                button.textContent
            );

            if (!Number.isNaN(minutes)) {
                appData.focus.selectedMinutes = minutes;
                appData.focus.remainingSeconds =
                    minutes * 60;

                saveData();
                updateFocusTimerDisplay();
            }
        });
    });

    const startButton =
        document.querySelector(".focus-start-button");

    if (startButton) {
        startButton.addEventListener("click", () => {
            toggleFocusTimer();
        });
    }

    if (appData.focus.running) {
        startFocusInterval();
    }
}


function toggleFocusTimer() {
    if (appData.focus.running) {
        stopFocusTimer(false);
    } else {
        startFocusTimer();
    }
}


function startFocusTimer() {
    if (
        !appData.focus.remainingSeconds ||
        appData.focus.remainingSeconds <= 0
    ) {
        appData.focus.remainingSeconds =
            appData.focus.selectedMinutes * 60;
    }

    appData.focus.running = true;
    appData.focus.startedAt = Date.now();

    saveData();

    startFocusInterval();
    renderFocusPage();
}


function startFocusInterval() {
    clearInterval(focusInterval);

    focusInterval = setInterval(() => {
        if (!appData.focus.running) {
            clearInterval(focusInterval);
            return;
        }

        appData.focus.remainingSeconds--;

        updateFocusTimerDisplay();

        if (appData.focus.remainingSeconds <= 0) {
            finishFocusTimer();
        }
    }, 1000);
}


function stopFocusTimer(save = true) {
    appData.focus.running = false;
    appData.focus.startedAt = null;

    clearInterval(focusInterval);
    focusInterval = null;

    if (save) {
        saveData();
    }

    updateFocusTimerDisplay();
}


function finishFocusTimer() {
    appData.focus.running = false;
    appData.focus.remainingSeconds = 0;
    appData.focus.startedAt = null;

    appData.stats.focusMinutesToday +=
        appData.focus.selectedMinutes;

    appData.stats.focusSessionsThisWeek++;

    saveData();

    clearInterval(focusInterval);
    focusInterval = null;

    updateFocusTimerDisplay();
    renderFocusPage();

    alert("Focus session complete. Nice work!");
}


function updateFocusTimerDisplay() {
    const timer = document.querySelector(".focus-timer");

    if (!timer) {
        return;
    }

    const totalSeconds =
        Math.max(0, appData.focus.remainingSeconds);

    const minutes = Math.floor(
        totalSeconds / 60
    );

    const seconds = totalSeconds % 60;

    timer.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    const button =
        document.querySelector(".focus-start-button");

    if (button) {
        button.textContent =
            appData.focus.running
                ? "Pause Focus"
                : "Start Focus";
    }
}


/* =========================================================
   MODAL SYSTEM
========================================================= */

function createModal(title) {
    closeModal();

    const overlay = createElement(
        "div",
        "app-modal-overlay"
    );

    const modal = createElement(
        "div",
        "app-modal"
    );

    const header = createElement(
        "div",
        "app-modal-header"
    );

    const heading = createElement(
        "h2",
        "",
        title
    );

    const close = createElement(
        "button",
        "app-modal-close",
        "×"
    );

    close.type = "button";
    close.dataset.action = "close-modal";

    header.appendChild(heading);
    header.appendChild(close);

    const body = createElement(
        "div",
        "app-modal-body"
    );

    modal.appendChild(header);
    modal.appendChild(body);
    overlay.appendChild(modal);

    document.body.appendChild(overlay);

    return {
        overlay,
        modal,
        body
    };
}


function closeModal() {
    const modal = document.querySelector(
        ".app-modal-overlay"
    );

    if (modal) {
        modal.remove();
    }
}


/* =========================================================
   NEW ROUTINE MODAL
========================================================= */

function openNewRoutineModal() {
    const modal = createModal(
        "Create a new routine"
    );

    const form = createElement(
        "form",
        "app-form"
    );

    const nameGroup = createFormGroup(
        "Routine name",
        "text",
        "routine-name",
        "e.g. Morning Routine",
        true
    );

    const categoryGroup = createSelectGroup(
        "Category",
        "routine-category",
        [
            "Morning",
            "Fitness",
            "School",
            "Self Care",
            "Evening",
            "Productivity",
            "Health",
            "Custom"
        ]
    );

    const timeGroup = createFormGroup(
        "Time",
        "time",
        "routine-time",
        "",
        false
    );

    const tasksLabel = createElement(
        "label",
        "form-label",
        "Tasks"
    );

    const taskList = createElement(
        "div",
        "modal-task-list"
    );

    addTaskInput(taskList);

    const addTask = createElement(
        "button",
        "secondary-form-button",
        "+ Add task"
    );

    addTask.type = "button";

    addTask.addEventListener("click", () => {
        addTaskInput(taskList);
    });

    const actions = createElement(
        "div",
        "modal-actions"
    );

    const cancel = createElement(
        "button",
        "modal-cancel",
        "Cancel"
    );

    cancel.type = "button";

    cancel.addEventListener(
        "click",
        closeModal
    );

    const create = createElement(
        "button",
        "modal-submit",
        "Create Routine"
    );

    create.type = "submit";

    actions.appendChild(cancel);
    actions.appendChild(create);

    form.appendChild(nameGroup);
    form.appendChild(categoryGroup);
    form.appendChild(timeGroup);
    form.appendChild(tasksLabel);
    form.appendChild(taskList);
    form.appendChild(addTask);
    form.appendChild(actions);

    form.addEventListener("submit", event => {
        event.preventDefault();

        const name =
            form.querySelector("#routine-name").value.trim();

        const category =
            form.querySelector("#routine-category").value;

        const time =
            form.querySelector("#routine-time").value;

        const taskInputs =
            taskList.querySelectorAll("input");

        const tasks = [...taskInputs]
            .map(input => input.value.trim())
            .filter(Boolean);

        if (!name) {
            alert("Give your routine a name.");
            return;
        }

        if (tasks.length === 0) {
            alert("Add at least one task.");
            return;
        }

        const routine = {
            id: generateId("routine"),
            name,
            category,
            time,
            tasks: tasks.map(task => ({
                id: generateId("task"),
                name: task,
                completed: false
            })),
            createdAt: new Date().toISOString()
        };

        appData.routines.push(routine);

        updateTodayHistory();
        saveData();

        closeModal();
        renderAll();
    });

    modal.body.appendChild(form);
}


function addTaskInput(container) {
    const wrapper = createElement(
        "div",
        "modal-task-input"
    );

    const input = createElement(
        "input"
    );

    input.type = "text";
    input.placeholder = "Task name";

    const remove = createElement(
        "button",
        "remove-task-button",
        "×"
    );

    remove.type = "button";

    remove.addEventListener("click", () => {
        wrapper.remove();
    });

    wrapper.appendChild(input);
    wrapper.appendChild(remove);

    container.appendChild(wrapper);

    input.focus();
}


/* =========================================================
   NEW GOAL MODAL
========================================================= */

function openNewGoalModal() {
    const modal = createModal(
        "Create a new goal"
    );

    const form = createElement(
        "form",
        "app-form"
    );

    const nameGroup = createFormGroup(
        "Goal name",
        "text",
        "goal-name",
        "e.g. Run 100 km",
        true
    );

    const categoryGroup = createSelectGroup(
        "Category",
        "goal-category",
        [
            "Running",
            "Fitness",
            "Focus",
            "School",
            "Health",
            "Personal"
        ]
    );

    const targetGroup = createFormGroup(
        "Target",
        "number",
        "goal-target",
        "e.g. 100",
        true
    );

    targetGroup.querySelector("input").min = "1";

    const unitGroup = createFormGroup(
        "Unit",
        "text",
        "goal-unit",
        "e.g. km, workouts, hours",
        false
    );

    const descriptionGroup = createFormGroup(
        "Description",
        "text",
        "goal-description",
        "What are you working toward?",
        false
    );

    const actions = createElement(
        "div",
        "modal-actions"
    );

    const cancel = createElement(
        "button",
        "modal-cancel",
        "Cancel"
    );

    cancel.type = "button";
    cancel.addEventListener(
        "click",
        closeModal
    );

    const create = createElement(
        "button",
        "modal-submit",
        "Create Goal"
    );

    create.type = "submit";

    actions.appendChild(cancel);
    actions.appendChild(create);

    form.appendChild(nameGroup);
    form.appendChild(categoryGroup);
    form.appendChild(targetGroup);
    form.appendChild(unitGroup);
    form.appendChild(descriptionGroup);
    form.appendChild(actions);

    form.addEventListener("submit", event => {
        event.preventDefault();

        const name =
            form.querySelector("#goal-name").value.trim();

        const category =
            form.querySelector("#goal-category").value;

        const target = Number(
            form.querySelector("#goal-target").value
        );

        const unit =
            form.querySelector("#goal-unit").value.trim();

        const description =
            form.querySelector("#goal-description").value.trim();

        if (!name) {
            alert("Give your goal a name.");
            return;
        }

        if (!target || target <= 0) {
            alert("Enter a valid target.");
            return;
        }

        const goal = {
            id: generateId("goal"),
            name,
            category,
            current: 0,
            target,
            unit,
            description,
            createdAt: new Date().toISOString()
        };

        appData.goals.push(goal);

        saveData();

        closeModal();
        renderAll();
    });

    modal.body.appendChild(form);
}


/* =========================================================
   EVENT HANDLING
========================================================= */

function setupGlobalEvents() {

    document.addEventListener("click", event => {

        const target = event.target.closest("[data-action]");

        if (!target) {
            return;
        }

        const action = target.dataset.action;

        switch (action) {

            case "open-progress":
                window.location.href = "progress.html";
                break;


            case "open-focus":
                window.location.href = "focus.html";
                break;


            case "new-routine":
                openNewRoutineModal();
                break;


            case "new-goal":
                openNewGoalModal();
                break;


            case "close-modal":
                closeModal();
                break;


            case "toggle-task":
                toggleTask(
                    target.dataset.routineId,
                    target.dataset.taskId
                );
                break;


            case "delete-routine":
                deleteRoutine(
                    target.dataset.id
                );
                break;


            case "delete-goal":
                deleteGoal(
                    target.dataset.id
                );
                break;


            case "update-goal":
                openUpdateGoalModal(
                    target.dataset.id
                );
                break;


            case "open-routines":
                window.location.href = "routines.html";
                break;


            case "open-goals":
                window.location.href = "goals.html";
                break;


            case "open-routine-detail":
                openRoutineDetail(
                    target.dataset.id
                );
                break;
        }
    });


    /* ESC = CLOSE MODAL */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeModal();
        }

    });


    /* CLICK OUTSIDE MODAL = CLOSE */

    document.addEventListener("click", event => {

        const overlay = event.target.closest(
            ".app-modal-overlay"
        );

        if (
            overlay &&
            event.target === overlay
        ) {
            closeModal();
        }

    });

}

/* =========================================================
   FORM HELPERS
========================================================= */

function createFormGroup(
    labelText,
    type,
    id,
    placeholder,
    required
) {
    const group = createElement(
        "div",
        "form-group"
    );

    const label = createElement(
        "label",
        "form-label",
        labelText
    );

    label.htmlFor = id;

    const input = createElement(
        "input"
    );

    input.type = type;
    input.id = id;
    input.name = id;
    input.placeholder = placeholder;

    if (required) {
        input.required = true;
    }

    group.appendChild(label);
    group.appendChild(input);

    return group;
}


function createSelectGroup(
    labelText,
    id,
    options
) {
    const group = createElement(
        "div",
        "form-group"
    );

    const label = createElement(
        "label",
        "form-label",
        labelText
    );

    label.htmlFor = id;

    const select = createElement(
        "select"
    );

    select.id = id;
    select.name = id;

    options.forEach(optionText => {
        const option = createElement(
            "option",
            "",
            optionText
        );

        option.value = optionText;

        select.appendChild(option);
    });

    group.appendChild(label);
    group.appendChild(select);

    return group;
}



/* =========================================================
   TASK ACTION
========================================================= */

function toggleTask(routineId, taskId) {
    const routine = appData.routines.find(
        item => item.id === routineId
    );

    if (!routine) {
        return;
    }

    const task = routine.tasks.find(
        item => item.id === taskId
    );

    if (!task) {
        return;
    }

    const wasCompleted = task.completed;

    task.completed = !task.completed;

    updateTodayHistory();

    /*
       Wanneer een taak voor het eerst wordt voltooid,
       blijft de daghistorie automatisch bijgewerkt.
    */

    saveData();
    renderAll();

    if (!wasCompleted && task.completed) {
        checkForCelebration(routine);
    }
}


function checkForCelebration(routine) {
    const progress = getRoutineProgress(routine);

    if (
        progress.total > 0 &&
        progress.completed === progress.total
    ) {
        /*
           Geen agressieve popup:
           alleen een subtiele browsermelding wanneer
           een routine helemaal klaar is.
        */

        console.log(
            `Routine completed: ${routine.name}`
        );
    }
}


/* =========================================================
   DELETE ROUTINE
========================================================= */

function deleteRoutine(id) {
    const routine = appData.routines.find(
        item => item.id === id
    );

    if (!routine) {
        return;
    }

    const confirmed = confirm(
        `Delete "${routine.name}"?`
    );

    if (!confirmed) {
        return;
    }

    appData.routines =
        appData.routines.filter(
            item => item.id !== id
        );

    updateTodayHistory();
    saveData();
    renderAll();
}


/* =========================================================
   DELETE GOAL
========================================================= */

function deleteGoal(id) {
    const goal = appData.goals.find(
        item => item.id === id
    );

    if (!goal) {
        return;
    }

    const confirmed = confirm(
        `Delete "${goal.name}"?`
    );

    if (!confirmed) {
        return;
    }

    appData.goals =
        appData.goals.filter(
            item => item.id !== id
        );

    saveData();
    renderAll();
}


/* =========================================================
   ROUTINE DETAIL
========================================================= */

function openRoutineDetail(id) {
    const routine = appData.routines.find(
        item => item.id === id
    );

    if (!routine) {
        return;
    }

    const modal = createModal(
        routine.name
    );

    const progress = getRoutineProgress(routine);

    const intro = createElement(
        "p",
        "routine-detail-intro",
        `${progress.completed} of ${progress.total} tasks completed`
    );

    modal.body.appendChild(intro);

    routine.tasks.forEach(task => {
        const row = createElement(
            "div",
            "modal-detail-task"
        );

        const checkbox = createElement(
            "button",
            `task-checkbox ${task.completed ? "checked" : ""}`,
            task.completed ? "✓" : ""
        );

        checkbox.type = "button";
        checkbox.dataset.action = "toggle-task";
        checkbox.dataset.routineId = routine.id;
        checkbox.dataset.taskId = task.id;

        const text = createElement(
            "span",
            "",
            task.name
        );

        row.appendChild(checkbox);
        row.appendChild(text);

        modal.body.appendChild(row);
    });

    const close = createElement(
        "button",
        "modal-submit",
        "Done"
    );

    close.type = "button";

    close.addEventListener(
        "click",
        closeModal
    );

    modal.body.appendChild(close);
}


/* =========================================================
   ICONS
========================================================= */

function getCategoryIcon(category) {
    const icons = {
        Morning: "☀",
        Fitness: "↗",
        School: "▣",
        "Self Care": "✦",
        Evening: "☾",
        Productivity: "✓",
        Health: "♡",
        Custom: "＋"
    };

    return icons[category] || "＋";
}


function getGoalIcon(category) {
    const icons = {
        Running: "↗",
        Fitness: "◈",
        Focus: "◉",
        School: "▣",
        Health: "♡",
        Personal: "◎"
    };

    return icons[category] || "◎";
}


/* =========================================================
   NAVIGATION
========================================================= */

function setupNavigation() {
    const links = {
        "progress image icon.png": "progress.html",
        "routine image icon.png": "routines.html",
        "home page icon.png": "index.html",
        "focus image icon.png": "focus.html",
        "goals image icon.png": "goals.html"
    };

    document.querySelectorAll(
        ".bottom-navigation .nav-item"
    ).forEach(item => {
        const image = item.querySelector("img");

        if (!image) {
            return;
        }

        const filename =
            image.src.split("/").pop();

        const destination =
            links[decodeURIComponent(filename)];

        if (destination) {
            item.addEventListener("click", event => {
                event.preventDefault();
                window.location.href = destination;
            });
        }
    });
}


/* =========================================================
   BUTTONS
========================================================= */

function setupMainButtons() {
    document
        .querySelectorAll(".new-routine-button")
        .forEach(button => {
            button.addEventListener(
                "click",
                openNewRoutineModal
            );
        });


    document
        .querySelectorAll(".new-goal-button")
        .forEach(button => {
            button.addEventListener(
                "click",
                openNewGoalModal
            );
        });
}


/* =========================================================
   RENDER EVERYTHING
========================================================= */

function renderAll() {
    updateTodayHistory();

    renderHome();
    renderRoutinesPage();
    renderProgressPage();
    renderGoalsPage();
    renderFocusPage();

    updateNavActiveState();
}


/* =========================================================
   ACTIVE NAV
========================================================= */

function updateNavActiveState() {
    const path =
        window.location.pathname
            .split("/")
            .pop();

    document
        .querySelectorAll(".bottom-navigation .nav-item")
        .forEach(item => {
            item.classList.remove("active");

            const image =
                item.querySelector("img");

            if (!image) {
                return;
            }

            const filename =
                decodeURIComponent(
                    image.src.split("/").pop()
                );

            if (
                (path === "index.html" ||
                    path === "") &&
                filename === "home page icon.png"
            ) {
                item.classList.add("active");
            }

            if (
                path === "routines.html" &&
                filename === "routine image icon.png"
            ) {
                item.classList.add("active");
            }

            if (
                path === "progress.html" &&
                filename === "progress image icon.png"
            ) {
                item.classList.add("active");
            }

            if (
                path === "focus.html" &&
                filename === "focus image icon.png"
            ) {
                item.classList.add("active");
            }

            if (
                path === "goals.html" &&
                filename === "goals image icon.png"
            ) {
                item.classList.add("active");
            }
        });
}


/* =========================================================
   DAILY RESET PREPARATION
========================================================= */

function checkNewDay() {
    const storedDate =
        localStorage.getItem(
            "stayScheduledLastDate"
        );

    const currentDate = todayKey();

    if (!storedDate) {
        localStorage.setItem(
            "stayScheduledLastDate",
            currentDate
        );

        return;
    }

    if (storedDate !== currentDate) {

        /*
           Nieuwe dag:
           routine-taken worden weer opengezet.

           De oude dag blijft bewaard in history.
        */

        appData.routines.forEach(routine => {
            routine.tasks.forEach(task => {
                task.completed = false;
            });
        });

        appData.stats.focusMinutesToday = 0;

        localStorage.setItem(
            "stayScheduledLastDate",
            currentDate
        );

        saveData();
    }
}


/* =========================================================
   INITIALIZATION
========================================================= */

function initializeApp() {
    checkNewDay();

    setupGlobalEvents();
    setupNavigation();
    setupMainButtons();
    setupRoutineFilters();
    setupFocusTimer();

    renderAll();
}


/* =========================================================
   START
========================================================= */

if (
    document.readyState === "loading"
) {
    document.addEventListener(
        "DOMContentLoaded",
        initializeApp
    );
} else {
    initializeApp();
}