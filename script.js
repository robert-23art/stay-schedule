/* =========================================================
   STAY SCHEDULED
   MAIN APPLICATION SCRIPT
========================================================= */

/* =========================================================
   STORAGE
========================================================= */

const STORAGE_KEY = "stayScheduledDataV2";
const ONBOARDING_STORAGE_KEY = "ss_onboarding_done";
const EXPERIENCE_STORAGE_KEY = "ss_app_experience";
const NOTIFICATION_HISTORY_KEY = "ss_notification_history";
const NOTIFICATION_LAST_CHECK_KEY = "ss_notification_last_check";
const APP_STORAGE_KEY_PREFIXES = ["ss_", "stayScheduled"];
const APP_VERSION = "1.6.0";
const DEFAULT_ROUTINE_TASK_MINUTES = 5;
const DEFAULT_STREAK_REMINDER_TIME = "19:30";
const DEFAULT_THEME_ID = "midnight-navy";
const ROUTINE_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const FREE_ROUTINE_LIMIT = 3;
const FREE_ACTIVE_GOAL_LIMIT = 2;
const FREE_FOCUS_SOUNDS = ["off", "soft-rain"];
const POMODORO_BREAK_MINUTES = 5;
const POMODORO_SESSIONS_PER_CYCLE = 4;
const ENERGY_LEVELS = ["low", "steady", "high"];
const FOCUS_SOUNDS = [
    "off",
    "soft-rain",
    "brown-noise",
    "gentle-clock",
    "forest"
];
const APP_FEATURES = [
    {
        id: "streak-calendar",
        title: "Streak & Freezes",
        description: "Review your current and best streak, monthly activity, and available Freeze balance.",
        tip: "Earn a Freeze for every 7-day streak. Plus members also receive 5 bonus Freezes each month."
    },
    {
        id: "focus-sound",
        title: "Focus Sound",
        description: "Choose Soft Rain, Brown Noise, Gentle Clock, or Forest while a Focus timer is running.",
        tip: "Focus sounds are optional and play only while your Focus timer is running."
    },
    {
        id: "daily-check-in",
        title: "Daily Energy Check-in",
        description: "Set your energy level each day to get a practical pace suggestion from Panda."
    },
    {
        id: "routine-scheduling",
        title: "Routine scheduling",
        description: "Choose the days each routine appears and run tasks in order with automatic timers."
    },
    {
        id: "routine-notifications",
        title: "Routine Notifications",
        description: "Set routine reminders and an optional daily Streak reminder. Browser notifications require permission."
    },
    {
        id: "account-cloud-sync",
        title: "Account & Cloud Sync",
        description: "Create an account to keep your routines, goals, and progress in sync across devices."
    },
    {
        id: "stay-scheduled-plus",
        title: "Stay Scheduled Plus",
        description: "Plus adds more routines and goals, extra themes and focus tools, Panda Studio, and a 30-day activity heatmap."
    },
    {
        id: "profile-hub",
        title: "Profile Hub",
        description: "Find account, appearance, Plus, notification, and help settings in five focused sections."
    },
    {
        id: "app-backups",
        title: "App Backups",
        description: "Export your app data to a JSON backup or import a saved backup from Help & Backup."
    },
    {
        id: "timer-chime",
        title: "Timer Chime",
        description: "Turn on a gentle, locally generated sound when a Focus timer finishes."
    },
    {
        id: "quick-pick-library",
        title: "Quick-Pick Library",
        description: "Search routine tasks and goal presets, or enter fully custom items first."
    },
    {
        id: "privacy-data-controls",
        title: "Privacy & Data Controls",
        description: "Review how Stay Scheduled handles your data and remove local or synced app data from Account & Sync."
    }
];

const ROUTINE_TASK_LIBRARY = [
    {
        name: "Sport & Fitness",
        subcategories: [
            {
                name: "Bodyweight",
                items: [
                    { name: "Push-ups", minutes: 5 },
                    { name: "Pull-ups", minutes: 5 },
                    { name: "Squats & Lunges", minutes: 8 },
                    { name: "Plank & Core", minutes: 5 },
                    { name: "Burpees", minutes: 5 }
                ]
            },
            {
                name: "Weights",
                items: [
                    { name: "Bicep Curls", minutes: 8 },
                    { name: "Shoulder Press", minutes: 8 },
                    { name: "Bench / Dumbbell Press", minutes: 10 },
                    { name: "Rows", minutes: 8 },
                    { name: "Goblet Squats", minutes: 10 }
                ]
            },
            {
                name: "Yoga & Mobility",
                items: [
                    { name: "Sun Salutation", minutes: 10 },
                    { name: "Full Body Stretch", minutes: 10 },
                    { name: "Hip & Back Mobility", minutes: 8 },
                    { name: "Cool-down & Breathing", minutes: 5 }
                ]
            },
            {
                name: "Cardio",
                items: [
                    { name: "Running / Jogging", minutes: 20 },
                    { name: "Jump Rope", minutes: 10 },
                    { name: "Cycling", minutes: 25 },
                    { name: "Brisk Walk", minutes: 15 }
                ]
            }
        ]
    },
    {
        name: "Morning",
        subcategories: [
            {
                name: "Hydration & Energy",
                items: [
                    { name: "Drink water", minutes: 2 },
                    { name: "Healthy breakfast", minutes: 15 },
                    { name: "Morning sunlight", minutes: 5 }
                ]
            },
            {
                name: "Prep & Hygiene",
                items: [
                    { name: "Make bed", minutes: 2 },
                    { name: "Brush teeth & wash face", minutes: 5 },
                    { name: "Pack school bag", minutes: 5 }
                ]
            }
        ]
    },
    {
        name: "School & Study",
        subcategories: [
            {
                name: "Homework",
                items: [
                    { name: "Math practice", minutes: 25 },
                    { name: "Language & vocabulary", minutes: 15 },
                    { name: "Reading & summaries", minutes: 20 }
                ]
            },
            {
                name: "Organization",
                items: [
                    { name: "Clear desk", minutes: 3 },
                    { name: "Check tomorrow's schedule", minutes: 5 },
                    { name: "Review class notes", minutes: 15 }
                ]
            }
        ]
    },
    {
        name: "Self Care",
        subcategories: [
            {
                name: "Mind & Reset",
                items: [
                    { name: "Mindful breathing", minutes: 5 },
                    { name: "Screen-free break", minutes: 10 },
                    { name: "Journal 3 wins", minutes: 5 }
                ]
            },
            {
                name: "Space & Body",
                items: [
                    { name: "Skincare routine", minutes: 5 },
                    { name: "Tidy room", minutes: 10 },
                    { name: "Short walk outside", minutes: 15 }
                ]
            }
        ]
    },
    {
        name: "Evening",
        subcategories: [
            {
                name: "Wind-Down",
                items: [
                    { name: "Read a book", minutes: 15 },
                    { name: "Light evening stretch", minutes: 5 },
                    { name: "Phone away / No screens", minutes: 20 }
                ]
            },
            {
                name: "Next Day Prep",
                items: [
                    { name: "Lay out clothes", minutes: 5 },
                    { name: "Set morning alarm", minutes: 2 }
                ]
            }
        ]
    },
    {
        name: "Productivity",
        subcategories: [
            {
                name: "Focus & Planning",
                items: [
                    { name: "Pick top 3 priorities", minutes: 5 },
                    { name: "Deep work block", minutes: 30 },
                    { name: "Clear messages & inbox", minutes: 10 }
                ]
            }
        ]
    }
];

const GOAL_PRESET_LIBRARY = [
    {
        name: "Sport & Fitness",
        subcategories: [
            {
                name: "Bodyweight",
                items: [
                    {
                        name: "1,000 Push-ups",
                        target: 1000,
                        unit: "reps",
                        category: "Fitness"
                    },
                    {
                        name: "300 Pull-ups",
                        target: 300,
                        unit: "reps",
                        category: "Fitness"
                    }
                ]
            },
            {
                name: "Weights",
                items: [
                    {
                        name: "25 Strength Workouts",
                        target: 25,
                        unit: "sessions",
                        category: "Fitness"
                    }
                ]
            },
            {
                name: "Cardio",
                items: [
                    {
                        name: "Run 50 km",
                        target: 50,
                        unit: "km",
                        category: "Running"
                    }
                ]
            }
        ]
    },
    {
        name: "Study & Skills",
        subcategories: [
            {
                name: "Study",
                items: [
                    {
                        name: "Study 50 Hours",
                        target: 50,
                        unit: "hours",
                        category: "School"
                    }
                ]
            },
            {
                name: "Reading",
                items: [
                    {
                        name: "Read 10 Books",
                        target: 10,
                        unit: "books",
                        category: "School"
                    }
                ]
            }
        ]
    },
    {
        name: "Health & Habits",
        subcategories: [
            {
                name: "Hydration",
                items: [
                    {
                        name: "Drink Water for 30 Days",
                        target: 30,
                        unit: "days",
                        category: "Health"
                    }
                ]
            },
            {
                name: "Mind & Reset",
                items: [
                    {
                        name: "Mindful Breathing 20 Sessions",
                        target: 20,
                        unit: "sessions",
                        category: "Personal"
                    }
                ]
            }
        ]
    }
];

const APPEARANCE_THEMES = [
    {
        id: "midnight-navy",
        name: "Midnight Navy",
        description: "Rich navy with bright mint accents.",
        swatches: {
            page: "#0b1320",
            card: "#111c2d",
            accent: "#78dfc1"
        }
    },
    {
        id: "clean-light",
        name: "Clean Light",
        description: "Bright surfaces and clear, dark text.",
        swatches: {
            page: "#f1f5f7",
            card: "#ffffff",
            accent: "#087f6b"
        }
    },
    {
        id: "warm-paper",
        name: "Warm Paper",
        description: "Soft cream tones for reading and study.",
        swatches: {
            page: "#f3eddf",
            card: "#fffaf0",
            accent: "#58775d"
        },
        plusOnly: true
    },
    {
        id: "emerald-dark",
        name: "Emerald Dark",
        description: "Deep green with calm gold and mint accents.",
        swatches: {
            page: "#071b19",
            card: "#102a25",
            accent: "#c5d98a"
        },
        plusOnly: true
    },
    {
        id: "royal-gold",
        name: "Royal Gold",
        description: "Deep ink with warm gold details.",
        swatches: {
            page: "#17140f",
            card: "#242017",
            accent: "#d8b96a"
        },
        plusOnly: true
    }
];


/* =========================================================
   DEFAULT DATA
   Nieuwe gebruiker begint leeg.
========================================================= */

const DEFAULT_DATA = {
    routines: [],
    goals: [],
    focusSessions: [],
    routineResetDate: "",
    activityDates: [],
    dailyEnergyCheckIns: {},
    streakFreezeUses: [],
    streakFreezeBalance: 1,
    streakFreezeRewards: [],
    plusMonthlyFreezeGrants: [],
    streakFreezeNotice: null,
    notifications: {
        dailyStreakReminderEnabled: false,
        dailyStreakReminderTime: DEFAULT_STREAK_REMINDER_TIME
    },

    stats: {
        focusMinutesToday: 0,
        focusSessionsThisWeek: 0
    },

    history: {},
    routineRun: null,
    profile: {
        name: "Robert",
        plan: "free",
        plusAccessSource: null,
        plusTrialEndsAt: null,
        plusTheme: null,
        pandaAccessory: "none"
    },
    theme: DEFAULT_THEME_ID,

    focus: {
        selectedMinutes: 25,
        remainingSeconds: 0,
        running: false,
        startedAt: null,
        sessionStartedAt: null,
        goalId: null,
        sessionGoalId: null,
        sound: "off",
        soundVolume: 25,
        timerChimeEnabled: false,
        pomodoroAutoCycle: false,
        pomodoroCompletedRounds: 0,
        pomodoroPhase: "focus",
        lastCompletedAt: null,
        task: ""
    },

    // Bamboo Coins reward system
    bambooCoins: 50,
    bambooCoinsEarnedToday: 0
};


/* =========================================================
   GLOBAL STATE
========================================================= */

let appData = loadData();
let experienceState = loadExperienceState();
let onboardingSession = null;
let focusInterval = null;
let routineRunInterval = null;
let focusAudioContext = null;
let focusAudioMasterGain = null;
let focusAudioCleanup = null;
let focusAudioActiveSound = null;
let focusAudioGeneration = 0;
let focusAudioPending = false;
let focusClockTimeout = null;
let focusForestTimeout = null;
let focusForestOscillator = null;
let serviceWorkerRegistration = null;
let notificationPollHandle = null;
let cloudSyncUserId = null;
let cloudSyncUserEmail = "";
let cloudSyncSession = null;
let cloudSyncStatus = "local";
let cloudSyncError = "";
let cloudSyncReady = false;
let cloudSyncTimer = null;
let cloudSyncGeneration = 0;
let cloudSyncInFlight = false;
let cloudSyncInFlightPromise = null;
let cloudSyncPending = false;
let applyingCloudData = false;
let accountSyncContainer = null;
let accountDeletionContainer = null;
let accountDeletionConfirming = false;
let accountDeletionInProgress = false;
let accountDeletionMessage = "";
let profileModalInstance = null;
let accountAuthMode = "login";
let accountAuthDraft = {
    displayName: "",
    email: ""
};
let accountAuthMessage = "";
let supabaseAuthInitialized = false;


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
        const profile = normalizeProfile(parsed.profile);
        const savedTheme = APPEARANCE_THEMES.find(
            theme => theme.id === parsed.theme
        );
        if (
            !isPlusProfile(profile) &&
            savedTheme?.plusOnly
        ) {
            profile.plusTheme = savedTheme.id;
        }

        return {
            ...structuredClone(DEFAULT_DATA),
            ...parsed,
            routines: Array.isArray(parsed.routines)
                ? parsed.routines.map(routine => ({
                    ...routine,
                    days: normalizeRoutineDays(routine?.days),
                    reminderEnabled: routine?.reminderEnabled === true,
                    reminderTime: isValidReminderTime(routine?.reminderTime)
                        ? routine.reminderTime
                        : "",
                    transitionBreakMinutes: normalizeTransitionBreakMinutes(
                        routine?.transitionBreakMinutes
                    )
                }))
                : [],
            goals: Array.isArray(parsed.goals)
                ? parsed.goals.map(normalizeGoal).filter(Boolean)
                : [],
            focusSessions: Array.isArray(parsed.focusSessions)
                ? parsed.focusSessions
                : [],
            activityDates: normalizeActivityDates(
                parsed,
                normalizeDailyEnergyCheckIns(parsed.dailyEnergyCheckIns)
            ),
            dailyEnergyCheckIns: normalizeDailyEnergyCheckIns(
                parsed.dailyEnergyCheckIns
            ),
            streakFreezeUses: normalizeStreakFreezeUses(
                parsed.streakFreezeUses
            ),
            streakFreezeBalance: normalizeFreezeBalance(
                parsed.streakFreezeBalance
            ),
            streakFreezeRewards: normalizeFreezeRewardKeys(
                parsed.streakFreezeRewards
            ),
            plusMonthlyFreezeGrants: normalizeFreezeMonthKeys(
                parsed.plusMonthlyFreezeGrants
            ),
            streakFreezeNotice: normalizeFreezeNotice(
                parsed.streakFreezeNotice
            ),
            stats: {
                ...DEFAULT_DATA.stats,
                ...(parsed.stats || {})
            },
            history: parsed.history &&
                typeof parsed.history === "object" &&
                !Array.isArray(parsed.history)
                ? parsed.history
                : {},
            routineResetDate: isValidDateKey(parsed.routineResetDate)
                ? parsed.routineResetDate
                : localStorage.getItem("stayScheduledLastDate") || "",
            notifications: normalizeNotificationSettings(
                parsed.notifications
            ),
            routineRun:
                parsed.routineRun &&
                typeof parsed.routineRun === "object"
                    ? parsed.routineRun
                    : null,
            profile,
            theme: savedTheme &&
                (!savedTheme.plusOnly || isPlusProfile(profile))
                ? savedTheme.id
                : DEFAULT_THEME_ID,
            focus: normalizeFocusSettings(parsed.focus)
        };

    } catch (error) {
        console.error("Could not load Stay Scheduled data:", error);
        return structuredClone(DEFAULT_DATA);
    }
}


function normalizeProfile(profile) {
    const saved = profile && typeof profile === "object"
        ? profile
        : {};
    const plan = saved.plan === "plus" ? "plus" : "free";
    const accessories = ["none", "study-glasses", "headphones", "crown"];

    return {
        ...DEFAULT_DATA.profile,
        ...saved,
        name: typeof saved.name === "string"
            ? saved.name
            : DEFAULT_DATA.profile.name,
        plan,
        plusAccessSource: ["demo", "trial"].includes(saved.plusAccessSource)
            ? saved.plusAccessSource
            : null,
        plusTrialEndsAt: typeof saved.plusTrialEndsAt === "string"
            ? saved.plusTrialEndsAt
            : null,
        plusTheme: APPEARANCE_THEMES.some(
            theme => theme.id === saved.plusTheme && theme.plusOnly
        )
            ? saved.plusTheme
            : null,
        pandaAccessory: accessories.includes(saved.pandaAccessory)
            ? saved.pandaAccessory
            : "none"
    };
}


function isPlusProfile(profile) {
    if (profile?.plan !== "plus") {
        return false;
    }

    if (profile.plusAccessSource !== "trial") {
        return true;
    }

    const trialEndsAt = Date.parse(profile.plusTrialEndsAt || "");
    return Number.isFinite(trialEndsAt) && trialEndsAt > Date.now();
}


function normalizeFreezeBalance(value) {
    const balance = Number(value);
    return Number.isSafeInteger(balance) && balance >= 0
        ? Math.min(balance, 10000)
        : DEFAULT_DATA.streakFreezeBalance;
}


function normalizeFreezeRewardKeys(value) {
    return Array.isArray(value)
        ? [...new Set(value.filter(key => {
            if (typeof key !== "string") {
                return false;
            }
            const [dateKey, streakText] = key.split(":");
            return isValidDateKey(dateKey) &&
                Number.isSafeInteger(Number(streakText)) &&
                Number(streakText) > 0;
        }))].slice(-500)
        : [];
}


function normalizeFreezeMonthKeys(value) {
    return Array.isArray(value)
        ? [...new Set(value.filter(key =>
            typeof key === "string" &&
            /^\d{4}-(0[1-9]|1[0-2])$/.test(key)
        ))].slice(-120)
        : [];
}


function normalizeFreezeNotice(value) {
    if (
        !value ||
        typeof value !== "object" ||
        typeof value.text !== "string" ||
        !isValidDateKey(value.dateKey)
    ) {
        return null;
    }

    return {
        text: value.text.slice(0, 120),
        dateKey: value.dateKey,
        type: value.type === "monthly" ? "monthly" : "streak"
    };
}


function normalizeTransitionBreakMinutes(value) {
    const minutes = Number(value);
    return Number.isSafeInteger(minutes) && minutes >= 0 && minutes <= 30
        ? minutes
        : 0;
}


function loadExperienceState() {
    try {
        const saved = localStorage.getItem(EXPERIENCE_STORAGE_KEY);
        const parsed = saved ? JSON.parse(saved) : {};

        return {
            version: typeof parsed.version === "string"
                ? parsed.version
                : "",
            seenFeatures: Array.isArray(parsed.seenFeatures)
                ? [...new Set(parsed.seenFeatures.filter(
                    featureId => typeof featureId === "string"
                ))]
                : []
        };
    } catch (error) {
        console.error("Could not load Stay Scheduled feature history:", error);
        return {
            version: "",
            seenFeatures: []
        };
    }
}


function saveExperienceState() {
    localStorage.setItem(
        EXPERIENCE_STORAGE_KEY,
        JSON.stringify(experienceState)
    );
}


function isValidDateKey(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ""))) {
        return false;
    }

    return getDateKey(parseDateKey(value)) === value;
}


function parseDateKey(value) {
    const [year, month, day] = String(value).split("-").map(Number);
    return new Date(year, month - 1, day);
}


function getWeekStartKey(value = todayKey()) {
    const date = parseDateKey(value);
    const mondayOffset = date.getDay() === 0
        ? -6
        : 1 - date.getDay();

    date.setDate(date.getDate() + mondayOffset);
    return getDateKey(date);
}


function normalizeDailyEnergyCheckIns(checkIns) {
    if (!checkIns || typeof checkIns !== "object") {
        return {};
    }

    return Object.fromEntries(
        Object.entries(checkIns).filter(([dateKey, level]) => {
            return isValidDateKey(dateKey) && ENERGY_LEVELS.includes(level);
        })
    );
}


function normalizeActivityDates(data, dailyEnergyCheckIns) {
    const dates = new Set(
        (Array.isArray(data.activityDates) ? data.activityDates : [])
            .filter(isValidDateKey)
    );

    Object.entries(data.history || {}).forEach(([dateKey, day]) => {
        if (isValidDateKey(dateKey) && Number(day?.completedTasks) > 0) {
            dates.add(dateKey);
        }
    });

    (Array.isArray(data.focusSessions) ? data.focusSessions : [])
        .forEach(session => {
            const dateKey = getFocusSessionDateKey(session);
            if (isValidDateKey(dateKey)) {
                dates.add(dateKey);
            }
        });

    Object.keys(dailyEnergyCheckIns).forEach(dateKey => dates.add(dateKey));
    return [...dates].sort();
}


function normalizeStreakFreezeUses(uses) {
    const uniqueUses = new Map();

    (Array.isArray(uses) ? uses : []).forEach(use => {
        if (
            !use ||
            !isValidDateKey(use.dateKey) ||
            !isValidDateKey(use.usedOn)
        ) {
            return;
        }

        const weekKey = isValidDateKey(use.weekKey)
            ? use.weekKey
            : getWeekStartKey(use.usedOn);

        if (!uniqueUses.has(use.dateKey)) {
            uniqueUses.set(use.dateKey, {
                dateKey: use.dateKey,
                usedOn: use.usedOn,
                weekKey
            });
        }
    });

    return [...uniqueUses.values()];
}


function normalizeGoal(goal) {
    if (!goal || typeof goal !== "object") {
        return null;
    }

    const storedValue = Number(goal.currentValue ?? goal.current ?? 0);
    const current = Number.isFinite(storedValue) && storedValue >= 0
        ? storedValue
        : 0;

    return {
        ...goal,
        current,
        currentValue: current
    };
}


function normalizeFocusSettings(settings) {
    const focus = {
        ...DEFAULT_DATA.focus,
        ...(settings && typeof settings === "object" ? settings : {})
    };
    const volume = Number(focus.soundVolume);

    focus.sound = FOCUS_SOUNDS.includes(focus.sound)
        ? focus.sound
        : "off";
    focus.timerChimeEnabled = focus.timerChimeEnabled === true;
    focus.soundVolume = Number.isFinite(volume)
        ? Math.min(100, Math.max(0, volume))
        : DEFAULT_DATA.focus.soundVolume;
    focus.pomodoroAutoCycle = focus.pomodoroAutoCycle === true;
    focus.pomodoroCompletedRounds = Number.isSafeInteger(
        Number(focus.pomodoroCompletedRounds)
    )
        ? Math.min(
            POMODORO_SESSIONS_PER_CYCLE,
            Math.max(0, Number(focus.pomodoroCompletedRounds))
        )
        : 0;
    focus.pomodoroPhase = focus.pomodoroPhase === "break"
        ? "break"
        : "focus";
    focus.goalId = focus.goalId || null;
    focus.sessionGoalId = focus.sessionGoalId
        || (focus.sessionStartedAt ? focus.goalId : null);

    return focus;
}


function isValidReminderTime(value) {
    return /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(String(value || ""));
}


function normalizeNotificationSettings(settings) {
    const saved = settings && typeof settings === "object"
        ? settings
        : {};

    return {
        dailyStreakReminderEnabled:
            saved.dailyStreakReminderEnabled === true,
        dailyStreakReminderTime:
            isValidReminderTime(saved.dailyStreakReminderTime)
                ? saved.dailyStreakReminderTime
                : DEFAULT_STREAK_REMINDER_TIME
    };
}


function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));

    if (!applyingCloudData) {
        scheduleCloudSync();
    }
}


function scheduleCloudSync(delay = 1000) {
    if (
        !cloudSyncUserId ||
        !cloudSyncReady ||
        applyingCloudData ||
        accountDeletionInProgress
    ) {
        return;
    }

    window.clearTimeout(cloudSyncTimer);
    cloudSyncStatus = "saving";
    cloudSyncError = "";
    updateAccountSyncUI();

    const userId = cloudSyncUserId;
    const generation = cloudSyncGeneration;
    cloudSyncTimer = window.setTimeout(() => {
        void persistCloudState(userId, generation);
    }, delay);
}


function formatCloudSyncError(error) {
    const message = String(error?.message || "").toLowerCase();
    const code = String(error?.code || "");

    if (message.includes("failed to fetch") || message.includes("network")) {
        return "Could not reach Supabase. Check your connection and project URL.";
    }
    if (
        code === "42501" ||
        message.includes("row-level security") ||
        message.includes("permission denied")
    ) {
        return "Cloud access was denied. Check the user_app_state row-level security policy.";
    }
    if (
        code === "42P01" ||
        message.includes("user_app_state") ||
        message.includes("schema cache")
    ) {
        return "Cloud storage is unavailable. Check the user_app_state table and permissions.";
    }

    return "Could not sync your data. Try Sync Now.";
}


async function upsertCloudAppState(userId, generation) {
    const client = window.supabaseClient;
    if (!client || !userId || generation !== cloudSyncGeneration) {
        return false;
    }

    const { data: sessionData, error: sessionError } =
        await client.auth.getSession();
    if (sessionError) {
        throw sessionError;
    }
    if (
        generation !== cloudSyncGeneration ||
        sessionData.session?.user?.id !== userId
    ) {
        return false;
    }

    const savedState = localStorage.getItem(STORAGE_KEY);
    const state = savedState ? JSON.parse(savedState) : appData;
    if (!state || typeof state !== "object" || Array.isArray(state)) {
        throw new Error("Local app state is invalid.");
    }

    const { error } = await client
        .from("user_app_state")
        .upsert(
            {
                user_id: userId,
                app_data: state,
                updated_at: new Date().toISOString()
            },
            { onConflict: "user_id" }
        );

    if (error) {
        throw error;
    }
    return true;
}


async function persistCloudState(userId, generation) {
    if (
        !cloudSyncReady ||
        userId !== cloudSyncUserId ||
        generation !== cloudSyncGeneration ||
        accountDeletionInProgress
    ) {
        return;
    }
    if (cloudSyncInFlight) {
        cloudSyncPending = true;
        return;
    }

    cloudSyncInFlight = true;
    const operation = (async () => {
        try {
            const saved = await upsertCloudAppState(userId, generation);
            if (
                saved &&
                generation === cloudSyncGeneration &&
                userId === cloudSyncUserId
            ) {
                cloudSyncStatus = "synced";
                cloudSyncError = "";
                updateAccountSyncUI();
            }
        } catch (error) {
            console.error("Could not save Stay Scheduled data to Supabase:", error);
            if (
                generation === cloudSyncGeneration &&
                userId === cloudSyncUserId
            ) {
                cloudSyncStatus = "error";
                cloudSyncError = formatCloudSyncError(error);
                updateAccountSyncUI();
            }
        } finally {
            cloudSyncInFlight = false;
            cloudSyncInFlightPromise = null;
            if (
                cloudSyncPending &&
                cloudSyncReady &&
                cloudSyncUserId &&
                !accountDeletionInProgress
            ) {
                cloudSyncPending = false;
                scheduleCloudSync(0);
            }
        }
    })();
    cloudSyncInFlightPromise = operation;
    await operation;
}


function applyCloudAppState(remoteState) {
    if (
        !remoteState ||
        typeof remoteState !== "object" ||
        Array.isArray(remoteState)
    ) {
        throw new Error("Cloud app data is not a valid object.");
    }

    const previousApplyingState = applyingCloudData;
    applyingCloudData = true;
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(remoteState));
        appData = loadData();
        const trialExpired = expirePlusTrialIfNeeded();
        const monthlyBonusAdded = ensureMonthlyPlusFreezeBonus();
        const restrictionsChanged = applyFreePlanRestrictions();
        applySavedAppearance();
        const routinesWereReset = checkNewDay();
        renderAll();
        setupRoutineRunner();
        return {
            routinesWereReset,
            needsCloudSave:
                trialExpired ||
                monthlyBonusAdded ||
                restrictionsChanged ||
                routinesWereReset
        };
    } finally {
        applyingCloudData = previousApplyingState;
    }
}


async function handleSupabaseSession(session) {
    if (accountDeletionInProgress) {
        return;
    }

    const user = session?.user || null;

    if (!user) {
        if (!cloudSyncUserId && cloudSyncStatus === "local") {
            return;
        }

        window.clearTimeout(cloudSyncTimer);
        cloudSyncGeneration += 1;
        cloudSyncUserId = null;
        cloudSyncUserEmail = "";
        cloudSyncSession = null;
        cloudSyncStatus = "local";
        cloudSyncError = "";
        cloudSyncReady = false;
        cloudSyncPending = false;
        accountAuthMessage = "";
        updateAccountSyncUI();
        return;
    }

    if (
        user.id === cloudSyncUserId &&
        (cloudSyncReady || cloudSyncStatus === "loading")
    ) {
        cloudSyncSession = session;
        cloudSyncUserEmail = user.email || cloudSyncUserEmail;
        return;
    }

    window.clearTimeout(cloudSyncTimer);
    cloudSyncGeneration += 1;
    const generation = cloudSyncGeneration;
    cloudSyncUserId = user.id;
    cloudSyncUserEmail = user.email || "";
    cloudSyncSession = session;
    cloudSyncStatus = "loading";
    cloudSyncError = "";
    cloudSyncReady = false;
    cloudSyncPending = false;
    accountAuthMessage = "";
    updateAccountSyncUI();

    try {
        const { data, error } = await window.supabaseClient
            .from("user_app_state")
            .select("app_data")
            .eq("user_id", user.id)
            .maybeSingle();

        if (generation !== cloudSyncGeneration) {
            return;
        }
        if (error) {
            throw error;
        }

        if (data?.app_data !== null && data?.app_data !== undefined) {
            const hydration = applyCloudAppState(data.app_data);
            cloudSyncReady = true;
            cloudSyncStatus = "synced";
            updateAccountSyncUI();
            if (hydration.needsCloudSave) {
                scheduleCloudSync();
            }
            return;
        }

        cloudSyncStatus = "saving";
        updateAccountSyncUI();
        const saved = await upsertCloudAppState(user.id, generation);
        if (saved && generation === cloudSyncGeneration) {
            cloudSyncReady = true;
            cloudSyncStatus = "synced";
            updateAccountSyncUI();
        }
    } catch (error) {
        console.error("Could not load Stay Scheduled data from Supabase:", error);
        if (generation === cloudSyncGeneration) {
            cloudSyncReady = false;
            cloudSyncStatus = "error";
            cloudSyncError = formatCloudSyncError(error);
            updateAccountSyncUI();
        }
    }
}


async function initializeSupabaseAuth() {
    const client = window.supabaseClient;
    if (!client?.auth) {
        accountAuthMessage =
            "Cloud sign-in is unavailable. Check the Supabase configuration.";
        supabaseAuthInitialized = true;
        updateAccountSyncUI();
        return;
    }

    try {
        client.auth.onAuthStateChange((_event, session) => {
            window.setTimeout(() => {
                void handleSupabaseSession(session);
            }, 0);
        });

        const { data, error } = await client.auth.getSession();
        if (error) {
            throw error;
        }
        await handleSupabaseSession(data.session);
        supabaseAuthInitialized = true;
    } catch (error) {
        console.error("Could not initialize Supabase authentication:", error);
        accountAuthMessage = formatSupabaseAuthError(error);
        updateAccountSyncUI();
    }
}


function syncCloudNow() {
    if (!cloudSyncUserId) {
        return;
    }

    if (!cloudSyncReady) {
        if (cloudSyncSession) {
            void handleSupabaseSession(cloudSyncSession);
        }
        return;
    }

    scheduleCloudSync(0);
}


async function signOutFromCloud() {
    const client = window.supabaseClient;
    if (!client?.auth) {
        return;
    }

    try {
        const { error } = await client.auth.signOut();
        if (error) {
            throw error;
        }
        await handleSupabaseSession(null);
    } catch (error) {
        console.error("Could not log out from Supabase:", error);
        cloudSyncStatus = "error";
        cloudSyncError = formatSupabaseAuthError(error);
        updateAccountSyncUI();
    }
}


function clearStayScheduledLocalStorage() {
    const keysToRemove = [];
    for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);
        if (
            key &&
            APP_STORAGE_KEY_PREFIXES.some(prefix => key.startsWith(prefix))
        ) {
            keysToRemove.push(key);
        }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key));
}


function renderAccountDeletionSection(container) {
    clearElement(container);

    const deleteButton = createElement(
        "button",
        "account-delete-button",
        "Delete Account & Data"
    );
    deleteButton.type = "button";
    deleteButton.dataset.action = "request-account-deletion";
    deleteButton.disabled = accountDeletionInProgress;
    container.appendChild(deleteButton);

    if (accountDeletionConfirming) {
        const confirmation = createElement(
            "div",
            "account-deletion-confirmation"
        );
        confirmation.setAttribute("role", "group");
        confirmation.setAttribute(
            "aria-label",
            "Confirm account and data deletion"
        );
        confirmation.appendChild(
            createElement("strong", "", "Delete your Stay Scheduled data?")
        );
        confirmation.appendChild(
            createElement(
                "p",
                "",
                "This permanently removes your app data from this device and, if signed in, your cloud app data, then signs you out. Your Supabase sign-in account itself is not deleted."
            )
        );

        const actions = createElement("div", "account-deletion-actions");
        const cancel = createElement(
            "button",
            "secondary-form-button",
            "Cancel"
        );
        cancel.type = "button";
        cancel.dataset.action = "cancel-account-deletion";
        cancel.disabled = accountDeletionInProgress;

        const confirm = createElement(
            "button",
            "account-delete-confirm-button",
            accountDeletionInProgress ? "Deleting..." : "Delete My Data"
        );
        confirm.type = "button";
        confirm.dataset.action = "confirm-account-deletion";
        confirm.disabled = accountDeletionInProgress;
        actions.appendChild(cancel);
        actions.appendChild(confirm);
        confirmation.appendChild(actions);
        container.appendChild(confirmation);
    }

    if (accountDeletionMessage) {
        const message = createElement(
            "p",
            "account-deletion-message",
            accountDeletionMessage
        );
        message.setAttribute("role", "alert");
        container.appendChild(message);
    }
}


async function deleteStayScheduledAccountData() {
    if (accountDeletionInProgress) {
        return;
    }
    if (!supabaseAuthInitialized) {
        accountDeletionMessage =
            "Account status is still loading. Wait a moment, then try again.";
        if (accountDeletionContainer?.isConnected) {
            renderAccountDeletionSection(accountDeletionContainer);
        }
        return;
    }

    accountDeletionInProgress = true;
    accountDeletionMessage = "";
    const previousCloudSyncReady = cloudSyncReady;
    const previousCloudSyncStatus = cloudSyncStatus;
    const knownUserId = cloudSyncUserId;
    let cloudStateDeleted = false;
    let signedOut = false;

    window.clearTimeout(cloudSyncTimer);
    cloudSyncGeneration += 1;
    cloudSyncPending = false;
    if (accountDeletionContainer?.isConnected) {
        renderAccountDeletionSection(accountDeletionContainer);
    }

    try {
        if (cloudSyncInFlightPromise) {
            await cloudSyncInFlightPromise;
        }

        const client = window.supabaseClient;
        let session = null;
        if (client?.auth) {
            const { data, error } = await client.auth.getSession();
            if (error) {
                throw error;
            }
            session = data.session;
        } else if (knownUserId) {
            throw new Error("Cloud sign-out is unavailable.");
        }

        const userId = session?.user?.id || knownUserId;
        if (knownUserId && session?.user?.id !== knownUserId) {
            throw new Error("The signed-in cloud account changed. Please reopen this screen and try again.");
        }

        if (userId) {
            if (!client?.auth) {
                throw new Error("Cloud sign-out is unavailable.");
            }

            cloudSyncReady = false;
            const { error: deleteError } = await client
                .from("user_app_state")
                .delete()
                .eq("user_id", userId);
            if (deleteError) {
                throw deleteError;
            }
            cloudStateDeleted = true;

            const { error: signOutError } = await client.auth.signOut();
            if (signOutError) {
                const { data: sessionData, error: sessionError } =
                    await client.auth.getSession();
                if (sessionError || sessionData.session?.user?.id) {
                    throw signOutError;
                }
            }
            signedOut = true;
            cloudSyncUserId = null;
            cloudSyncUserEmail = "";
            cloudSyncSession = null;
            cloudSyncReady = false;
            cloudSyncStatus = "local";
            cloudSyncError = "";
        }

        clearStayScheduledLocalStorage();
        window.location.replace("./index.html");
    } catch (error) {
        console.error("Could not delete Stay Scheduled account data:", error);
        if (!cloudStateDeleted) {
            cloudSyncReady = previousCloudSyncReady;
            cloudSyncStatus = previousCloudSyncStatus;
            accountDeletionMessage =
                "Could not delete your data. Nothing was cleared; check your connection and try again.";
        } else if (!signedOut) {
            cloudSyncReady = false;
            cloudSyncStatus = "error";
            cloudSyncError = "Cloud app data was deleted, but sign-out could not be completed. Try again before leaving this screen.";
            accountDeletionMessage =
                "Your cloud app data was deleted, but sign-out failed. Retry to finish signing out; your local data has not been cleared.";
        } else {
            accountDeletionMessage =
                "Your data was deleted from the cloud, but local data could not be cleared. Check browser storage permissions and try again.";
        }
    } finally {
        accountDeletionInProgress = false;
        if (accountDeletionContainer?.isConnected) {
            renderAccountDeletionSection(accountDeletionContainer);
        }
        updateAccountSyncUI();
    }
}


function normalizeRoutineDays(days) {
    const selectedDays = Array.isArray(days)
        ? new Set(days)
        : new Set(ROUTINE_DAYS);

    return ROUTINE_DAYS.filter(day => selectedDays.has(day));
}


function getTodayRoutineDay() {
    return ROUTINE_DAYS[(new Date().getDay() + 6) % 7];
}


function getRoutineDaysLabel(days) {
    const selectedDays = normalizeRoutineDays(days);

    if (selectedDays.length === ROUTINE_DAYS.length) {
        return "Every day";
    }

    if (selectedDays.join() === ROUTINE_DAYS.slice(0, 5).join()) {
        return "Weekdays";
    }

    if (selectedDays.join() === ROUTINE_DAYS.slice(5).join()) {
        return "Weekends";
    }

    return selectedDays.join(" · ") || "No days selected";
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


function dateDifferenceInDays(startDateKey, endDateKey) {
    const start = parseDateKey(startDateKey);
    const end = parseDateKey(endDateKey);
    const startUtc = Date.UTC(
        start.getFullYear(),
        start.getMonth(),
        start.getDate()
    );
    const endUtc = Date.UTC(
        end.getFullYear(),
        end.getMonth(),
        end.getDate()
    );

    return Math.round((endUtc - startUtc) / 86400000);
}


function getFocusSessionDateKey(session) {
    if (session.dateKey) {
        return session.dateKey;
    }

    const completedAt = new Date(session.completedAt);

    return Number.isNaN(completedAt.getTime())
        ? ""
        : getDateKey(completedAt);
}


function getFocusSessionsThisWeek() {
    const today = new Date();
    const monday = new Date(today);
    const mondayOffset = today.getDay() === 0
        ? -6
        : 1 - today.getDay();

    monday.setDate(today.getDate() + mondayOffset);
    monday.setHours(0, 0, 0, 0);

    const mondayKey = getDateKey(monday);
    const currentDateKey = todayKey();

    return appData.focusSessions.filter(session => {
        const dateKey = getFocusSessionDateKey(session);

        return dateKey >= mondayKey && dateKey <= currentDateKey;
    });
}


function getFocusSessionCountThisWeek() {
    const sessions = getFocusSessionsThisWeek();

    return appData.focusSessions.length === 0
        ? appData.stats.focusSessionsThisWeek
        : sessions.length;
}


function getFocusMinutesToday() {
    if (appData.focusSessions.length === 0) {
        return Number(appData.stats.focusMinutesToday) || 0;
    }

    return appData.focusSessions.reduce((total, session) => {
        return getFocusSessionDateKey(session) === todayKey()
            ? total + (Number(session.durationMinutes) || 0)
            : total;
    }, 0);
}


function getFocusMinutesThisWeek() {
    const sessions = getFocusSessionsThisWeek();

    if (appData.focusSessions.length === 0) {
        return appData.stats.focusMinutesToday;
    }

    return sessions.reduce(
        (total, session) => total + (Number(session.durationMinutes) || 0),
        0
    );
}


function formatFocusDuration(minutes) {
    const totalMinutes = Math.max(0, Math.floor(minutes));
    const hours = Math.floor(totalMinutes / 60);
    const remainingMinutes = totalMinutes % 60;

    if (hours === 0) {
        return `${totalMinutes} min`;
    }

    return remainingMinutes === 0
        ? `${hours} hr`
        : `${hours} hr ${remainingMinutes} min`;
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


function getRoutineMetaText(routine) {
    const category = String(routine.category || "Custom")
        .replace(/["'`]/g, "")
        .trim() || "Custom";
    const time = String(routine.time || "")
        .replace(/["'`]/g, "")
        .trim();

    return `${category}${time ? " • " + time : ""}`;
}


function getRoutineTaskDurationMs(task) {
    const minutes = Number(task.durationMinutes);
    const durationMinutes = Number.isSafeInteger(minutes) && minutes > 0
        ? minutes
        : DEFAULT_ROUTINE_TASK_MINUTES;

    return durationMinutes * 60 * 1000;
}


function getRoutineRunRemainingMs(run, now = Date.now()) {
    const remainingMs = Number(run.remainingMs);
    const safeRemainingMs = Number.isFinite(remainingMs)
        ? Math.max(0, remainingMs)
        : 0;

    if (run.status !== "running") {
        return safeRemainingMs;
    }

    const startedAt = Number(run.startedAt);

    if (!Number.isFinite(startedAt)) {
        return safeRemainingMs;
    }

    return Math.max(0, safeRemainingMs - Math.max(0, now - startedAt));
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
    const target = Number(goal.target);
    const current = Number(goal.currentValue ?? goal.current ?? 0);

    if (!Number.isFinite(target) || target <= 0) {
        return 0;
    }

    return Math.min(
        100,
        Math.round((current / target) * 100)
    );
}


function getGoalRemaining(goal) {
    return Math.max(
        0,
        Number(goal.target) - Number(goal.currentValue ?? goal.current ?? 0)
    );
}


function getGoalUnitText(goal, value) {
    const unit = String(goal.unit || "").trim();

    return unit ? `${value} ${unit}` : String(value);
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
    const activeDates = getStreakDates();
    const date = parseDateKey(todayKey());

    if (!activeDates.has(getDateKey(date))) {
        date.setDate(date.getDate() - 1);

        if (!activeDates.has(getDateKey(date))) {
            return 0;
        }
    }

    while (activeDates.has(getDateKey(date))) {
        streak++;
        date.setDate(date.getDate() - 1);
    }

    return streak;
}


function isPlusUser() {
    return isPlusProfile(appData.profile);
}


function getStreakDates() {
    return new Set([
        ...appData.activityDates,
        ...appData.streakFreezeUses.map(use => use.dateKey)
    ]);
}


function getBestStreak() {
    const dateNumbers = [...getStreakDates()]
        .filter(isValidDateKey)
        .sort()
        .map(dateKey => {
            const [year, month, day] = dateKey.split("-").map(Number);
            return Date.UTC(year, month - 1, day) / 86400000;
        });
    let best = 0;
    let current = 0;
    let previous = null;

    dateNumbers.forEach(dayNumber => {
        current = previous !== null && dayNumber === previous + 1
            ? current + 1
            : 1;
        best = Math.max(best, current);
        previous = dayNumber;
    });

    return best;
}


function getStreakLengthEndingAt(dateKey) {
    const activeDates = getStreakDates();
    const cursor = parseDateKey(dateKey);
    let days = 0;

    while (activeDates.has(getDateKey(cursor))) {
        days++;
        cursor.setDate(cursor.getDate() - 1);
    }

    return {
        days,
        startDate: days > 0
            ? getDateKey(new Date(
                parseDateKey(dateKey).getFullYear(),
                parseDateKey(dateKey).getMonth(),
                parseDateKey(dateKey).getDate() - days + 1
            ))
            : dateKey
    };
}


function getStreakFreezeState() {
    return {
        balance: appData.streakFreezeBalance,
        used: appData.streakFreezeUses.length,
        savedToday: appData.streakFreezeUses.some(use =>
            use.usedOn === todayKey()
        )
    };
}


function renderStreakFreezeStatus() {
    const state = getStreakFreezeState();

    document.querySelectorAll("[data-streak-freezes]").forEach(element => {
        element.textContent = `${state.balance} ${
            state.balance === 1 ? "Freeze" : "Freezes"
        }`;
    });

    document.querySelectorAll("[data-streak-freeze-status]").forEach(element => {
        const usesToday = appData.streakFreezeUses.filter(
            use => use.usedOn === todayKey()
        ).length;

        element.hidden = usesToday === 0;
        element.textContent =
            `Streak saved with ${usesToday} Freeze 🛡️`;
    });
}


function createFreezeShield(available) {
    const icon = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "svg"
    );
    const outline = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path"
    );

    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("class", available
        ? "streak-shield-icon available"
        : "streak-shield-icon used");
    icon.setAttribute("aria-hidden", "true");
    outline.setAttribute(
        "d",
        "M12 3 19 6v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z"
    );
    outline.setAttribute("stroke", "currentColor");
    outline.setAttribute("stroke-width", "1.8");
    outline.setAttribute("stroke-linejoin", "round");
    outline.setAttribute("fill", available ? "currentColor" : "none");
    icon.appendChild(outline);

    return icon;
}


function renderStreakOverview(container, requestedMonth = null) {
    if (!container) {
        return;
    }

    let month = requestedMonth;

    if (!(month instanceof Date) || Number.isNaN(month.getTime())) {
        const storedYear = Number(container.dataset.calendarYear);
        const storedMonth = Number(container.dataset.calendarMonth);
        month = Number.isInteger(storedYear) && Number.isInteger(storedMonth)
            ? new Date(storedYear, storedMonth - 1, 1)
            : new Date();
    }

    month = new Date(month.getFullYear(), month.getMonth(), 1);
    container.dataset.calendarYear = String(month.getFullYear());
    container.dataset.calendarMonth = String(month.getMonth() + 1);
    clearElement(container);

    const metrics = createElement("div", "streak-overview-metrics");
    const currentMetric = createElement("div", "streak-metric-card");
    const currentValue = getCurrentStreak();
    currentMetric.appendChild(
        createElement(
            "strong",
            "streak-metric-value current",
            `${currentValue} ${currentValue === 1 ? "Day" : "Days"}`
        )
    );
    currentMetric.appendChild(
        createElement("span", "streak-metric-label", "Current streak")
    );

    const bestMetric = createElement("div", "streak-metric-card");
    const bestValue = getBestStreak();
    bestMetric.appendChild(
        createElement(
            "strong",
            "streak-metric-value",
            `${bestValue} ${bestValue === 1 ? "Day" : "Days"}`
        )
    );
    bestMetric.appendChild(
        createElement("span", "streak-metric-label", "Best Streak")
    );
    metrics.appendChild(currentMetric);
    metrics.appendChild(bestMetric);
    container.appendChild(metrics);

    const freezeState = getStreakFreezeState();
    const freezePanel = createElement("div", "streak-freeze-panel");
    const freezeCopy = createElement("div", "streak-freeze-copy");
    freezeCopy.appendChild(
        createElement(
            "strong",
            "",
            `${freezeState.balance} ${
                freezeState.balance === 1 ? "Freeze" : "Freezes"
            } available`
        )
    );
    freezeCopy.appendChild(
        createElement(
            "span",
            "",
            `${freezeState.used} used · earned through streaks${
                isPlusUser() ? " and Plus monthly bonuses" : ""
            }`
        )
    );
    const shields = createElement("div", "streak-freeze-shields");
    shields.setAttribute("aria-label", `${freezeState.balance} Freezes available`);
    const visibleShields = Math.max(1, Math.min(5, freezeState.balance));
    for (let index = 0; index < visibleShields; index++) {
        shields.appendChild(createFreezeShield(index < freezeState.balance));
    }
    if (freezeState.balance > visibleShields) {
        shields.appendChild(
            createElement("span", "streak-shield-overflow", `+${freezeState.balance - visibleShields}`)
        );
    }
    freezePanel.appendChild(freezeCopy);
    freezePanel.appendChild(shields);
    container.appendChild(freezePanel);

    const notice = appData.streakFreezeNotice;
    if (
        notice &&
        (
            notice.dateKey.slice(0, 7) === getDateKey(new Date()).slice(0, 7) ||
            dateDifferenceInDays(notice.dateKey, todayKey()) <= 7
        )
    ) {
        const rewardNotice = createElement(
            "aside",
            `streak-reward-notice ${notice.type}`,
            notice.text
        );
        rewardNotice.setAttribute("role", "status");
        container.appendChild(rewardNotice);
    }

    const calendar = createElement("div", "streak-calendar-card");
    const calendarHeader = createElement("div", "streak-calendar-header");
    const previousMonth = createElement("button", "streak-month-button", "<");
    previousMonth.type = "button";
    previousMonth.dataset.action = "streak-calendar-prev";
    previousMonth.setAttribute("aria-label", "Previous month");
    const monthTitle = new Intl.DateTimeFormat("en-US", {
        month: "long",
        year: "numeric"
    }).format(month);
    const monthLabel = createElement("h3", "", monthTitle);
    const nextMonth = createElement("button", "streak-month-button", ">");
    nextMonth.type = "button";
    nextMonth.dataset.action = "streak-calendar-next";
    nextMonth.setAttribute("aria-label", "Next month");
    nextMonth.disabled =
        month.getFullYear() === new Date().getFullYear() &&
        month.getMonth() === new Date().getMonth();
    calendarHeader.appendChild(previousMonth);
    calendarHeader.appendChild(monthLabel);
    calendarHeader.appendChild(nextMonth);
    calendar.appendChild(calendarHeader);

    const grid = createElement("div", "streak-calendar-grid");
    grid.setAttribute("role", "grid");
    grid.setAttribute("aria-label", `${monthTitle} activity calendar`);
    ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].forEach(day => {
        const heading = createElement("span", "streak-weekday", day);
        heading.setAttribute("role", "columnheader");
        grid.appendChild(heading);
    });

    const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
    const daysInMonth = new Date(
        month.getFullYear(),
        month.getMonth() + 1,
        0
    ).getDate();
    const mondayOffset = (firstDay.getDay() + 6) % 7;
    const cellCount = Math.ceil((mondayOffset + daysInMonth) / 7) * 7;
    const activeDates = new Set(appData.activityDates);
    const frozenDates = new Set(
        appData.streakFreezeUses.map(use => use.dateKey)
    );
    const currentDate = todayKey();

    for (let index = 0; index < cellCount; index++) {
        const dayNumber = index - mondayOffset + 1;

        if (dayNumber < 1 || dayNumber > daysInMonth) {
            const emptyCell = createElement("span", "streak-calendar-empty");
            emptyCell.setAttribute("role", "gridcell");
            emptyCell.setAttribute("aria-hidden", "true");
            grid.appendChild(emptyCell);
            continue;
        }

        const dateKey = getDateKey(
            new Date(month.getFullYear(), month.getMonth(), dayNumber)
        );
        const day = createElement("div", "streak-calendar-day");
        let dayStatus = "inactive";

        if (frozenDates.has(dateKey)) {
            dayStatus = "freeze-used";
            day.classList.add("freeze-used");
            day.appendChild(createElement("span", "streak-day-shield", "🛡"));
        } else if (activeDates.has(dateKey)) {
            dayStatus = "completed";
            day.classList.add("completed");
        }

        if (dateKey === currentDate) {
            day.classList.add("today");
        }

        day.setAttribute("role", "gridcell");
        day.setAttribute(
            "aria-label",
            `${monthTitle.split(" ")[0]} ${dayNumber}: ${dayStatus.replace("-", " ")}${dateKey === currentDate ? ", today" : ""}`
        );
        day.title = `${dateKey} · ${dayStatus.replace("-", " ")}`;
        day.appendChild(createElement("span", "streak-day-number", String(dayNumber)));
        grid.appendChild(day);
    }

    calendar.appendChild(grid);
    container.appendChild(calendar);

    const legend = createElement("div", "streak-calendar-legend");
    [
        ["completed", "Completed day"],
        ["freeze-used", "Freeze used"],
        ["inactive", "Missed / inactive"],
        ["today", "Today"]
    ].forEach(([status, label]) => {
        const item = createElement("span", "streak-legend-item");
        const swatch = createElement("span", `streak-legend-swatch ${status}`);
        swatch.setAttribute("aria-hidden", "true");
        item.appendChild(swatch);
        item.appendChild(createElement("span", "", label));
        legend.appendChild(item);
    });
    container.appendChild(legend);

    const explanation = createElement("ul", "streak-explanation");
    [
        "Complete at least one routine task, focus session, or daily check-in each day to keep your streak going.",
        "Miss a day? A Streak Freeze automatically protects your streak so it doesn't reset to zero.",
        "Earn 1 Freeze for every 7-day streak. Plus adds 5 bonus Freezes each calendar month."
    ].forEach(text => {
        explanation.appendChild(createElement("li", "", text));
    });
    explanation.appendChild(
        createElement("li", "", "Cloud Sync is free for every account.")
    );
    container.appendChild(explanation);
}


function renderStreakCalendarOverviews() {
    document.querySelectorAll("[data-streak-overview]").forEach(container => {
        renderStreakOverview(container);
    });
}


function navigateStreakCalendar(button, offset) {
    const container = button.closest("[data-streak-overview]");

    if (!container) {
        return;
    }

    const year = Number(container.dataset.calendarYear);
    const month = Number(container.dataset.calendarMonth);
    const next = new Date(year, month - 1 + offset, 1);
    renderStreakOverview(container, next);
}


function openStreakOverviewModal() {
    const modal = createModal("Streak & Freezes");
    const overview = createElement("div", "streak-overview");
    overview.dataset.streakOverview = "";
    modal.body.appendChild(overview);
    renderStreakOverview(overview);
    showFeatureTipOnce("streak-calendar", modal.body, overview);
    modal.modal.querySelector(".app-modal-close")?.focus();
}


function recordActiveDate(dateKey = todayKey()) {
    if (!isValidDateKey(dateKey)) {
        return;
    }

    if (!appData.activityDates.includes(dateKey)) {
        appData.activityDates.push(dateKey);
        appData.activityDates.sort();
    }

    applyStreakFreezeForMissedDays(dateKey);
    awardStreakFreezeMilestone(dateKey);
}


function awardStreakFreezeMilestone(dateKey) {
    const streak = getStreakLengthEndingAt(dateKey);

    // Celebration popups for streak milestones: 3, 7, 14, 30 days
    const celebrationMilestones = [3, 7, 14, 30];
    if (
        celebrationMilestones.includes(streak.days) &&
        typeof window.pandaMascot?.showPopup === "function"
    ) {
        window.pandaMascot.showPopup(
            `Streak milestone: ${streak.days} days!`,
            "Keep it going!"
        );
    }

    if (streak.days === 0 || streak.days % 7 !== 0) {
        return;
    }

    const rewardKey = `${streak.startDate}:${streak.days}`;
    if (appData.streakFreezeRewards.includes(rewardKey)) {
        return;
    }

    appData.streakFreezeRewards.push(rewardKey);
    appData.streakFreezeBalance += 1;
    appData.streakFreezeNotice = {
        type: "streak",
        dateKey,
        text: `${streak.days}-day streak reached! +1 Freeze earned.`
    };
    showToast(`${streak.days}-day streak! +1 Freeze earned.`);
}


function getCurrentMonthKey() {
    const today = todayKey();
    return today.slice(0, 7);
}


function ensureMonthlyPlusFreezeBonus() {
    if (!isPlusUser()) {
        return false;
    }

    const monthKey = getCurrentMonthKey();
    if (appData.plusMonthlyFreezeGrants.includes(monthKey)) {
        return false;
    }

    appData.plusMonthlyFreezeGrants.push(monthKey);
    appData.streakFreezeBalance += 5;
    appData.streakFreezeNotice = {
        type: "monthly",
        dateKey: todayKey(),
        text: "Plus monthly bonus: +5 Streak Freezes added."
    };
    saveData();
    showToast("Plus monthly bonus: +5 Streak Freezes added.");
    return true;
}


function restorePlusThemePreference() {
    const preferredTheme = APPEARANCE_THEMES.find(
        theme =>
            theme.id === appData.profile.plusTheme &&
            theme.plusOnly
    );
    if (preferredTheme) {
        appData.theme = preferredTheme.id;
    }
}


function applyFreePlanRestrictions() {
    if (isPlusUser()) {
        return false;
    }

    let changed = false;
    const selectedTheme = APPEARANCE_THEMES.find(
        theme => theme.id === appData.theme
    );
    if (selectedTheme?.plusOnly) {
        appData.profile.plusTheme = selectedTheme.id;
        appData.theme = DEFAULT_THEME_ID;
        changed = true;
    }

    if (!FREE_FOCUS_SOUNDS.includes(appData.focus.sound)) {
        stopFocusAudio();
    }

    if (appData.focus.pomodoroPhase === "break") {
        appData.focus.pomodoroPhase = "focus";
        appData.focus.running = false;
        appData.focus.startedAt = null;
        appData.focus.sessionStartedAt = null;
        appData.focus.remainingSeconds =
            appData.focus.selectedMinutes * 60;
        clearInterval(focusInterval);
        focusInterval = null;
        stopFocusAudio();
        changed = true;
    }

    return changed;
}


function expirePlusTrialIfNeeded() {
    if (
        appData.profile.plan !== "plus" ||
        appData.profile.plusAccessSource !== "trial" ||
        isPlusUser()
    ) {
        return false;
    }

    appData.profile.plan = "free";
    appData.profile.plusAccessSource = null;
    appData.profile.plusTrialEndsAt = null;
    applyFreePlanRestrictions();
    saveData();
    showToast("Your Plus preview ended. Your data is unchanged.");
    return true;
}


function setDemoPlan(plan) {
    if (plan === "plus") {
        appData.profile.plan = "plus";
        appData.profile.plusAccessSource = "demo";
        appData.profile.plusTrialEndsAt = null;
        restorePlusThemePreference();
        ensureMonthlyPlusFreezeBonus();
    } else {
        appData.profile.plan = "free";
        appData.profile.plusAccessSource = null;
        appData.profile.plusTrialEndsAt = null;
        applyFreePlanRestrictions();
    }

    saveData();
    applySavedAppearance();
    renderAll();
    closeModal();
    openProfileModal("plus");
    showToast(`Demo plan switched to ${plan === "plus" ? "Plus" : "Free"}.`);
}


function startPlusTrial() {
    if (isPlusUser()) {
        showToast("Stay Scheduled Plus is already active.");
        return;
    }

    appData.profile.plan = "plus";
    appData.profile.plusAccessSource = "trial";
    appData.profile.plusTrialEndsAt = new Date(
        Date.now() + 7 * 24 * 60 * 60 * 1000
    ).toISOString();
    restorePlusThemePreference();
    ensureMonthlyPlusFreezeBonus();
    saveData();
    applySavedAppearance();
    renderAll();
    showToast("Your 7-day Plus preview is active. No payment was collected.");
}


function getActiveGoalCount() {
    return appData.goals.filter(goal => getGoalProgress(goal) < 100).length;
}


function openPlusLimitDialog(title, message) {
    const modal = createModal(title);
    modal.body.appendChild(
        createElement("p", "plus-limit-message", message)
    );

    const actions = createElement("div", "modal-actions");
    const cancel = createElement("button", "modal-cancel", "Not now");
    cancel.type = "button";
    cancel.dataset.action = "close-modal";
    const explore = createElement(
        "button",
        "modal-submit",
        "Explore Plus"
    );
    explore.type = "button";
    explore.dataset.action = "open-plus";
    actions.appendChild(cancel);
    actions.appendChild(explore);
    modal.body.appendChild(actions);
}


function applyStreakFreezeForMissedDays(activeDateKey) {
    const activeDates = new Set([
        ...appData.activityDates,
        ...appData.streakFreezeUses.map(use => use.dateKey)
    ]);
    const cursor = parseDateKey(activeDateKey);
    const weekKey = getWeekStartKey(activeDateKey);

    while (true) {
        cursor.setDate(cursor.getDate() - 1);
        const missedDateKey = getDateKey(cursor);

        if (activeDates.has(missedDateKey)) {
            continue;
        }

        const previousDate = new Date(cursor);
        previousDate.setDate(previousDate.getDate() - 1);

        if (!activeDates.has(getDateKey(previousDate))) {
            break;
        }

        if (appData.streakFreezeBalance <= 0) {
            break;
        }

        appData.streakFreezeBalance -= 1;
        appData.streakFreezeUses.push({
            dateKey: missedDateKey,
            usedOn: activeDateKey,
            weekKey
        });
        activeDates.add(missedDateKey);
    }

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
    renderDailyCheckIn();
    renderHomeSchedule();
    renderHomeProgress();
    renderHomeGoals();
    renderHomeFocusSummary();
    renderHomeStreak();
}


function renderHomeProfile() {
    const name = getProfileName();
    const profileName = document.querySelector(".profile-name");
    const profileInitials = document.querySelector(".profile-icon");
    const profileButton = document.querySelector(".profile-button");
    const greeting = document.querySelector(".panda-message h1");

    if (profileName) {
        profileName.textContent = name;
    }

    if (profileInitials) {
        profileInitials.textContent = getProfileInitials(name);
    }

    if (profileButton) {
        profileButton.setAttribute(
            "aria-label",
            `Open profile and appearance for ${name}`
        );
    }

    const plusBadge = document.querySelector("[data-home-plus-badge]");
    if (plusBadge) {
        plusBadge.textContent = isPlusUser() ? "PLUS ACTIVE" : "PLUS";
        plusBadge.classList.toggle("active", isPlusUser());
        plusBadge.setAttribute(
            "aria-label",
            isPlusUser()
                ? "Stay Scheduled Plus is active"
                : "Explore Stay Scheduled Plus"
        );
    }

    updateCloudSyncIndicator();
    renderPandaAccessory();

    if (greeting) {
        greeting.textContent = `${getTimeBasedGreeting()}, ${name}`;
    }
}


function renderPandaAccessory() {
    const badge = document.querySelector("[data-panda-accessory]");
    if (!badge) {
        return;
    }

    clearElement(badge);
    const accessory = isPlusUser()
        ? appData.profile.pandaAccessory
        : "none";
    badge.hidden = accessory === "none";

    if (badge.hidden) {
        return;
    }

    const svg = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "svg"
    );
    svg.setAttribute("viewBox", "0 0 36 24");
    svg.setAttribute("aria-hidden", "true");

    const addShape = (tag, attributes) => {
        const shape = document.createElementNS(
            "http://www.w3.org/2000/svg",
            tag
        );
        Object.entries(attributes).forEach(([name, value]) => {
            shape.setAttribute(name, value);
        });
        svg.appendChild(shape);
    };

    if (accessory === "study-glasses") {
        addShape("path", {
            d: "M3 9h6l2 3h4l2-3h6M3 9l1 7h6l1-4m14-3-1 7h-6l-1-4",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
        });
    } else if (accessory === "headphones") {
        addShape("path", {
            d: "M5 14v-3a13 13 0 0 1 26 0v3",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "3",
            "stroke-linecap": "round"
        });
        addShape("rect", {
            x: "3", y: "12", width: "6", height: "9", rx: "2",
            fill: "currentColor"
        });
        addShape("rect", {
            x: "27", y: "12", width: "6", height: "9", rx: "2",
            fill: "currentColor"
        });
    } else if (accessory === "crown") {
        addShape("path", {
            d: "m4 8 7 5 7-9 7 9 7-5-3 13H7L4 8Z",
            fill: "currentColor",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linejoin": "round"
        });
    }

    badge.appendChild(svg);
}


function renderPandaStudio(container) {
    clearElement(container);
    container.appendChild(
        createElement("h3", "profile-section-title", "Panda Studio")
    );

    // Always show Panda Studio (demo mode for free users, full mode for Plus)
    container.appendChild(
        createElement(
            "p",
            "profile-section-description",
            "Mix and match your panda's look. Active routine styles (workout, focus, cozy, sleepy, streak) always stay clearly visible on top."
        )
    );

    // Always render full Panda Studio - demo mode for free users, full mode for Plus
    // Remove the isPlusUser() check to always show the studio
    // If not Plus user, just note that some features are Plus-only
    if (!isPlusUser()) {
        const note = createElement("p", "profile-section-subtle", "Some features are limited in demo mode. Upgrade to Stay Scheduled Plus for full access.");
        container.appendChild(note);
    }

    container.appendChild(
        createElement(
            "p",
            "profile-section-description",
            "Mix and match your panda's look. Active routine styles (workout, focus, cozy, sleepy, streak) always stay clearly visible on top."
        )
    );

    const studioGrid = createElement("div", "panda-studio-grid");
    const look = getPandaStudioLook();
    const activeMood = getAutoPandaMood();

    const preview = createElement("div", "panda-studio-preview");
    preview.innerHTML = getPandaStudioPreviewSVG(look, activeMood, 120);
    studioGrid.appendChild(preview);

    // Bamboo coins display
    const coinsBadge = createElement("div", "panda-coins-badge");
    coinsBadge.innerHTML = `
        <span style="color:var(--mint);font-weight:700;margin-right:4px">🎋</span>
        <span style="color:var(--off-white);font-size:11px">Bamboo Coins</span>
        <span style="color:var(--mint);font-weight:700" id="panda-coins-value">${appData.bambooCoins}</span>
    `;
    preview.appendChild(coinsBadge);

    const controls = createElement("div", "panda-studio-controls");
    const categories = [
        { id: "eyes", label: "Eyes", items: [["classic", "Classic"], ["sparkle", "Sparkle"], ["chill", "Chill"]] },
        { id: "ears", label: "Ears", items: [["classic", "Classic"], ["fluffy", "Fluffy"], ["inner", "Pink inside"]] },
        { id: "top", label: "Top", items: [["none", "None"], ["hoodie", "Mint Hoodie"], ["varsity", "Varsity Jacket"], ["tank", "Sport Tank"]] },
        { id: "bottom", label: "Bottom", items: [["none", "Standard"], ["joggers", "Joggers"], ["shorts", "Shorts"], ["denim", "Denim"]] }
    ];

    categories.forEach((cat) => {
        const group = createElement("div", "panda-studio-group");
        group.appendChild(createElement("div", "panda-studio-group-label", cat.label));
        const itemsWrap = createElement("div", "panda-studio-items");
        cat.items.forEach(([value, label]) => {
            const btn = createElement("button", "panda-studio-item", label);
            btn.type = "button";
            btn.dataset.action = "set-panda-look";
            btn.dataset.part = cat.id;
            btn.dataset.value = value;
            btn.setAttribute("aria-pressed", String(look[cat.id] === value));
            if (look[cat.id] === value) btn.classList.add("active");
            itemsWrap.appendChild(btn);
        });
        group.appendChild(itemsWrap);
        controls.appendChild(group);
    });

    studioGrid.appendChild(controls);

    // Panda Shop section
    const shopSection = createElement("div", "panda-shop-section");
    shopSection.innerHTML = `
        <div style="margin-top:14px;padding-top:14px;border-top:1px solid var(--border);">
            <div style="font-size:11px;color:var(--muted;margin-bottom:8px">Panda Shop</div>
            <div class="panda-shop-grid">
                <div class="panda-shop-item" data-shop-item="mint-arena">
                    <div style="width:64px;height:64px;margin:0 auto 6px;border:2px solid var(--border);border-radius:12px;background:linear-gradient(135deg,#1a365d,#0d2138);display:flex;align-items:center;justify-content:center">
                        <svg width="24" height="24" viewBox="0 0 24 24" style="fill:var(--mint);"><path d="M12 2L4 6V6c0 8 12 8 12 8s12 0 12-8zM4 6c0-3.3 2.7-6 6-6h4c3.3 0 6 2.7 6 6v4c0 3.3-2.7 6-6 6H10c-3.3 0-6-2.7-6-6zm12 4v-2c0-2-2-3-3-3h4c1 0 2 1 2 2v2c0 2-2 3-3 3zm-7.5 7.5c.83-.83 2.17-.83 2.99 0l1.5 1.5c.83.83.83 2.14 0 2.98l-1.5 1.5c-.83.83-2.14.83-2.98 0zm6.5-4.5c.83-.83 2.17-.83 2.99 0l1.5 1.5c.83.83.83 2.14 0 2.98l-1.5 1.5c-.83.83-2.14.83-2.98 0l-1.5-1.5c-.83-.83-.83-2.14 0-2.98zM12 20c-3.3 0-6-2.7-6-6h4c0 3.3 2.7 6 6 6s6-2.7 6-6h-4c0-3.3-2.7-6-6-6zm0-8c-3.3 0-6-2.7-6-6s3.3-6 6-6s6 2.7 6 6s-3.3 6-6zm6.5 2.5c-.83-.83-2.14-.83-2.98 0l-1.5-1.5c-.83-.83-.83-2.14 0-2.98l1.5-1.5c.83-.83 2.14-.83 2.98 0l1.5 1.5c.83.83.83 2.14 0 2.98l-1.5 1.5z"/></svg>
                    </div>
                    <div style="text-align:center;font-size:9px;color:var(--muted-gray)">Mint Arena</div>
                    <div style="font-size:8px;color:var(--mint);margin-top:2px">100</div>
                </div>
                <div class="panda-shop-item" data-shop-item="cozy-cabin">
                    <div style="width:64px;height:64px;margin:0 auto 6px;border:2px solid var(--border);border-radius:12px;background:linear-gradient(135deg,#3d2f1e,#2f2515);display:flex;align-items:center;justify-content:center">
                        <svg width="24" height="24" viewBox="0 0 24 24" style="fill:var(--soft-mint);"><path d="M12 2L4 6V6c0 8 12 8 12 8s12 0 12-8zM4 6C4 4.9 5.5 3.8 7.3 3.3L9 5l2-1c1.8-.5 3.3 1.1 3.3 3.3v11c0 2.2-1.8 4-4 4H5c-2.2 0-4-1.8-4-4v-6l1.7-1.2c1.5-.9 3-1.4 4.7-1.8l2c0-.4.1-.8.1-1.2zM7 13l5 5v4h2v-6l-2-1.5c-.8-.6-1.7-1-2.7-1l2c0-.4.1-.8.1-1.2zm6.6-7.4L18 9.6l1.4 3H5l1.4-3L7.4 3zM12 5.5c-.58-.46-1.33-.4-1.83.09L15 6h2v5h-2zm1.5 5.5c.83-.83 2.14-.83 2.98 0l1.5 1.5c.83.83.83 2.14 0 2.98l-1.5 1.5c-.83.83-2.14.83-2.98 0l-1.5-1.5c-.83-.83-.83-2.14 0-2.98z"/></svg>
                    </div>
                    <div style="text-align:center;font-size:9px;color:var(--muted-gray)">Cozy Cabin</div>
                    <div style="font-size:8px;color:var(--mint);margin-top:2px">150</div>
                </div>
                <div class="panda-shop-item" data-shop-item="starlight-night">
                    <div style="width:64px;height:64px;margin:0 auto 6px;border:2px solid var(--border);border-radius:12px;background:linear-gradient(135deg,#1a1a2e,#0d0d2a);display:flex;align-items:center;justify-content:center">
                        <svg width="24" height="24" viewBox="0 0 24 24" style="fill:var(--soft-mint);"><path d="M12 2L4 12h3v8h2v-6H9v5c0 1.1.9 2 2 2h4c1.1 0 2-.9 2-2v-6h2v6h3l8-8zm0 2c-3.87 0-7 3.13-7 7v2h14v-2c0-3.87-3.13-7-7-7zM2 4.8l5.5 4.5 5.2-4.3L13.1 5l1.6 3.6L13 15l3.1-2.6L15 21l2.2-1.8L18 15l1.6 3.6L19.6 5z"/></svg>
                    </div>
                    <div style="text-align:center;font-size:9px;color:var(--muted-gray)">Starlight Night</div>
                    <div style="font-size:8px;color:var(--mint);margin-top:2px">200</div>
                </div>
            </div>
        </div>
    `;
    studioGrid.appendChild(shopSection);
}


function selectPandaAccessory(accessory) {
    const allowed = ["none", "study-glasses", "headphones", "crown"];
    if (!isPlusUser() || !allowed.includes(accessory)) {
        return;
    }

    appData.profile.pandaAccessory = accessory;
    saveData();
    renderPandaAccessory();

    const studio = document.querySelector(".profile-panda-studio");
    if (studio) {
        renderPandaStudio(studio);
    }
}

function getPandaStudioLook() {
    try {
        return Object.assign(
            { eyes: "classic", ears: "classic", top: "none", bottom: "none" },
            JSON.parse(localStorage.getItem("pandaStudioLook") || "{}")
        );
    } catch (e) {
        return { eyes: "classic", ears: "classic", top: "none", bottom: "none" };
    }
}

function getAutoPandaMood() {
    try {
        if (document.body?.dataset?.focusRunning === "true") return "focus";
        const data = appData || {};
        const routines = Array.isArray(data.routines) ? data.routines : [];
        const today = new Date().getDay();
        const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        const todayName = dayNames[today];

        const hasSportToday = routines.some((r) => {
            const days = Array.isArray(r.days) ? r.days : [];
            const scheduled = days.length === 0 || days.includes("Every day") || days.includes(todayName);
            if (!scheduled) return false;
            return /sport|fitness/i.test(r.category || "") || (r.tasks || []).some((t) => /push|pull|squat|plank|curl|run|workout|yoga|cardio|dumbbell|gym/i.test(t.name || t.title || ""));
        });
        if (hasSportToday) return "fitness";

        const hasStudyToday = routines.some((r) => {
            const days = Array.isArray(r.days) ? r.days : [];
            const scheduled = days.length === 0 || days.includes("Every day") || days.includes(todayName);
            if (!scheduled) return false;
            return /school|study/i.test(r.category || "");
        });
        const hasEveningToday = routines.some((r) => {
            const days = Array.isArray(r.days) ? r.days : [];
            const scheduled = days.length === 0 || days.includes("Every day") || days.includes(todayName);
            if (!scheduled) return false;
            return /evening/i.test(r.category || "");
        });

        const hour = new Date().getHours();
        if ((data.stats?.focusMinutesToday || 0) > 0 || hasStudyToday) return "focus";
        if (hour >= 21 || hasEveningToday) return "sleepy";
        if (data.dailyEnergy === "low") return "cozy";
        return "default";
    } catch (e) {
        return "default";
    }
}

function getPandaStudioPreviewSVG(look, mood, size) {
    const isFitness = mood === "fitness";
    const isFocus = mood === "focus";
    const isCozy = mood === "cozy";
    const isSleepy = mood === "sleepy";
    const isKing = mood === "king";
    const isFreeze = mood === "freeze";

    const topColor = { hoodie: "#10b981", varsity: "#3b82f6", tank: "#f59e0b" }[look.top] || "";
    const pantColor = { joggers: "#334155", shorts: "#0ea5e9", denim: "#2563eb" }[look.bottom] || "#182232";
    const topPath = look.top === "hoodie"
        ? `<path d="M62 120 Q105 130 148 120 L148 154 Q105 162 62 154 Z" fill="${topColor}" opacity="0.95"/>`
        : look.top === "varsity"
          ? `<path d="M62 120 Q105 130 148 120 L148 154 Q105 162 62 154 Z" fill="${topColor}" opacity="0.95"/><rect x="62" y="120" width="86" height="6" rx="3" fill="#182232" opacity="0.35"/>`
          : look.top === "tank"
            ? `<path d="M70 122 Q105 128 140 122 L140 148 Q105 156 70 148 Z" fill="${topColor}" opacity="0.95"/>`
            : "";

    return `<svg class="ss-duo-panda mood-${mood}" viewBox="0 0 220 210" width="${size}" height="${Math.round(size * 0.96)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Panda Studio preview" style="display:block;max-width:100%;height:auto;">
      <defs><style>
        .ss-duo-panda{overflow:visible}
        .panda-body-group{animation:ssPandaBreathe 3.4s ease-in-out infinite;transform-origin:105px 165px}
        .panda-head-group{animation:ssPandaHeadTilt 6s ease-in-out infinite;transform-origin:105px 115px}
        .panda-left-arm{transform-origin:64px 124px;animation:ssPandaLeftIdle 4s ease-in-out infinite}
        .panda-right-arm{transform-origin:146px 124px}
        .mood-fitness .panda-right-arm{animation:ssPandaCurl 2.2s ease-in-out infinite}
        @keyframes ssPandaBreathe{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(-3px) scaleY(1.02)}}
        @keyframes ssPandaHeadTilt{0%,100%{transform:rotate(0)}30%{transform:rotate(-3deg)}70%{transform:rotate(3deg)}}
        @keyframes ssPandaLeftIdle{0%,100%{transform:rotate(0)}50%{transform:rotate(-6deg)}}
        @keyframes ssPandaCurl{0%,100%{transform:rotate(4deg)}50%{transform:rotate(-45deg)}}
      </style></defs>
      <g class="panda-body-group">
        <ellipse cx="105" cy="194" rx="46" ry="8" fill="rgba(0,0,0,0.26)"/>
        <rect x="71" y="160" width="24" height="30" rx="12" fill="${pantColor}"/>
        <rect x="115" y="160" width="24" height="30" rx="12" fill="${pantColor}"/>
        <rect x="61" y="112" width="88" height="66" rx="34" fill="#ffffff" stroke="#182232" stroke-width="5"/>
        <ellipse cx="105" cy="146" rx="28" ry="22" fill="#eef4fa"/>
        ${topPath}
        ${isFitness ? `<g fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round"><path d="M90 134 Q105 137 120 134"/><path d="M89 145 Q105 148 121 145"/><path d="M91 156 Q105 159 119 156"/><line x1="105" y1="130" x2="105" y2="160"/></g>` : ""}
        ${isCozy ? `<path d="M56 138 Q105 128 154 138 L150 176 Q105 184 60 176 Z" fill="#38bdf8" opacity="0.95"/>` : ""}
        <g class="panda-left-arm"><rect x="44" y="118" width="22" height="40" rx="11" transform="rotate(14 55 118)" fill="#182232"/></g>
        <g class="panda-right-arm">
          <rect x="142" y="118" width="22" height="40" rx="11" transform="rotate(-14 153 118)" fill="#182232"/>
          ${isFitness ? `<g transform="translate(156,152)"><rect x="-16" y="-3" width="32" height="6" rx="3" fill="#64748b"/><rect x="-20" y="-10" width="7" height="20" rx="3" fill="#10b981"/><rect x="13" y="-10" width="7" height="20" rx="3" fill="#10b981"/></g>` : ""}
          ${isCozy ? `<g transform="translate(150,148)"><rect x="-7" y="-7" width="16" height="16" rx="4" fill="#f59e0b"/><path d="M9 -3 Q14 -3 14 1 Q14 5 9 5" stroke="#f59e0b" stroke-width="2.5" fill="none"/></g>` : ""}
          ${isFreeze ? `<path d="M150 128 L166 134 L164 151 Q157 161 150 164 Q143 161 140 151 L138 134 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2"/>` : ""}
        </g>
        <g class="panda-head-group">
          <circle cx="63" cy="50" r="${look.ears === "fluffy" ? 21 : 18}" fill="#182232"/><circle cx="147" cy="50" r="${look.ears === "fluffy" ? 21 : 18}" fill="#182232"/>
          ${look.ears === "inner" ? `<circle cx="63" cy="50" r="9" fill="#fda4af"/><circle cx="147" cy="50" r="9" fill="#fda4af"/>` : ""}
          <rect x="49" y="44" width="112" height="84" rx="42" fill="#ffffff" stroke="#182232" stroke-width="5"/>
          ${isFitness ? `<rect x="52" y="58" width="106" height="9" rx="4" fill="#10b981"/>` : ""}
          ${isKing ? `<polygon points="80,46 88,24 105,38 122,24 130,46" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>` : ""}
          ${isSleepy ? `<path d="M60 54 Q105 18 160 52 L168 68 L152 64 Q105 40 60 54 Z" fill="#6366f1"/><circle cx="169" cy="69" r="6" fill="#ffffff"/>` : ""}
          ${isFocus ? `<g stroke="#10b981" stroke-width="3.5" fill="none"><circle cx="81" cy="84" r="16"/><circle cx="129" cy="84" r="16"/><line x1="97" y1="84" x2="113" y2="84"/><path d="M44 82 C44 40, 166 40, 166 82" stroke="#10b981" stroke-width="6"/><rect x="37" y="70" width="12" height="26" rx="6" fill="#10b981"/><rect x="161" y="70" width="12" height="26" rx="6" fill="#10b981"/></g>` : ""}
          <ellipse cx="81" cy="84" rx="16" ry="13" transform="rotate(-14 81 84)" fill="#182232"/><ellipse cx="129" cy="84" rx="16" ry="13" transform="rotate(14 129 84)" fill="#182232"/>
          <g class="normal-eyes">
            ${isSleepy ? `<path d="M73 84 Q81 90 89 84" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/><path d="M121 84 Q129 90 137 84" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/>` : isCozy ? `<path d="M75 85 Q81 88 87 85" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M123 85 Q129 88 135 85" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round" fill="none"/>` : look.eyes === "sparkle" ? `<circle cx="82" cy="83" r="7.5" fill="#fff"/><circle cx="84" cy="81" r="3" fill="#182232"/><circle cx="79" cy="79" r="1.6" fill="#fff"/><circle cx="128" cy="83" r="7.5" fill="#fff"/><circle cx="126" cy="81" r="3" fill="#182232"/><circle cx="123" cy="79" r="1.6" fill="#fff"/>` : look.eyes === "chill" ? `<rect x="73" y="81" width="17" height="5" rx="2.5" fill="#fff"/><rect x="120" y="81" width="17" height="5" rx="2.5" fill="#fff"/>` : `<circle cx="82" cy="83" r="6.5" fill="#fff"/><circle cx="84" cy="81" r="2.5" fill="#182232"/><circle cx="128" cy="83" r="6.5" fill="#fff"/><circle cx="126" cy="81" r="2.5" fill="#182232"/><rect class="panda-lid" x="73" y="75" width="18" height="16" rx="6" fill="#182232"/><rect class="panda-lid" x="119" y="75" width="18" height="16" rx="6" fill="#182232"/>`}
          </g>
          <g class="happy-eyes"><path d="M73 86 Q81 77 89 86" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/><path d="M121 86 Q129 77 137 86" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/></g>
          <ellipse cx="67" cy="99" rx="7" ry="4" fill="#fda4af" opacity="0.7"/><ellipse cx="143" cy="99" rx="7" ry="4" fill="#fda4af" opacity="0.7"/>
          <ellipse cx="105" cy="97" rx="7" ry="5" fill="#182232"/><path d="M96 105 Q105 113 114 105" stroke="#182232" stroke-width="3.5" stroke-linecap="round" fill="none"/>
        </g>
      </g>
      ${isFreeze ? `<g transform="translate(158,118)"><path d="M0 0 L16 6 L14 23 Q7 33 0 26 Q-7 33 -9 23 L-11 6 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2"/><circle cx="8" cy="14" r="2" fill="#ffffff" opacity="0.9"/></g>` : ""}
    </svg>`;
}

function getTimeBasedGreeting() {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
        return "Good morning";
    }

    if (hour >= 12 && hour < 18) {
        return "Good afternoon";
    }

    return "Good evening";
}


function getProfileName() {
    const name = typeof appData.profile?.name === "string"
        ? appData.profile.name.trim()
        : "";

    return name || DEFAULT_DATA.profile.name;
}


function getProfileInitials(name) {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(part => part.charAt(0).toUpperCase())
        .join("") || "R";
}


function renderHomeStreak() {
    const streakNumber = document.querySelector(".streak-number");

    if (streakNumber) {
        streakNumber.textContent = getCurrentStreak();
    }

    renderStreakFreezeStatus();
    renderStreakCalendarOverviews();
}


function renderDailyCheckIn() {
    const card = document.querySelector(".daily-checkin-card");

    if (!card) {
        return;
    }

    const selectedEnergy = appData.dailyEnergyCheckIns[todayKey()];
    const messages = {
        low: "Take it easy today. Pick just one short task or a 10-minute focus block.",
        steady: "Good pace. Stick to your main routine and take short breaks.",
        high: "Great momentum. Knock out your hardest task or biggest goal first."
    };
    const pandaMessage = document.querySelector("[data-panda-energy-copy]");

    if (pandaMessage) {
        pandaMessage.textContent = messages[selectedEnergy]
            || "Plan the day, then focus on one task at a time.";
    }

    card.querySelectorAll(".daily-energy-option").forEach(button => {
        const isSelected = button.dataset.energy === selectedEnergy;
        button.classList.toggle("selected", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
    });
}


function saveDailyEnergyCheckIn(level) {
    if (!ENERGY_LEVELS.includes(level)) {
        return;
    }

    appData.dailyEnergyCheckIns[todayKey()] = level;
    recordActiveDate();
    saveData();
    renderDailyCheckIn();
    renderHomeStreak();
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

    const today = getTodayRoutineDay();
    const todayRoutines = appData.routines.filter(routine =>
        normalizeRoutineDays(routine.days).includes(today)
    );

    if (todayRoutines.length === 0) {
        const hasRoutines = appData.routines.length > 0;

        scheduleSection.appendChild(
            createEmptyState({
                icon: "＋",
                title: hasRoutines
                    ? "Nothing scheduled for today"
                    : "No routines scheduled yet",
                description: hasRoutines
                    ? "Choose today's schedule days for a routine."
                    : "Add a routine to plan your day.",
                buttonText: hasRoutines ? "View routines" : "Create Routine",
                action: hasRoutines ? "open-routines" : "new-routine"
            })
        );

        return;
    }

    todayRoutines.slice(0, 3).forEach(routine => {
        scheduleSection.appendChild(
            createHomeRoutineCard(routine)
        );
    });

    if (todayRoutines.length > 3) {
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

function createRoutineMenu(routine, buttonClass) {
    const container = createElement("div", "routine-menu-container");
    const trigger = createElement("button", buttonClass, "•••");
    trigger.type = "button";
    trigger.dataset.action = "toggle-routine-menu";
    trigger.dataset.id = routine.id;
    trigger.setAttribute("aria-label", `Options for ${routine.name}`);
    trigger.setAttribute("aria-haspopup", "menu");
    trigger.setAttribute("aria-expanded", "false");

    const menu = createElement("div", "routine-actions-menu");
    menu.hidden = true;
    menu.setAttribute("role", "menu");
    menu.setAttribute("aria-label", `${routine.name} options`);

    const actions = [
        ["Edit Routine", "edit-routine"],
        ["Delete Routine", "delete-routine"]
    ];
    if (isPlusUser()) {
        actions.splice(1, 0, ["Duplicate Routine", "duplicate-routine"]);
    }

    actions.forEach(([label, action]) => {
        const item = createElement(
            "button",
            `routine-menu-item${action === "delete-routine" ? " danger" : ""}`,
            label
        );
        item.type = "button";
        item.dataset.action = action;
        item.dataset.id = routine.id;
        item.setAttribute("role", "menuitem");
        menu.appendChild(item);
    });

    container.appendChild(trigger);
    container.appendChild(menu);

    return container;
}


function createHomeRoutineCard(routine) {
    const article = createElement(
        "article",
        `routine-card ${normalizeCategory(routine.category)}`
    );
    article.dataset.action = "open-routine-runner";
    article.dataset.id = routine.id;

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
        getRoutineMetaText(routine)
    );

    titleArea.appendChild(title);
    titleArea.appendChild(category);
    const reminderBadge = createRoutineReminderBadge(routine);
    if (reminderBadge) {
        titleArea.appendChild(reminderBadge);
    }

    const menu = createRoutineMenu(routine, "more-button");

    top.appendChild(icon);
    top.appendChild(titleArea);
    top.appendChild(menu);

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
    openButton.dataset.action = "open-routine-runner";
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


function renderHomeFocusSummary() {
    const summary = document.querySelector(".home-focus-summary");

    if (!summary) {
        return;
    }

    const minutes = summary.querySelector("[data-focus-minutes]");
    const sessions = summary.querySelector("[data-focus-sessions]");

    if (minutes) {
        minutes.textContent = formatFocusDuration(
            getFocusMinutesToday()
        );
    }

    if (sessions) {
        sessions.textContent = getFocusSessionCountThisWeek();
    }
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
                title: "No goals yet",
                description:
                    "Add a long-term goal to track progress here.",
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
        goal.description || "Update this goal as you make progress."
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
        count.textContent = `${appData.routines.length} ${
            appData.routines.length === 1 ? "routine" : "routines"
        }`;
    }

    if (appData.routines.length === 0) {
        section.appendChild(
            createEmptyState({
                icon: "＋",
                title: "No routines yet",
                description:
                    "Create a routine for a regular part of your day.",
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
    card.dataset.action = "open-routine-runner";
    card.dataset.id = routine.id;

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
        getRoutineMetaText(routine)
    );

    titleArea.appendChild(title);
    titleArea.appendChild(meta);
    titleArea.appendChild(
        createElement(
            "p",
            "routine-schedule-days",
            `Scheduled: ${getRoutineDaysLabel(routine.days)}`
        )
    );
    const reminderBadge = createRoutineReminderBadge(routine);
    if (reminderBadge) {
        titleArea.appendChild(reminderBadge);
    }

    const menu = createRoutineMenu(routine, "routine-more");

    top.appendChild(icon);
    top.appendChild(titleArea);
    top.appendChild(menu);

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
    openButton.dataset.action = "open-routine-runner";
    openButton.dataset.id = routine.id;

    bottom.appendChild(statusElement);
    bottom.appendChild(openButton);

    card.appendChild(top);
    card.appendChild(progressArea);
    card.appendChild(taskList);
    card.appendChild(bottom);

    return card;
}


function createRoutineReminderBadge(routine) {
    if (
        routine.reminderEnabled !== true ||
        !isValidReminderTime(routine.reminderTime)
    ) {
        return null;
    }

    const badge = createElement("span", "routine-reminder-badge");
    badge.setAttribute("aria-label", `Reminder at ${routine.reminderTime}`);
    const bell = createElement("span", "", "🔔");
    bell.setAttribute("aria-hidden", "true");
    badge.appendChild(bell);
    badge.appendChild(
        createElement("time", "", routine.reminderTime)
    );
    return badge;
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
    updateFocusProgress();
    renderStreakCalendarOverviews();
    renderProgressHeatmap();
}


function getActivityCountForDate(dateKey) {
    const completedTasks = Number(
        appData.history?.[dateKey]?.completedTasks
    ) || 0;
    const focusSessions = appData.focusSessions.filter(
        session => getFocusSessionDateKey(session) === dateKey
    ).length;
    const checkIn = appData.dailyEnergyCheckIns[dateKey] ? 1 : 0;

    return completedTasks + focusSessions + checkIn;
}


function renderProgressHeatmap() {
    const container = document.querySelector("[data-progress-heatmap]");
    if (!container) {
        return;
    }

    clearElement(container);
    if (!isPlusUser()) {
        const preview = createElement("aside", "heatmap-plus-preview");
        preview.appendChild(
            createElement("span", "plus-preview-label", "PLUS PREVIEW")
        );
        preview.appendChild(
            createElement(
                "strong",
                "plus-preview-title",
                "See a full month of activity at a glance."
            )
        );
        preview.appendChild(
            createElement(
                "p",
                "plus-preview-description",
                "The 30-day heatmap highlights completed tasks, Focus sessions, and check-ins."
            )
        );
        const link = createElement(
            "a",
            "plus-inline-link",
            "Explore Plus"
        );
        link.href = "plus.html";
        preview.appendChild(link);
        container.appendChild(preview);
        return;
    }

    const today = parseDateKey(todayKey());
    const grid = createElement("div", "activity-heatmap-grid");
    grid.setAttribute("role", "grid");
    grid.setAttribute("aria-label", "Activity over the last 30 days");

    for (let offset = 29; offset >= 0; offset--) {
        const date = new Date(today);
        date.setDate(date.getDate() - offset);
        const dateKey = getDateKey(date);
        const count = getActivityCountForDate(dateKey);
        const level = count === 0
            ? 0
            : count === 1
                ? 1
                : count <= 3
                    ? 2
                    : 3;
        const day = createElement(
            "span",
            `activity-heatmap-day level-${level}`
        );
        day.setAttribute("role", "gridcell");
        day.setAttribute(
            "aria-label",
            `${date.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric"
            })}: ${count} activities`
        );
        day.title = `${dateKey} · ${count} activities`;
        grid.appendChild(day);
    }

    container.appendChild(grid);
    const legend = createElement("div", "activity-heatmap-legend");
    [
        ["level-0", "No activity"],
        ["level-1", "1 activity"],
        ["level-2", "2–3"],
        ["level-3", "4+"]
    ].forEach(([level, label]) => {
        const item = createElement("span", "activity-heatmap-legend-item");
        item.appendChild(createElement("span", `activity-heatmap-day ${level}`));
        item.appendChild(createElement("span", "", label));
        legend.appendChild(item);
    });
    container.appendChild(legend);
}


function updateFocusProgress() {
    const minutes = document.querySelector("[data-focus-week-minutes]");
    const sessions = document.querySelector("[data-focus-week-sessions]");
    const historyList = document.querySelector("[data-focus-history-list]");

    if (minutes) {
        minutes.textContent = formatFocusDuration(getFocusMinutesThisWeek());
    }

    if (sessions) {
        sessions.textContent = getFocusSessionCountThisWeek();
    }

    if (!historyList) {
        return;
    }

    clearElement(historyList);

    const recentSessions = [...appData.focusSessions]
        .sort((left, right) =>
            new Date(right.completedAt) - new Date(left.completedAt)
        )
        .slice(0, 5);

    if (recentSessions.length === 0) {
        historyList.appendChild(
            createElement(
                "p",
                "focus-history-empty",
                "Complete a Focus session to start your history."
            )
        );
        return;
    }

    recentSessions.forEach(session => {
        const item = createElement("div", "focus-history-item");
        const details = createElement("div", "focus-history-details");
        const task = createElement(
            "strong",
            "",
            session.task || "Focus session"
        );
        const date = new Date(session.completedAt);
        const dateLabel = Number.isNaN(date.getTime())
            ? ""
            : date.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric"
            });
        const metadataParts = [
            dateLabel ? `Completed ${dateLabel}` : "Completed"
        ];

        if (session.goalName) {
            metadataParts.push(`Goal: ${session.goalName}`);
        }

        const metadata = createElement(
            "span",
            "",
            metadataParts.join(" · ")
        );
        const duration = createElement(
            "strong",
            "focus-history-duration",
            formatFocusDuration(Number(session.durationMinutes) || 0)
        );

        details.appendChild(task);
        details.appendChild(metadata);
        item.appendChild(details);
        item.appendChild(duration);
        historyList.appendChild(item);
    });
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

    renderStreakFreezeStatus();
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

    const goalCount = page.querySelector(".goal-count");

    if (goalCount) {
        const count = appData.goals.length;
        goalCount.textContent = `${count} goal${count === 1 ? "" : "s"}`;
    }

    updateGoalSummary(page);
}


function createGoalPageCard(goal) {
    const progress = getGoalProgress(goal);

    const card = createElement(
        "article",
        `goal-card ${normalizeCategory(goal.category)}`
    );
    card.dataset.goalId = goal.id;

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
        goal.description || "Track updates toward this target."
    );

    info.appendChild(category);
    info.appendChild(title);
    info.appendChild(description);

    top.appendChild(icon);
    top.appendChild(info);
    top.appendChild(createGoalMenu(goal));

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
    update.setAttribute("aria-label", `Update progress for ${goal.name}`);

    bottom.appendChild(update);

    card.appendChild(top);
    card.appendChild(progressInfo);
    card.appendChild(progressBar);
    card.appendChild(bottom);

    return card;
}


function createGoalMenu(goal) {
    const container = createElement("div", "routine-menu-container");
    const trigger = createElement("button", "routine-more", "•••");
    trigger.type = "button";
    trigger.dataset.action = "toggle-goal-menu";
    trigger.dataset.id = goal.id;
    trigger.setAttribute("aria-label", `Options for ${goal.name}`);
    trigger.setAttribute("aria-haspopup", "menu");
    trigger.setAttribute("aria-expanded", "false");

    const menu = createElement("div", "routine-actions-menu");
    menu.hidden = true;
    menu.setAttribute("role", "menu");
    menu.setAttribute("aria-label", `${goal.name} options`);
    [
        ["Edit Goal", "edit-goal"],
        ["Delete Goal", "delete-goal"]
    ].forEach(([label, action]) => {
        const item = createElement(
            "button",
            `routine-menu-item${action === "delete-goal" ? " danger" : ""}`,
            label
        );
        item.type = "button";
        item.dataset.action = action;
        item.dataset.id = goal.id;
        item.setAttribute("role", "menuitem");
        menu.appendChild(item);
    });

    container.appendChild(trigger);
    container.appendChild(menu);
    return container;
}


function updateGoalSummary(page) {
    const summaryCards = page.querySelectorAll(
        ".goal-summary-card"
    );

    const completed = appData.goals.filter(
        goal => getGoalProgress(goal) >= 100
    ).length;
    const active = appData.goals.length - completed;
    const average = getAverageGoalProgress();

    const values = [
        active,
        completed,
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


function openUpdateGoalModal(id) {
    const goal = appData.goals.find(item => item.id === id);

    if (!goal) {
        return;
    }

    const modal = createModal("Update goal progress");
    const form = createElement("form", "app-form goal-update-form");
    const goalName = createElement("p", "goal-update-name", goal.name);
    const group = createElement("div", "form-group");
    const label = createElement("label", "form-label", "Current value");
    const input = createElement("input", "goal-update-input");

    label.htmlFor = "goal-current-value";
    input.id = "goal-current-value";
    input.name = "current";
    input.type = "number";
    input.min = "0";
    input.step = "any";
    input.required = true;
    input.value = goal.current;
    input.inputMode = "decimal";

    group.appendChild(label);

    const valueControls = createElement("div", "goal-value-controls");
    const decrease = createElement("button", "goal-value-step", "−");
    decrease.type = "button";
    decrease.setAttribute("aria-label", "Decrease current value");

    const increase = createElement("button", "goal-value-step", "+");
    increase.type = "button";
    increase.setAttribute("aria-label", "Increase current value");

    valueControls.appendChild(decrease);
    valueControls.appendChild(input);
    valueControls.appendChild(increase);
    group.appendChild(valueControls);

    const preview = createElement("div", "goal-update-preview");
    const previewDetails = createElement("div", "goal-update-preview-details");
    const previewValue = createElement("span", "goal-update-preview-value");
    const previewPercentage = createElement("strong", "goal-update-preview-percentage");
    const previewBar = createElement("div", "goal-update-preview-bar");
    const previewFill = createElement("div", "goal-update-preview-fill");
    const feedback = createElement("p", "goal-update-feedback");

    previewBar.appendChild(previewFill);
    previewDetails.appendChild(previewValue);
    previewDetails.appendChild(previewPercentage);
    preview.appendChild(previewDetails);
    preview.appendChild(previewBar);
    preview.appendChild(feedback);

    const actions = createElement("div", "modal-actions");
    const cancel = createElement("button", "modal-cancel", "Cancel");
    cancel.type = "button";
    cancel.addEventListener("click", closeModal);

    const save = createElement("button", "modal-submit", "Save Progress");
    save.type = "submit";
    actions.appendChild(cancel);
    actions.appendChild(save);

    function updatePreview() {
        const value = Number(input.value);

        if (!input.value || !Number.isFinite(value) || value < 0) {
            previewValue.textContent = `— / ${getGoalUnitText(goal, goal.target)}`;
            previewPercentage.textContent = "0%";
            previewFill.style.width = "0%";
            feedback.textContent = "";
            return;
        }

        const previewGoal = {
            ...goal,
            current: value
        };
        const percentage = getGoalProgress(previewGoal);

        previewValue.textContent =
            `${getGoalUnitText(goal, value)} / ${getGoalUnitText(goal, goal.target)}`;
        previewPercentage.textContent = `${percentage}%`;
        previewFill.style.width = `${percentage}%`;
        feedback.textContent = percentage >= 100
            ? "Target reached."
            : `${getGoalUnitText(goal, getGoalRemaining(previewGoal))} to go`;
    }

    decrease.addEventListener("click", () => {
        const value = Number(input.value) || 0;
        input.value = String(Math.max(0, value - 1));
        updatePreview();
    });

    increase.addEventListener("click", () => {
        const value = Number(input.value) || 0;
        input.value = String(value + 1);
        updatePreview();
    });

    input.addEventListener("input", updatePreview);

    form.appendChild(goalName);
    form.appendChild(group);
    form.appendChild(preview);
    form.appendChild(actions);

    form.addEventListener("submit", event => {
        event.preventDefault();

        const current = Number(input.value);

        if (!Number.isFinite(current) || current < 0) {
            input.focus();
            return;
        }

        const wasComplete = getGoalProgress(goal) >= 100;
        goal.current = current;
        goal.currentValue = current;

        if (getGoalProgress(goal) >= 100) {
            goal.completedAt = goal.completedAt || new Date().toISOString();
        } else {
            delete goal.completedAt;
        }

        saveData();
        closeModal();
        renderAll();

        if (!wasComplete && getGoalProgress(goal) >= 100) {
            showToast("Goal completed.");
        }
    });

    modal.body.appendChild(form);
    updatePreview();
    input.focus();
}


/* =========================================================
   FOCUS PAGE
========================================================= */

function renderFocusPage() {
    const page = document.querySelector(".focus-page");

    if (!page) {
        return;
    }

    renderFocusGoalOptions();
    renderFocusSoundControls();
    renderPomodoroControls();

    const taskInput = page.querySelector("#focus-task-input");

    if (taskInput && taskInput.value !== appData.focus.task) {
        taskInput.value = appData.focus.task;
    }

    updateFocusSessionTask();
    updateFocusTimerDisplay();

    const statCards = page.querySelectorAll(
        ".focus-stat-card"
    );

    if (statCards[0]) {
        const number =
            statCards[0].querySelector("strong");

        if (number) {
            number.textContent =
                `${getFocusMinutesToday()} min`;
        }
    }

    if (statCards[1]) {
        const number =
            statCards[1].querySelector("strong");

        if (number) {
            number.textContent =
                getFocusSessionCountThisWeek();
        }
    }
}


function renderFocusGoalOptions() {
    const select = document.querySelector("#focus-goal-select");

    if (!select) {
        return;
    }

    const sessionInProgress = Boolean(appData.focus.sessionStartedAt);
    const selectedGoalId = sessionInProgress
        ? appData.focus.sessionGoalId
        : appData.focus.goalId;
    const activeGoals = appData.goals.filter(
        goal => getGoalProgress(goal) < 100
    );
    const selectedGoal = selectedGoalId
        ? appData.goals.find(goal => goal.id === selectedGoalId)
        : null;

    if (
        selectedGoal &&
        !activeGoals.some(goal => goal.id === selectedGoal.id)
    ) {
        if (sessionInProgress) {
            activeGoals.push(selectedGoal);
        } else {
            appData.focus.goalId = null;
            saveData();
        }
    }

    clearElement(select);
    const noGoal = createElement("option", "", "No goal linked");
    noGoal.value = "";
    select.appendChild(noGoal);

    activeGoals.forEach(goal => {
        const option = createElement(
            "option",
            "",
            `${goal.name} — ${getGoalUnitText(goal, goal.current)} / ${getGoalUnitText(goal, goal.target)}`
        );
        option.value = String(goal.id);
        select.appendChild(option);
    });

    select.value = selectedGoalId || "";
    select.disabled = sessionInProgress;
}


function renderFocusSoundControls() {
    const select = document.querySelector("#focus-sound-select");
    const volume = document.querySelector("#focus-sound-volume");
    const volumeValue = document.querySelector(
        "[data-focus-sound-volume-value]"
    );

    if (select) {
        select.value = appData.focus.sound;
        select.querySelectorAll("option").forEach(option => {
            const plusOnly = !FREE_FOCUS_SOUNDS.includes(option.value);
            option.disabled = plusOnly && !isPlusUser();
            option.textContent = `${getFocusSoundName(option.value)}${
                plusOnly && !isPlusUser() ? " · Plus" : ""
            }`;
        });
    }

    if (volume) {
        volume.value = String(appData.focus.soundVolume);
    }

    if (volumeValue) {
        volumeValue.textContent = `${appData.focus.soundVolume}%`;
    }

    if (isPomodoroBreak()) {
        setFocusSoundStatus("Sound pauses during Pomodoro breaks.");
    } else if (
        !isPlusUser() &&
        !FREE_FOCUS_SOUNDS.includes(appData.focus.sound)
    ) {
        setFocusSoundStatus("This Focus sound is included with Plus.");
    } else if (!appData.focus.running || appData.focus.sound === "off") {
        setFocusSoundStatus(
            appData.focus.sound === "off"
                ? "Sound is off."
                : "Sound plays only while your timer is running."
        );
    }
}


function isPomodoroBreak() {
    return isPlusUser() &&
        appData.focus.pomodoroAutoCycle &&
        appData.focus.pomodoroPhase === "break";
}


function renderPomodoroControls() {
    const checkbox = document.querySelector("#focus-pomodoro-enabled");
    const upgrade = document.querySelector("[data-pomodoro-upgrade]");
    const status = document.querySelector("[data-pomodoro-status]");

    if (!checkbox) {
        return;
    }

    checkbox.checked = isPlusUser() && appData.focus.pomodoroAutoCycle;
    checkbox.disabled = !isPlusUser() ||
        appData.focus.running ||
        Boolean(appData.focus.sessionStartedAt);
    if (upgrade) {
        upgrade.hidden = isPlusUser();
    }
    if (status) {
        status.textContent = !isPlusUser()
            ? ""
            : isPomodoroBreak()
            ? `Short break · ${appData.focus.pomodoroCompletedRounds} of ${POMODORO_SESSIONS_PER_CYCLE} rounds complete.`
            : appData.focus.pomodoroAutoCycle
                ? `${appData.focus.pomodoroCompletedRounds} of ${POMODORO_SESSIONS_PER_CYCLE} rounds complete.`
                : "";
    }
}


function updateFocusSessionTask() {
    const task = document.querySelector("[data-focus-session-task]");

    if (!task) {
        return;
    }

    task.textContent = appData.focus.task.trim()
        || (appData.focus.running || appData.focus.sessionStartedAt
            ? "Quick Focus Session"
            : "Choose a task below.");
}


/* =========================================================
   FOCUS TIMER
========================================================= */

function setupFocusTimer() {
    const page = document.querySelector(".focus-page");

    if (page) {
        const durationButtons =
            page.querySelectorAll(".focus-time-button");

        durationButtons.forEach(button => {
            button.addEventListener("click", () => {
                if (!appData.focus.running) {
                    setFocusDuration(Number(button.dataset.minutes));
                }
            });

            button.classList.toggle(
                "active",
                Number(button.dataset.minutes) === appData.focus.selectedMinutes
            );
        });

        const taskInput = page.querySelector("#focus-task-input");

        if (taskInput) {
            taskInput.value = appData.focus.task;
            taskInput.addEventListener("input", () => {
                appData.focus.task = taskInput.value;
                saveData();
                updateFocusSessionTask();
            });
        }

        const goalSelect = page.querySelector("#focus-goal-select");

        if (goalSelect) {
            goalSelect.addEventListener("change", () => {
                const goal = appData.goals.find(
                    item => String(item.id) === goalSelect.value
                );
                appData.focus.goalId = goal &&
                    getGoalProgress(goal) < 100
                    ? goal.id
                    : null;
                saveData();
            });
        }

        const soundSelect = page.querySelector("#focus-sound-select");

        if (soundSelect) {
            soundSelect.addEventListener("focus", () => {
                showFeatureTipOnce(
                    "focus-sound",
                    page.querySelector(".focus-sound-section")
                );
            });

            soundSelect.addEventListener("change", () => {
                if (
                    !FREE_FOCUS_SOUNDS.includes(soundSelect.value) &&
                    !isPlusUser()
                ) {
                    soundSelect.value = appData.focus.sound;
                    openPlusLimitDialog(
                        "More Focus Sounds with Plus",
                        "Brown Noise, Gentle Clock, and Forest are included with Stay Scheduled Plus."
                    );
                    return;
                }

                appData.focus.sound = FOCUS_SOUNDS.includes(soundSelect.value)
                    ? soundSelect.value
                    : "off";
                saveData();
                syncFocusAudio();
                renderFocusSoundControls();
            });
        }

        const volumeInput = page.querySelector("#focus-sound-volume");

        if (volumeInput) {
            volumeInput.addEventListener("input", () => {
                appData.focus.soundVolume = Number(volumeInput.value);
                updateFocusAudioVolume();
                renderFocusSoundControls();
            });
            volumeInput.addEventListener("change", saveData);
        }

        const pomodoroToggle = page.querySelector("#focus-pomodoro-enabled");
        if (pomodoroToggle) {
            pomodoroToggle.addEventListener("change", () => {
                if (!isPlusUser()) {
                    pomodoroToggle.checked = false;
                    openPlusLimitDialog(
                        "Pomodoro Auto-Cycle is a Plus feature",
                        "Upgrade to run four Focus rounds with automatic 5-minute breaks."
                    );
                    return;
                }

                appData.focus.pomodoroAutoCycle = pomodoroToggle.checked;
                appData.focus.pomodoroCompletedRounds = 0;
                appData.focus.pomodoroPhase = "focus";
                saveData();
                renderPomodoroControls();
            });
        }

        const customInput = page.querySelector("#focus-custom-minutes");
        const customButton = page.querySelector(".focus-custom-button");

        if (customButton && customInput) {
            customButton.addEventListener("click", () => {
                const minutes = Number(customInput.value);
                const error = page.querySelector(".focus-custom-error");

                if (
                    !Number.isSafeInteger(minutes) ||
                    minutes <= 0 ||
                    !Number.isSafeInteger(minutes * 60)
                ) {
                    if (error) {
                        error.textContent =
                            "Enter a whole number greater than zero.";
                    }

                    customInput.focus();
                    return;
                }

                if (error) {
                    error.textContent = "";
                }

                setFocusDuration(minutes);
            });
        }

        const startButton = page.querySelector(".focus-start-button");

        if (startButton) {
            startButton.addEventListener("click", toggleFocusTimer);
        }
    }

    if (appData.focus.running) {
        if (!appData.focus.startedAt) {
            appData.focus.startedAt = Date.now();
        }

        if (!appData.focus.sessionStartedAt) {
            appData.focus.sessionStartedAt = appData.focus.startedAt;
        }

        if (appData.focus.sessionGoalId === null) {
            appData.focus.sessionGoalId = appData.focus.goalId;
        }

        saveData();
        startFocusInterval();
        startFocusAudio();
    }

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            stopFocusAudio();
            setFocusSoundStatus("Sound paused while this tab is hidden.");
            return;
        }

        if (appData.focus.running) {
            updateFocusTimer();

            if (appData.focus.running) {
                startFocusAudio();
            }
        }
    });

    window.addEventListener("pagehide", stopFocusAudio);
}


function setFocusDuration(minutes) {
    if (
        appData.focus.running ||
        !Number.isSafeInteger(minutes) ||
        minutes <= 0 ||
        !Number.isSafeInteger(minutes * 60)
    ) {
        return;
    }

    appData.focus.selectedMinutes = minutes;
    appData.focus.remainingSeconds = minutes * 60;
    appData.focus.startedAt = null;
    appData.focus.sessionStartedAt = null;
    appData.focus.sessionGoalId = null;
    appData.focus.lastCompletedAt = null;
    appData.focus.pomodoroPhase = "focus";
    appData.focus.pomodoroCompletedRounds = 0;

    document.querySelectorAll(".focus-time-button").forEach(button => {
        button.classList.toggle(
            "active",
            Number(button.dataset.minutes) === minutes
        );
    });

    saveData();
    updateFocusTimerDisplay();
    updateFocusSessionTask();
}


function toggleFocusTimer() {
    if (appData.focus.running) {
        stopFocusTimer();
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

    const now = Date.now();
    const isBreak = isPomodoroBreak();
    const isNewSession = !isBreak && !appData.focus.sessionStartedAt;

    appData.focus.running = true;
    appData.focus.startedAt = now;
    if (!isBreak) {
        appData.focus.sessionStartedAt =
            appData.focus.sessionStartedAt || now;
    }
    if (isNewSession) {
        appData.focus.sessionGoalId = appData.focus.goalId || null;
    }
    appData.focus.lastCompletedAt = null;

    saveData();

    startFocusInterval();
    startFocusAudio();
    renderFocusPage();
}


function startFocusInterval() {
    clearInterval(focusInterval);

    updateFocusTimer();

    if (appData.focus.running) {
        focusInterval = setInterval(updateFocusTimer, 250);
    }
}


function getFocusRemainingSeconds() {
    if (
        !appData.focus.running ||
        !Number.isFinite(Number(appData.focus.startedAt))
    ) {
        return Math.max(0, Number(appData.focus.remainingSeconds) || 0);
    }

    const elapsedSeconds = Math.max(
        0,
        (Date.now() - Number(appData.focus.startedAt)) / 1000
    );

    return Math.max(
        0,
        Math.ceil(appData.focus.remainingSeconds - elapsedSeconds)
    );
}


function updateFocusTimer() {
    if (!appData.focus.running) {
        return;
    }

    if (getFocusRemainingSeconds() <= 0) {
        finishFocusTimer();
        return;
    }

    updateFocusTimerDisplay();
}


function stopFocusTimer() {
    if (!appData.focus.running) {
        return;
    }

    appData.focus.remainingSeconds = getFocusRemainingSeconds();
    appData.focus.running = false;
    appData.focus.startedAt = null;

    clearInterval(focusInterval);
    focusInterval = null;

    stopFocusAudio();
    setFocusSoundStatus(
        appData.focus.sound === "off"
            ? "Sound is off."
            : "Sound paused while your timer is paused."
    );
    saveData();
    updateFocusTimerDisplay();
}


function applyFocusGoalContribution(goalId, durationMinutes) {
    if (!goalId) {
        return null;
    }

    const goal = appData.goals.find(item => item.id === goalId);

    if (!goal) {
        return null;
    }

    const unit = String(goal.unit || "")
        .trim()
        .toLowerCase()
        .replace(/\.+$/, "");
    let amount;
    let unitLabel;

    if (["m", "min", "mins", "minute", "minutes"].includes(unit)) {
        amount = durationMinutes;
        unitLabel = "min";
    } else if (["h", "hr", "hrs", "hour", "hours"].includes(unit)) {
        amount = Math.round((durationMinutes / 60) * 100) / 100;
        unitLabel = "hr";
    } else {
        amount = 1;
        unitLabel = /^sessions?$/i.test(String(goal.unit || "").trim())
            ? "session"
            : String(goal.unit || "").trim() || "step";
    }

    const current = Number(goal.currentValue ?? goal.current ?? 0);
    const nextValue = unitLabel === "hr"
        ? Math.round((current + amount) * 100) / 100
        : current + amount;

    goal.current = nextValue;
    goal.currentValue = nextValue;

    if (getGoalProgress(goal) >= 100) {
        goal.completedAt = goal.completedAt || new Date().toISOString();
    } else {
        delete goal.completedAt;
    }

    return {
        goal,
        amount,
        unitLabel
    };
}


function finishFocusTimer() {
    if (!appData.focus.running) {
        return;
    }

    if (isPomodoroBreak()) {
        finishPomodoroBreak();
        return;
    }

    const completedAt = new Date();
    const durationMinutes = appData.focus.selectedMinutes;
    const startedAt = Number(appData.focus.sessionStartedAt)
        || completedAt.getTime() - durationMinutes * 60 * 1000;
    const linkedGoalId = appData.focus.sessionGoalId || null;
    const contribution = applyFocusGoalContribution(
        linkedGoalId,
        durationMinutes
    );
    const session = {
        id: generateId("focus"),
        task: appData.focus.task.trim() || "Quick Focus Session",
        durationMinutes,
        startedAt: new Date(startedAt).toISOString(),
        completedAt: completedAt.toISOString(),
        dateKey: getDateKey(completedAt)
    };

    if (linkedGoalId) {
        session.goalId = linkedGoalId;
    }

    if (contribution) {
        session.goalName = contribution.goal.name;
        session.goalContribution = {
            amount: contribution.amount,
            unit: contribution.unitLabel
        };
    }

    appData.focusSessions.push(session);
    recordActiveDate();

    appData.stats.focusMinutesToday = getFocusMinutesToday();
    appData.stats.focusSessionsThisWeek =
        getFocusSessionCountThisWeek();

    appData.focus.running = false;
    appData.focus.remainingSeconds = 0;
    appData.focus.startedAt = null;
    appData.focus.sessionStartedAt = null;
    appData.focus.sessionGoalId = null;
    appData.focus.lastCompletedAt = completedAt.toISOString();

    clearInterval(focusInterval);
    focusInterval = null;

    stopFocusAudio();
    playTimerChime();
    if (
        appData.focus.pomodoroAutoCycle &&
        isPlusUser()
    ) {
        appData.focus.pomodoroCompletedRounds += 1;
        if (
            appData.focus.pomodoroCompletedRounds <
            POMODORO_SESSIONS_PER_CYCLE
        ) {
            appData.focus.pomodoroPhase = "break";
            appData.focus.remainingSeconds =
                POMODORO_BREAK_MINUTES * 60;
            appData.focus.running = true;
            appData.focus.startedAt = Date.now();
            saveData();
            startFocusInterval();
            renderAll();
            const goalUpdate = contribution
                ? ` +${contribution.amount} ${contribution.unitLabel} added to ${contribution.goal.name}.`
                : linkedGoalId
                    ? " The linked goal is no longer available."
                    : "";
            showToast(
                `Focus complete!${goalUpdate} Take a ${POMODORO_BREAK_MINUTES}-minute break.`
            );
            return;
        }

        appData.focus.pomodoroAutoCycle = false;
        appData.focus.pomodoroCompletedRounds = 0;
        appData.focus.pomodoroPhase = "focus";
    }

    saveData();
    renderAll();

    if (contribution) {
        showToast(
            `Focus complete! +${contribution.amount} ${contribution.unitLabel} added to ${contribution.goal.name}.`
        );
    } else if (linkedGoalId) {
        showToast("Focus complete! The linked goal is no longer available.");
    } else {
        showToast("Focus session complete.");
        appData.bambooCoins += 20;
        appData.bambooCoinsEarnedToday += 20;
        if (typeof window.pandaMascot?.showPopup === "function") {
            window.pandaMascot.showPopup("Bamboo Coins +20!", "Focus session complete.");
        }
        if (typeof window.pandaMascot?.showPopup === "function") {
            window.pandaMascot.showPopup("Focus complete!", "One task at a time.");
        }
    }
}


function finishPomodoroBreak() {
    clearInterval(focusInterval);
    focusInterval = null;
    stopFocusAudio();
    playTimerChime();

    if (
        !appData.focus.pomodoroAutoCycle ||
        !isPlusUser() ||
        appData.focus.pomodoroCompletedRounds >= POMODORO_SESSIONS_PER_CYCLE
    ) {
        appData.focus.running = false;
        appData.focus.remainingSeconds = 0;
        appData.focus.startedAt = null;
        appData.focus.pomodoroPhase = "focus";
        appData.focus.pomodoroCompletedRounds = 0;
        appData.focus.pomodoroAutoCycle = false;
        saveData();
        renderAll();
        showToast("Pomodoro cycle complete.");
        return;
    }

    appData.focus.pomodoroPhase = "focus";
    appData.focus.remainingSeconds =
        appData.focus.selectedMinutes * 60;
    appData.focus.running = true;
    appData.focus.startedAt = Date.now();
    appData.focus.sessionStartedAt = Date.now();
    appData.focus.sessionGoalId = appData.focus.goalId || null;
    saveData();
    startFocusInterval();
    startFocusAudio();
    renderAll();
    showToast(
        `Break over. Focus round ${appData.focus.pomodoroCompletedRounds + 1} of ${POMODORO_SESSIONS_PER_CYCLE} is starting.`
    );
}


function playTimerChime() {
    if (
        appData.focus.timerChimeEnabled !== true ||
        document.hidden
    ) {
        return;
    }

    const context = getFocusAudioContext();
    if (!context || !focusAudioMasterGain) {
        return;
    }

    context.resume().then(() => {
        if (appData.focus.timerChimeEnabled !== true) {
            return;
        }

        const startAt = context.currentTime + 0.02;
        [
            [880, 0],
            [1174.66, 0.23]
        ].forEach(([frequency, offset]) => {
            const oscillator = context.createOscillator();
            const envelope = context.createGain();
            const noteStart = startAt + offset;
            const noteEnd = noteStart + 0.2;
            oscillator.type = "sine";
            oscillator.frequency.setValueAtTime(frequency, noteStart);
            envelope.gain.setValueAtTime(0.0001, noteStart);
            envelope.gain.exponentialRampToValueAtTime(
                0.4,
                noteStart + 0.025
            );
            envelope.gain.exponentialRampToValueAtTime(
                0.0001,
                noteEnd
            );
            oscillator.connect(envelope);
            envelope.connect(focusAudioMasterGain);
            oscillator.onended = () => {
                oscillator.disconnect();
                envelope.disconnect();
            };
            oscillator.start(noteStart);
            oscillator.stop(noteEnd);
        });

        window.setTimeout(() => {
            if (!appData.focus.running || isPomodoroBreak()) {
                context.suspend().catch(error => {
                    console.error("Could not pause timer chime audio:", error);
                });
            }
        }, 650);
    }).catch(error => {
        console.error("Could not play timer chime:", error);
        setFocusSoundStatus("Timer chime could not be played.");
    });
}


function updateFocusTimerDisplay() {
    const timer = document.querySelector(".focus-timer");

    if (!timer) {
        return;
    }

    document.querySelectorAll(
        ".focus-time-button, #focus-custom-minutes, .focus-custom-button"
    ).forEach(control => {
        control.disabled = appData.focus.running;
    });

    let totalSeconds;

    if (appData.focus.running) {
        totalSeconds = getFocusRemainingSeconds();
    } else if (appData.focus.remainingSeconds > 0) {
        totalSeconds = appData.focus.remainingSeconds;
    } else if (appData.focus.lastCompletedAt) {
        totalSeconds = 0;
    } else {
        totalSeconds = appData.focus.selectedMinutes * 60;
    }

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
                : isPomodoroBreak() && appData.focus.remainingSeconds > 0
                    ? "Resume Break"
                    : appData.focus.sessionStartedAt
                    ? "Resume Focus"
                    : "Start Focus";
    }

    const label = document.querySelector(".focus-timer-label");

    if (label) {
        label.textContent = isPomodoroBreak()
            ? appData.focus.running
                ? "Short break in progress."
                : "Pomodoro break paused."
            : appData.focus.running
            ? "Focus session in progress."
            : appData.focus.sessionStartedAt
                ? "Session paused."
                : appData.focus.lastCompletedAt
                    ? "Focus session complete."
                    : "Select a duration to start.";
    }
}


function setFocusSoundStatus(message) {
    const status = document.querySelector("[data-focus-sound-status]");

    if (status) {
        status.textContent = message;
    }
}


function getFocusAudioContext() {
    if (focusAudioContext && focusAudioContext.state !== "closed") {
        return focusAudioContext;
    }

    const AudioContextConstructor =
        window.AudioContext || window.webkitAudioContext;

    if (typeof AudioContextConstructor !== "function") {
        setFocusSoundStatus("Web Audio is not available in this browser.");
        return null;
    }

    try {
        focusAudioContext = new AudioContextConstructor();
        focusAudioMasterGain = focusAudioContext.createGain();
        focusAudioMasterGain.gain.value =
            appData.focus.soundVolume / 100;
        focusAudioMasterGain.connect(focusAudioContext.destination);
        return focusAudioContext;
    } catch (error) {
        console.error("Could not initialize Focus audio:", error);
        setFocusSoundStatus("Focus audio could not be initialized.");
        focusAudioContext = null;
        focusAudioMasterGain = null;
        return null;
    }
}


function updateFocusAudioVolume() {
    if (!focusAudioContext || !focusAudioMasterGain) {
        return;
    }

    focusAudioMasterGain.gain.setTargetAtTime(
        appData.focus.soundVolume / 100,
        focusAudioContext.currentTime,
        0.04
    );
}


function stopFocusAudio(suspendContext = true) {
    focusAudioGeneration++;
    focusAudioPending = false;
    clearTimeout(focusClockTimeout);
    clearTimeout(focusForestTimeout);
    focusClockTimeout = null;
    focusForestTimeout = null;

    if (focusAudioCleanup) {
        focusAudioCleanup();
        focusAudioCleanup = null;
    }
    if (focusForestOscillator) {
        focusForestOscillator.stop();
        focusForestOscillator.disconnect();
        focusForestOscillator = null;
    }

    focusAudioActiveSound = null;

    if (
        suspendContext &&
        focusAudioContext &&
        focusAudioContext.state === "running"
    ) {
        focusAudioContext.suspend().catch(error => {
            console.error("Could not pause Focus audio:", error);
            setFocusSoundStatus("Focus audio could not be paused.");
        });
    }
}


function syncFocusAudio() {
    if (isPomodoroBreak()) {
        stopFocusAudio();
        setFocusSoundStatus("Sound pauses during Pomodoro breaks.");
        return;
    }

    if (!appData.focus.running || appData.focus.sound === "off") {
        stopFocusAudio();
        setFocusSoundStatus(
            appData.focus.sound === "off"
                ? "Sound is off."
                : "Sound plays only while your timer is running."
        );
        return;
    }

    if (document.hidden) {
        stopFocusAudio();
        setFocusSoundStatus("Sound paused while this tab is hidden.");
        return;
    }

    startFocusAudio();
}


function startFocusAudio() {
    const sound = appData.focus.sound;

    if (
        !appData.focus.running ||
        (!isPlusUser() && !FREE_FOCUS_SOUNDS.includes(sound)) ||
        isPomodoroBreak() ||
        document.hidden ||
        sound === "off"
    ) {
        if (isPomodoroBreak()) {
            stopFocusAudio();
            setFocusSoundStatus("Sound pauses during Pomodoro breaks.");
            return;
        }

        syncFocusAudio();
        return;
    }

    if (
        focusAudioActiveSound === sound &&
        (
            focusAudioPending ||
            (focusAudioContext && focusAudioContext.state === "running")
        )
    ) {
        updateFocusAudioVolume();
        return;
    }

    stopFocusAudio(false);

    const context = getFocusAudioContext();

    if (!context || !focusAudioMasterGain) {
        return;
    }

    const generation = focusAudioGeneration;
    focusAudioActiveSound = sound;
    focusAudioPending = true;
    updateFocusAudioVolume();

    context.resume().then(() => {
        if (
            generation !== focusAudioGeneration ||
            !appData.focus.running ||
            document.hidden ||
            appData.focus.sound !== sound
        ) {
            return;
        }

        focusAudioPending = false;

        if (sound === "gentle-clock") {
            startGentleClock(context, generation);
        } else {
            startFocusNoise(context, sound);
        }

        setFocusSoundStatus(
            `${getFocusSoundName(sound)} is playing during this session.`
        );
    }).catch(error => {
        if (generation === focusAudioGeneration) {
            focusAudioPending = false;
            focusAudioActiveSound = null;
            console.error("Could not start Focus audio:", error);
            setFocusSoundStatus("Focus audio could not start.");
        }
    });
}


function getFocusSoundName(sound) {
    const names = {
        off: "Off",
        "soft-rain": "Soft Rain",
        "brown-noise": "Brown Noise",
        "gentle-clock": "Gentle Clock",
        forest: "Forest"
    };

    return names[sound] || "Focus sound";
}


function startFocusNoise(context, sound) {
    const durationSeconds = 2;
    const isForest = sound === "forest";
    const buffer = context.createBuffer(
        1,
        context.sampleRate * durationSeconds,
        context.sampleRate
    );
    const samples = buffer.getChannelData(0);

    if (sound === "brown-noise") {
        let previous = 0;

        for (let index = 0; index < samples.length; index++) {
            const white = Math.random() * 2 - 1;
            previous = (previous + 0.02 * white) / 1.02;
            samples[index] = previous * 3.5;
        }
    } else {
        for (let index = 0; index < samples.length; index++) {
            samples[index] = Math.random() * 2 - 1;
        }
    }

    const source = context.createBufferSource();
    const highPass = context.createBiquadFilter();
    const lowPass = context.createBiquadFilter();
    const colorGain = context.createGain();

    source.buffer = buffer;
    source.loop = true;
    highPass.type = "highpass";
    highPass.frequency.value = sound === "soft-rain"
        ? 350
        : isForest
            ? 160
            : 35;
    lowPass.type = "lowpass";
    lowPass.frequency.value = sound === "soft-rain"
        ? 5200
        : isForest
            ? 2600
            : 650;
    colorGain.gain.value = sound === "soft-rain"
        ? 0.12
        : isForest
            ? 0.075
            : 0.34;

    source.connect(highPass);
    highPass.connect(lowPass);
    lowPass.connect(colorGain);
    colorGain.connect(focusAudioMasterGain);
    source.start();

    focusAudioCleanup = () => {
        source.stop();
        const nodes = [source, highPass, lowPass, colorGain];
        if (isForest && focusForestOscillator) {
            focusForestOscillator.stop();
            nodes.push(focusForestOscillator);
            focusForestOscillator = null;
        }
        nodes.forEach(node => {
            node.disconnect();
        });
    };

    if (isForest) {
        startForestBirdChirps(context, focusAudioGeneration);
    }
}


function startForestBirdChirps(context, generation) {
    const playChirp = () => {
        if (
            generation !== focusAudioGeneration ||
            !appData.focus.running ||
            document.hidden ||
            appData.focus.sound !== "forest"
        ) {
            return;
        }

        const oscillator = context.createOscillator();
        const envelope = context.createGain();
        const now = context.currentTime;
        const startFrequency = 1900 + Math.random() * 700;
        focusForestOscillator = oscillator;
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(startFrequency, now);
        oscillator.frequency.linearRampToValueAtTime(
            startFrequency + 400,
            now + 0.12
        );
        envelope.gain.setValueAtTime(0.0001, now);
        envelope.gain.linearRampToValueAtTime(0.035, now + 0.025);
        envelope.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
        oscillator.connect(envelope);
        envelope.connect(focusAudioMasterGain);
        oscillator.onended = () => {
            oscillator.disconnect();
            envelope.disconnect();
            if (focusForestOscillator === oscillator) {
                focusForestOscillator = null;
            }
        };
        oscillator.start(now);
        oscillator.stop(now + 0.21);
        focusForestTimeout = window.setTimeout(
            playChirp,
            2800 + Math.random() * 2500
        );
    };

    focusForestTimeout = window.setTimeout(
        playChirp,
        1200 + Math.random() * 1800
    );
}


function startGentleClock(context, generation) {
    let activeOscillator = null;

    const tick = () => {
        if (
            generation !== focusAudioGeneration ||
            !appData.focus.running ||
            document.hidden ||
            appData.focus.sound !== "gentle-clock"
        ) {
            return;
        }

        const oscillator = context.createOscillator();
        const envelope = context.createGain();
        const now = context.currentTime;

        activeOscillator = oscillator;
        oscillator.type = "sine";
        oscillator.frequency.value = 880;
        envelope.gain.setValueAtTime(0.0001, now);
        envelope.gain.linearRampToValueAtTime(0.11, now + 0.008);
        envelope.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
        oscillator.connect(envelope);
        envelope.connect(focusAudioMasterGain);
        oscillator.onended = () => {
            oscillator.disconnect();
            envelope.disconnect();
            if (activeOscillator === oscillator) {
                activeOscillator = null;
            }
        };
        oscillator.start(now);
        oscillator.stop(now + 0.1);
        focusClockTimeout = window.setTimeout(tick, 1000);
    };

    focusAudioCleanup = () => {
        clearTimeout(focusClockTimeout);
        focusClockTimeout = null;
        if (activeOscillator) {
            activeOscillator.stop();
            activeOscillator.disconnect();
            activeOscillator = null;
        }
    };

    tick();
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
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");

    const header = createElement(
        "div",
        "app-modal-header"
    );

    const heading = createElement(
        "h2",
        "",
        title
    );
    heading.id = "app-modal-title";
    modal.setAttribute("aria-labelledby", heading.id);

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


function updateCloudSyncIndicator() {
    const indicator = document.querySelector(
        "[data-cloud-sync-indicator]"
    );

    if (!indicator) {
        return;
    }

    const isSynced = Boolean(
        cloudSyncUserId && cloudSyncStatus === "synced"
    );
    indicator.hidden = !isSynced;
    indicator.setAttribute(
        "aria-label",
        isSynced ? "Synced to cloud" : "Not synced to cloud"
    );
    indicator.title = isSynced
        ? "Synced to cloud"
        : "Cloud sync is not active";
}


function updateAccountSyncUI() {
    if (accountSyncContainer?.isConnected) {
        renderAccountSyncSection(accountSyncContainer);
    }
    updateCloudSyncIndicator();
}


function renderAccountSyncSection(container) {
    clearElement(container);
    container.appendChild(
        createElement("h3", "profile-section-title", "Account & Cloud Sync")
    );

    if (cloudSyncUserId) {
        container.appendChild(
            createElement("p", "account-sync-email", cloudSyncUserEmail)
        );

        const status = createElement(
            "p",
            "account-sync-indicator",
            getCloudSyncStatusText()
        );
        status.dataset.syncStatus = cloudSyncStatus;
        status.setAttribute("role", "status");
        status.setAttribute("aria-live", "polite");
        container.appendChild(status);

        if (cloudSyncError) {
            container.appendChild(
                createElement(
                    "p",
                    "account-sync-message",
                    cloudSyncError
                )
            );
        }

        const actions = createElement("div", "account-sync-actions");
        const syncButton = createElement(
            "button",
            "secondary-form-button",
            "Sync Now"
        );
        syncButton.type = "button";
        syncButton.dataset.action = "sync-now";
        syncButton.disabled = cloudSyncStatus === "loading" ||
            cloudSyncStatus === "saving";

        const logoutButton = createElement(
            "button",
            "secondary-form-button",
            "Log Out"
        );
        logoutButton.type = "button";
        logoutButton.dataset.action = "cloud-log-out";

        actions.appendChild(syncButton);
        actions.appendChild(logoutButton);
        container.appendChild(actions);
        return;
    }

    const modeButtons = createElement("div", "account-mode-toggle");
    [
        ["login", "Log In"],
        ["signup", "Create Account"]
    ].forEach(([mode, label]) => {
        const button = createElement(
            "button",
            "account-mode-button",
            label
        );
        button.type = "button";
        button.dataset.action = "set-account-mode";
        button.dataset.mode = mode;
        button.setAttribute(
            "aria-pressed",
            String(accountAuthMode === mode)
        );
        modeButtons.appendChild(button);
    });
    container.appendChild(modeButtons);

    const nameGroup = createFormGroup(
        "Display Name",
        "text",
        "cloud-auth-display-name",
        "Your name",
        true
    );
    nameGroup.classList.add("account-auth-field");
    nameGroup.hidden = accountAuthMode !== "signup";
    const nameInput = nameGroup.querySelector("input");
    nameInput.autocomplete = "name";
    nameInput.value = accountAuthDraft.displayName;
    nameInput.addEventListener("input", () => {
        accountAuthDraft.displayName = nameInput.value;
    });

    const emailGroup = createFormGroup(
        "Email",
        "email",
        "cloud-auth-email",
        "name@example.com",
        true
    );
    emailGroup.classList.add("account-auth-field");
    const emailInput = emailGroup.querySelector("input");
    emailInput.autocomplete = "email";
    emailInput.value = accountAuthDraft.email;
    emailInput.addEventListener("input", () => {
        accountAuthDraft.email = emailInput.value;
    });

    const passwordGroup = createFormGroup(
        "Password",
        "password",
        "cloud-auth-password",
        "At least 6 characters",
        true
    );
    passwordGroup.classList.add("account-auth-field");
    const passwordInput = passwordGroup.querySelector("input");
    passwordInput.autocomplete = accountAuthMode === "signup"
        ? "new-password"
        : "current-password";
    passwordInput.minLength = 6;

    [nameInput, emailInput, passwordInput].forEach(input => {
        input.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                event.preventDefault();
                void submitCloudAuthForm();
            }
        });
    });

    container.appendChild(nameGroup);
    container.appendChild(emailGroup);
    container.appendChild(passwordGroup);

    const submit = createElement(
        "button",
        "modal-submit account-auth-submit",
        accountAuthMode === "signup" ? "Create Account" : "Log In"
    );
    submit.type = "button";
    submit.dataset.action = "submit-cloud-auth";
    submit.disabled = !window.supabaseClient;
    container.appendChild(submit);
    container.appendChild(
        createElement(
            "p",
            "account-local-mode",
            "Using local mode — log in to automatically sync your data across devices."
        )
    );

    const message = createElement(
        "p",
        "account-auth-message",
        accountAuthMessage
    );
    message.setAttribute("role", "status");
    message.setAttribute("aria-live", "polite");
    container.appendChild(message);
}


function getCloudSyncStatusText() {
    if (cloudSyncStatus === "loading") {
        return "Loading cloud data...";
    }

    if (cloudSyncStatus === "saving") {
        return "Saving...";
    }

    if (cloudSyncStatus === "synced") {
        return "Synced to cloud ✓";
    }

    if (cloudSyncStatus === "error") {
        return "Sync needs attention";
    }

    return "Using local mode";
}


function setAccountAuthMessage(message) {
    accountAuthMessage = message;
    const messageElement = accountSyncContainer?.querySelector(
        ".account-auth-message"
    );

    if (messageElement) {
        messageElement.textContent = message;
    }
}


function formatSupabaseAuthError(error) {
    const message = String(error?.message || "").toLowerCase();

    if (
        message.includes("invalid login credentials") ||
        message.includes("invalid credentials")
    ) {
        return "Email or password is incorrect.";
    }
    if (message.includes("already registered")) {
        return "An account with this email already exists. Try logging in.";
    }
    if (message.includes("email not confirmed")) {
        return "Confirm your email from the link in your inbox, then log in.";
    }
    if (message.includes("failed to fetch") || message.includes("network")) {
        return "Could not reach Supabase. Check your connection and project settings.";
    }

    return "Could not complete the request. Check your details and try again.";
}


async function submitCloudAuthForm() {
    const client = window.supabaseClient;
    const displayName = accountSyncContainer
        ?.querySelector("#cloud-auth-display-name")
        ?.value.trim() || "";
    const email = accountSyncContainer
        ?.querySelector("#cloud-auth-email")
        ?.value.trim()
        .toLowerCase() || "";
    const password = accountSyncContainer
        ?.querySelector("#cloud-auth-password")
        ?.value || "";
    const submitButton = accountSyncContainer?.querySelector(
        '[data-action="submit-cloud-auth"]'
    );

    setAccountAuthMessage("");

    if (!client?.auth) {
        setAccountAuthMessage(
            "Cloud sign-in is unavailable. Check the Supabase configuration."
        );
        return;
    }
    if (accountAuthMode === "signup" && !displayName) {
        setAccountAuthMessage("Enter your display name.");
        accountSyncContainer
            ?.querySelector("#cloud-auth-display-name")
            ?.focus();
        return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setAccountAuthMessage("Enter a valid email address.");
        accountSyncContainer?.querySelector("#cloud-auth-email")?.focus();
        return;
    }
    if (password.length < 6) {
        setAccountAuthMessage("Password must be at least 6 characters.");
        accountSyncContainer?.querySelector("#cloud-auth-password")?.focus();
        return;
    }

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Please wait...";
    }
    setAccountAuthMessage(
        accountAuthMode === "signup"
            ? "Creating your account..."
            : "Logging in..."
    );

    try {
        if (accountAuthMode === "signup") {
            const { data, error } = await client.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        display_name: displayName
                    }
                }
            });

            if (error) {
                throw error;
            }

            accountAuthDraft.displayName = displayName;
            accountAuthDraft.email = email;
            appData.profile.name = displayName;
            saveData();
            renderAll();

            const profileNameInput = document.querySelector(
                "#profile-display-name"
            );
            if (profileNameInput) {
                profileNameInput.value = displayName;
                profileNameInput.dispatchEvent(
                    new Event("input", { bubbles: true })
                );
            }

            if (data.session) {
                await handleSupabaseSession(data.session);
            } else {
                setAccountAuthMessage(
                    "Check your email to confirm your account, then log in."
                );
            }
        } else {
            const { data, error } = await client.auth.signInWithPassword({
                email,
                password
            });

            if (error) {
                throw error;
            }

            accountAuthDraft.email = email;
            if (data.session) {
                await handleSupabaseSession(data.session);
            }
        }
    } catch (error) {
        console.error("Supabase authentication failed:", error);
        setAccountAuthMessage(formatSupabaseAuthError(error));
    } finally {
        if (submitButton?.isConnected) {
            submitButton.disabled = !window.supabaseClient;
            submitButton.textContent =
                accountAuthMode === "signup" ? "Create Account" : "Log In";
        }
    }
}


function createProfileCategoryButton(section, icon, title, description) {
    const button = createElement("button", "profile-category-button");
    button.type = "button";
    button.dataset.action = "open-profile-section";
    button.dataset.section = section;
    button.setAttribute("aria-label", title);
    button.appendChild(
        createElement("span", "profile-category-icon", icon)
    );

    const copy = createElement("span", "profile-category-copy");
    copy.appendChild(createElement("strong", "", title));
    copy.appendChild(createElement("small", "", description));
    button.appendChild(copy);
    button.appendChild(
        createElement("span", "profile-category-arrow", "›")
    );
    return button;
}


function createProfileBackButton() {
    const button = createElement(
        "button",
        "profile-back-button",
        "← Back to Profile"
    );
    button.type = "button";
    button.dataset.action = "profile-back";
    return button;
}


function createProfileThemeGrid() {
    const themeGrid = createElement("div", "theme-grid");

    APPEARANCE_THEMES.forEach(theme => {
        const available = !theme.plusOnly || isPlusUser();
        const option = createElement("button", "theme-option");
        option.type = "button";
        option.dataset.action = available ? "select-theme" : "open-plus";
        option.dataset.theme = theme.id;
        option.classList.toggle("locked", !available);
        option.setAttribute(
            "aria-label",
            available
                ? `Choose ${theme.name} theme`
                : `Unlock ${theme.name} with Stay Scheduled Plus`
        );
        option.setAttribute(
            "aria-pressed",
            String(available && appData.theme === theme.id)
        );

        const swatch = createElement("span", "theme-swatch");
        swatch.style.setProperty("--swatch-page", theme.swatches.page);
        swatch.style.setProperty("--swatch-card", theme.swatches.card);
        swatch.style.setProperty("--swatch-accent", theme.swatches.accent);
        swatch.appendChild(createElement("span", "theme-swatch-page"));
        swatch.appendChild(createElement("span", "theme-swatch-card"));
        swatch.appendChild(createElement("span", "theme-swatch-accent"));

        const details = createElement("span", "theme-option-details");
        details.appendChild(createElement("strong", "", theme.name));
        details.appendChild(createElement("small", "", theme.description));

        option.appendChild(swatch);
        option.appendChild(details);
        option.appendChild(
            createElement(
                "span",
                "theme-option-check",
                available ? "Selected" : "Plus"
            )
        );
        themeGrid.appendChild(option);
    });

    return themeGrid;
}


function createProfileNotifications() {
    const notifications = createElement(
        "section",
        "profile-notifications"
    );
    notifications.appendChild(
        createElement(
            "h3",
            "profile-section-title",
            "Routine Notifications"
        )
    );
    notifications.appendChild(
        createElement(
            "p",
            "profile-section-description",
            "Manage routine reminders and daily streak prompts."
        )
    );

    const permissionRow = createElement(
        "div",
        "notification-permission-row"
    );
    permissionRow.appendChild(
        createElement("span", "", "Notification status")
    );
    const permissionStatus = createElement(
        "strong",
        "notification-permission-status"
    );
    permissionStatus.dataset.notificationPermissionStatus = "true";
    permissionRow.appendChild(permissionStatus);
    notifications.appendChild(permissionRow);

    const notificationActions = createElement(
        "div",
        "notification-actions"
    );
    [
        ["Enable Notifications", "enable-notifications"],
        ["Send Test Notification", "send-test-notification"]
    ].forEach(([label, action]) => {
        const button = createElement(
            "button",
            "secondary-form-button",
            label
        );
        button.type = "button";
        button.dataset.action = action;
        notificationActions.appendChild(button);
    });
    notifications.appendChild(notificationActions);
    notifications.appendChild(
        createElement(
            "p",
            "notification-platform-hint",
            "On iPhone, add Stay Scheduled to your Home Screen first. On Android, allow notifications in your browser settings."
        )
    );

    const streakReminderToggle = createElement(
        "label",
        "notification-setting-toggle"
    );
    const streakReminderEnabled = createElement("input");
    streakReminderEnabled.type = "checkbox";
    streakReminderEnabled.id = "daily-streak-reminder-enabled";
    streakReminderEnabled.checked =
        appData.notifications.dailyStreakReminderEnabled;
    streakReminderToggle.appendChild(streakReminderEnabled);
    streakReminderToggle.appendChild(
        createElement("span", "", "Daily Streak Reminder")
    );
    const streakReminderTimeGroup = createFormGroup(
        "Reminder time",
        "time",
        "daily-streak-reminder-time",
        "",
        false
    );
    const streakReminderTime =
        streakReminderTimeGroup.querySelector("input");
    streakReminderTime.value =
        appData.notifications.dailyStreakReminderTime;
    streakReminderTime.disabled = !streakReminderEnabled.checked;

    streakReminderEnabled.addEventListener("change", () => {
        appData.notifications.dailyStreakReminderEnabled =
            streakReminderEnabled.checked;
        streakReminderTime.disabled = !streakReminderEnabled.checked;
        saveData();
    });
    streakReminderTime.addEventListener("change", () => {
        if (!isValidReminderTime(streakReminderTime.value)) {
            streakReminderTime.value =
                appData.notifications.dailyStreakReminderTime;
            showToast("Choose a valid reminder time.");
            return;
        }

        appData.notifications.dailyStreakReminderTime =
            streakReminderTime.value;
        saveData();
    });
    notifications.appendChild(streakReminderToggle);
    notifications.appendChild(streakReminderTimeGroup);

    const timerChimeToggle = createElement(
        "label",
        "notification-setting-toggle"
    );
    const timerChimeEnabled = createElement("input");
    timerChimeEnabled.type = "checkbox";
    timerChimeEnabled.checked = appData.focus.timerChimeEnabled === true;
    timerChimeEnabled.addEventListener("change", () => {
        appData.focus.timerChimeEnabled = timerChimeEnabled.checked;
        saveData();
        if (timerChimeEnabled.checked) {
            const context = getFocusAudioContext();
            if (context && context.state !== "running") {
                context.resume().then(() => {
                    if (
                        !appData.focus.running ||
                        appData.focus.sound === "off" ||
                        isPomodoroBreak()
                    ) {
                        return context.suspend();
                    }
                    return undefined;
                }).catch(error => {
                    console.error(
                        "Could not enable timer chime audio:",
                        error
                    );
                    showToast("Timer chime audio could not be enabled.");
                });
            }
        }
    });
    timerChimeToggle.appendChild(timerChimeEnabled);
    timerChimeToggle.appendChild(
        createElement("span", "", "Timer Chime")
    );
    notifications.appendChild(timerChimeToggle);
    return notifications;
}


function renderProfileModalContent(section) {
    const modal = profileModalInstance;
    if (!modal || !modal.modal.isConnected) {
        return;
    }

    const titles = {
        hub: "Profile",
        account: "Account & Sync",
        style: "Style & Panda",
        plus: "Stay Scheduled Plus",
        notifications: "Notifications & Sound",
        help: "Help & Backup"
    };
    const title = titles[section] ? section : "hub";
    modal.body.classList.add("profile-screen-body");
    modal.modal.querySelector("#app-modal-title").textContent =
        titles[title];
    clearElement(modal.body);
    accountSyncContainer = null;
    modal.body.classList.toggle("profile-hub-body", title === "hub");
    modal.body.dataset.profileSection = title;

    if (title === "hub") {
        const summary = createElement("div", "profile-hub-summary");
        summary.appendChild(
            createElement(
                "span",
                "profile-preview-initials",
                getProfileInitials(getProfileName())
            )
        );
        const identity = createElement("div", "profile-hub-identity");
        identity.appendChild(
            createElement("strong", "profile-hub-name", getProfileName())
        );
        identity.appendChild(
            createElement(
                "small",
                "",
                "Your Stay Scheduled profile"
            )
        );
        summary.appendChild(identity);
        summary.appendChild(
            createElement(
                "span",
                `profile-plan-badge${isPlusUser() ? " plus" : ""}`,
                isPlusUser() ? "Plus" : "Free"
            )
        );
        modal.body.appendChild(summary);

        const categories = createElement("div", "profile-category-list");
        [
            ["account", "☁", "Account & Sync", "Sign-in, name, and cloud status"],
            ["style", "◈", "Style & Panda", "Themes and Panda Studio"],
            ["plus", "✦", "Stay Scheduled Plus", "Plan details and demo switch"],
            ["notifications", "♫", "Notifications & Sound", "Reminders and timer chime"],
            ["help", "?", "Help & Backup", "App guide and data backup"]
        ].forEach(item => {
            categories.appendChild(
                createProfileCategoryButton(...item)
            );
        });
        modal.body.appendChild(categories);
        const privacyLink = createElement(
            "a",
            "profile-privacy-link",
            "Privacy Policy"
        );
        privacyLink.href = "privacy.html";
        modal.body.appendChild(privacyLink);
        return;
    }

    modal.body.appendChild(createProfileBackButton());

    if (title === "account") {
        const accountSection = createElement(
            "section",
            "account-sync-section"
        );
        accountSyncContainer = accountSection;
        renderAccountSyncSection(accountSection);
        modal.body.appendChild(accountSection);

        const form = createElement("form", "app-form profile-form");
        const nameGroup = createElement("div", "form-group");
        const nameLabel = createElement(
            "label",
            "form-label",
            "Display Name"
        );
        const nameInput = createElement("input", "profile-name-input");
        nameInput.type = "text";
        nameInput.id = "profile-display-name";
        nameInput.name = "displayName";
        nameInput.value = getProfileName();
        nameInput.maxLength = 40;
        nameInput.required = true;
        nameInput.autocomplete = "name";
        nameLabel.htmlFor = nameInput.id;
        nameGroup.appendChild(nameLabel);
        nameGroup.appendChild(nameInput);
        form.appendChild(nameGroup);

        const saveName = createElement(
            "button",
            "modal-submit",
            "Save Name"
        );
        saveName.type = "submit";
        form.appendChild(saveName);
        form.addEventListener("submit", event => {
            event.preventDefault();
            const name = nameInput.value.trim();
            if (!name) {
                nameInput.setCustomValidity("Enter a display name.");
                nameInput.reportValidity();
                return;
            }

            appData.profile.name = name;
            saveData();
            renderAll();
            showToast("Profile updated.");
            renderProfileModalContent("account");
        });
        modal.body.appendChild(form);

        const deletionSection = createElement(
            "section",
            "account-deletion-section"
        );
        accountDeletionContainer = deletionSection;
        renderAccountDeletionSection(deletionSection);
        modal.body.appendChild(deletionSection);

        updateAccountSyncUI();
        return;
    }

    if (title === "style") {
        const appearance = createElement("section", "profile-appearance");
        appearance.appendChild(
            createElement("h3", "profile-section-title", "App Theme")
        );
        appearance.appendChild(
            createElement(
                "p",
                "profile-section-description",
                "Choose a theme to apply across the app."
            )
        );
        appearance.appendChild(createProfileThemeGrid());
        modal.body.appendChild(appearance);

        const pandaStudio = createElement(
            "section",
            "profile-panda-studio"
        );
        renderPandaStudio(pandaStudio);
        modal.body.appendChild(pandaStudio);
        updateThemeSelection();
        return;
    }

    if (title === "plus") {
        const plusPreview = createElement("aside", "plus-preview");
        plusPreview.appendChild(
            createElement("span", "plus-preview-label", "STAY SCHEDULED PLUS")
        );
        plusPreview.appendChild(
            createElement(
                "strong",
                "plus-preview-title",
                "More room for your routines and goals."
            )
        );
        plusPreview.appendChild(
            createElement(
                "p",
                "plus-preview-description",
                "Cloud Sync and backups stay free for everyone."
            )
        );
        const viewPlus = createElement(
            "a",
            "plus-inline-link",
            "View Plus Plans →"
        );
        viewPlus.href = "plus.html";
        plusPreview.appendChild(viewPlus);
        modal.body.appendChild(plusPreview);

        const planTools = createElement("section", "profile-plus-tools");
        planTools.appendChild(
            createElement("h3", "profile-section-title", "Plan Preview")
        );
        planTools.appendChild(
            createElement(
                "p",
                "profile-section-description",
                `Current demo plan: ${isPlusUser() ? "Plus" : "Free"}. This switch does not change billing.`
            )
        );
        const demoSwitch = createElement(
            "button",
            "secondary-form-button demo-plan-switch",
            "Demo: Switch Free / Plus"
        );
        demoSwitch.type = "button";
        demoSwitch.dataset.action = "switch-demo-plan";
        planTools.appendChild(demoSwitch);
        modal.body.appendChild(planTools);
        return;
    }

    if (title === "notifications") {
        modal.body.appendChild(createProfileNotifications());
        updateNotificationPermissionStatus();
        return;
    }

    const helpActions = createElement("section", "profile-help-section");
    helpActions.appendChild(
        createElement(
            "p",
            "profile-section-description",
            "Review the guide or keep a copy of your app data."
        )
    );
    const guideActions = createElement("div", "profile-guide-actions");
    [
        ["Replay App Guide", "replay-app-guide"],
        ["What's New", "open-whats-new"],
        ["Export Backup", "export-app-backup"],
        ["Import Backup", "select-app-backup"]
    ].forEach(([label, action]) => {
        const button = createElement(
            "button",
            "secondary-form-button",
            label
        );
        button.type = "button";
        button.dataset.action = action;
        guideActions.appendChild(button);
    });
    helpActions.appendChild(guideActions);

    const backupInput = createElement("input");
    backupInput.type = "file";
    backupInput.accept = "application/json,.json";
    backupInput.hidden = true;
    backupInput.id = "profile-backup-file";
    backupInput.addEventListener("change", () => {
        const file = backupInput.files?.[0];
        if (file) {
            void importAppBackup(file);
        }
        backupInput.value = "";
    });
    helpActions.appendChild(backupInput);
    modal.body.appendChild(helpActions);
}


function openProfileModal(section = "hub") {
    const modal = createModal("Profile");
    profileModalInstance = modal;
    renderProfileModalContent(section);
}


function exportAppBackup() {
    const backup = {
        format: "stay-scheduled-backup",
        version: 1,
        exportedAt: new Date().toISOString(),
        data: appData
    };
    const blob = new Blob(
        [JSON.stringify(backup, null, 2)],
        { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const link = createElement("a");
    link.href = url;
    link.download = `stay-scheduled-backup-${getDateKey(new Date())}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Backup exported.");
}


async function importAppBackup(file) {
    if (
        !window.confirm(
            "Importing a backup replaces the app data on this device. Continue?"
        )
    ) {
        return;
    }

    try {
        const backup = JSON.parse(await file.text());
        const data = backup?.data;
        const isRecord = value =>
            value !== null &&
            typeof value === "object" &&
            !Array.isArray(value);

        if (
            backup?.format !== "stay-scheduled-backup" ||
            backup.version !== 1 ||
            !isRecord(data) ||
            !Array.isArray(data.routines) ||
            !data.routines.every(isRecord) ||
            !Array.isArray(data.goals) ||
            !data.goals.every(isRecord) ||
            !isRecord(data.profile) ||
            typeof data.profile.name !== "string" ||
            !data.profile.name.trim() ||
            (data.focusSessions !== undefined &&
                !Array.isArray(data.focusSessions))
        ) {
            throw new Error("The selected file is not a valid app backup.");
        }

        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        appData = loadData();
        applySavedAppearance();
        clearInterval(focusInterval);
        focusInterval = null;
        if (appData.focus.running) {
            startFocusInterval();
        }
        saveData();
        renderAll();
        syncFocusAudio();
        closeModal();
        showToast("Backup imported.");
    } catch (error) {
        console.error("Could not import Stay Scheduled backup:", error);
        showToast(
            "Backup import failed. Choose a valid Stay Scheduled backup."
        );
    }
}


function openOnboardingTour() {
    const modal = createModal("Welcome to Stay Scheduled");

    onboardingSession = {
        modal,
        step: 1,
        name: getProfileName(),
        template: "empty"
    };

    renderOnboardingStep();
}


function renderOnboardingStep() {
    if (!onboardingSession) {
        return;
    }

    const { modal, step } = onboardingSession;
    const body = modal.body;
    clearElement(body);

    const progress = createElement("div", "onboarding-progress");
    progress.setAttribute("role", "progressbar");
    progress.setAttribute("aria-label", `Step ${step} of 4`);
    progress.setAttribute("aria-valuemin", "1");
    progress.setAttribute("aria-valuemax", "4");
    progress.setAttribute("aria-valuenow", String(step));
    progress.appendChild(
        createElement("span", "", `${step}/4`)
    );
    const progressTrack = createElement("span", "onboarding-progress-track");
    const progressFill = createElement("span", "onboarding-progress-fill");
    progressFill.style.width = `${step * 25}%`;
    progressTrack.appendChild(progressFill);
    progress.appendChild(progressTrack);
    body.appendChild(progress);

    const content = createElement("div", "onboarding-content");
    const visual = createElement(
        "div",
        `onboarding-visual onboarding-visual-${step}`
    );

    if (step === 2) {
        const routinesVisual = createElement("div", "onboarding-visual-item");
        routinesVisual.appendChild(
            createElement("span", "onboarding-visual-icon", "↻")
        );
        routinesVisual.appendChild(
            createElement("strong", "", "Routines")
        );
        const focusVisual = createElement("div", "onboarding-visual-item");
        focusVisual.appendChild(
            createElement("span", "onboarding-visual-icon", "◎")
        );
        focusVisual.appendChild(
            createElement("strong", "", "Focus")
        );
        visual.appendChild(routinesVisual);
        visual.appendChild(
            createElement("span", "onboarding-visual-connector", "→")
        );
        visual.appendChild(focusVisual);
    } else if (step === 3) {
        const panda = createElement("img", "onboarding-panda");
        panda.src = "images/panda.png";
        panda.alt = "Stay Scheduled panda";
        panda.width = 64;
        panda.height = 64;
        visual.appendChild(panda);
        const reminders = createElement("div", "onboarding-visual-reminders");
        reminders.appendChild(createElement("span", "", "Daily check-in"));
        reminders.appendChild(createElement("span", "", "Weekly Freeze"));
        visual.appendChild(reminders);
    } else if (step === 4) {
        const choices = createElement("div", "onboarding-template-options");
        [
            ["Morning Boost", "A simple start to your day."],
            ["Study & Homework", "A focused study sequence."],
            ["Evening Wind-Down", "A calmer end to the day."],
            ["Start empty", "Build your own routine later."]
        ].forEach(([name, description], index) => {
            const templateId = [
                "morning-boost",
                "study-homework",
                "evening-wind-down",
                "empty"
            ][index];
            const option = createElement(
                "button",
                "onboarding-template-option"
            );
            option.type = "button";
            option.dataset.action = "select-onboarding-template";
            option.dataset.template = templateId;
            option.setAttribute(
                "aria-pressed",
                String(onboardingSession.template === templateId)
            );
            option.classList.toggle(
                "selected",
                onboardingSession.template === templateId
            );
            option.appendChild(createElement("strong", "", name));
            option.appendChild(createElement("span", "", description));
            choices.appendChild(option);
        });
        visual.appendChild(choices);
    } else {
        visual.appendChild(
            createElement("span", "onboarding-visual-icon", "✓")
        );
        visual.appendChild(
            createElement("span", "onboarding-visual-caption", "Plan your day")
        );
        visual.appendChild(
            createElement("span", "onboarding-no-ads", "Free to use · No ads")
        );
    }

    const copy = [
        {
            title: "Welcome & Name",
            description: "Plan your day, build routines, and track your goals in one calm workspace. Stay Scheduled is free to use and has no ads."
        },
        {
            title: "Routines & Focus",
            description: "Build routines from ordered tasks, each with its own automatic timer. Start a separate Focus session and link it to a goal when you want to track progress."
        },
        {
            title: "Streaks & Panda",
            description:             "Complete a task, Focus session, or check-in to count an active day. Earn a Freeze for every 7-day streak, and use the Daily Energy Check-in to set a practical pace."
        },
        {
            title: "Quick Start",
            description: "Choose a sample routine to start with, or begin with an empty schedule. You can edit or remove a routine later."
        }
    ][step - 1];

    content.appendChild(visual);
    content.appendChild(
        createElement("h3", "onboarding-step-title", copy.title)
    );
    content.appendChild(
        createElement("p", "onboarding-step-description", copy.description)
    );

    if (step === 1) {
        const nameGroup = createElement("div", "onboarding-name-group");
        const label = createElement("label", "", "Your name");
        const nameInput = createElement("input", "onboarding-name-input");
        nameInput.id = "onboarding-name";
        nameInput.type = "text";
        nameInput.name = "name";
        nameInput.maxLength = 40;
        nameInput.autocomplete = "name";
        nameInput.value = onboardingSession.name;
        nameInput.placeholder = "Enter your name";
        nameInput.addEventListener("input", () => {
            onboardingSession.name = nameInput.value;
            nameInput.setCustomValidity("");
        });
        label.htmlFor = nameInput.id;
        nameGroup.appendChild(label);
        nameGroup.appendChild(nameInput);
        content.appendChild(nameGroup);
    }

    body.appendChild(content);

    const controls = createElement("div", "onboarding-controls");
    const secondary = createElement("div", "onboarding-secondary-controls");

    if (step > 1) {
        const back = createElement("button", "modal-cancel", "Back");
        back.type = "button";
        back.dataset.action = "onboarding-back";
        secondary.appendChild(back);
    }

    const skip = createElement("button", "onboarding-skip", "Skip");
    skip.type = "button";
    skip.dataset.action = "onboarding-skip";
    secondary.appendChild(skip);
    controls.appendChild(secondary);

    const next = createElement(
        "button",
        "modal-submit",
        step === 4 ? "Start using Stay Scheduled" : "Next"
    );
    next.type = "button";
    next.dataset.action = step === 4
        ? "complete-onboarding"
        : "onboarding-next";
    controls.appendChild(next);
    body.appendChild(controls);

    if (step === 1) {
        body.querySelector("#onboarding-name")?.focus();
    } else if (step === 4) {
        body.querySelector(".onboarding-template-option.selected")?.focus();
    }
}


function moveOnboardingStep(direction) {
    if (!onboardingSession) {
        return;
    }

    const nameInput = document.querySelector("#onboarding-name");

    if (nameInput) {
        onboardingSession.name = nameInput.value.trim();
        if (direction > 0 && !onboardingSession.name) {
            nameInput.setCustomValidity("Enter your name to continue.");
            nameInput.reportValidity();
            return;
        }
    }

    onboardingSession.step = Math.max(
        1,
        Math.min(4, onboardingSession.step + direction)
    );
    renderOnboardingStep();
}


function selectOnboardingTemplate(templateId) {
    if (!onboardingSession) {
        return;
    }

    onboardingSession.template = templateId;
    document.querySelectorAll(".onboarding-template-option").forEach(option => {
        const isSelected = option.dataset.template === templateId;
        option.classList.toggle("selected", isSelected);
        option.setAttribute("aria-pressed", String(isSelected));
    });
}


function createOnboardingRoutine(templateId) {
    const templates = {
        "morning-boost": {
            name: "Morning Boost",
            category: "Morning",
            time: "07:00",
            tasks: [
                ["Drink water", 5],
                ["Get ready", 10],
                ["Review today's plan", 5]
            ]
        },
        "study-homework": {
            name: "Study & Homework",
            category: "School",
            time: "16:00",
            tasks: [
                ["Review assignments", 5],
                ["Focused study block", 25],
                ["Prepare for tomorrow", 5]
            ]
        },
        "evening-wind-down": {
            name: "Evening Wind-Down",
            category: "Evening",
            time: "21:00",
            tasks: [
                ["Tidy your space", 5],
                ["Prepare for tomorrow", 10],
                ["Read or unwind", 15]
            ]
        }
    };
    const template = templates[templateId];

    if (!template) {
        return null;
    }

    return {
        id: generateId("routine"),
        name: template.name,
        category: template.category,
        time: template.time,
        days: [...ROUTINE_DAYS],
        tasks: template.tasks.map(([name, durationMinutes]) => ({
            id: generateId("task"),
            name,
            durationMinutes,
            completed: false
        })),
        createdAt: new Date().toISOString()
    };
}


function finishOnboarding(addSelectedRoutine) {
    if (!onboardingSession) {
        return;
    }

    const nameInput = document.querySelector("#onboarding-name");
    if (nameInput) {
        onboardingSession.name = nameInput.value.trim();
    }

    const name = onboardingSession.name || getProfileName();
    appData.profile.name = name;

    const routine = addSelectedRoutine
        ? createOnboardingRoutine(onboardingSession.template)
        : null;
    if (routine) {
        appData.routines.push(routine);
    }

    saveData();
    localStorage.setItem(ONBOARDING_STORAGE_KEY, "true");
    experienceState.version = APP_VERSION;
    saveExperienceState();
    onboardingSession = null;
    closeModal();
    renderAll();

    if (routine) {
        showToast("Sample routine added.");
    }
}


function createFeatureTip(featureId) {
    const feature = APP_FEATURES.find(item => item.id === featureId);
    if (!feature) {
        return null;
    }

    const tip = createElement("aside", "feature-tip");
    tip.dataset.featureTip = feature.id;
    tip.setAttribute("aria-label", `${feature.title} tip`);
    tip.appendChild(
        createElement("strong", "feature-tip-title", feature.title)
    );
    tip.appendChild(
        createElement("p", "feature-tip-description", feature.tip)
    );

    const gotIt = createElement("button", "feature-tip-button", "Got it");
    gotIt.type = "button";
    gotIt.dataset.action = "ack-feature-tip";
    gotIt.dataset.featureId = feature.id;
    tip.appendChild(gotIt);
    return tip;
}


function showFeatureTipOnce(featureId, container, before = null) {
    if (
        !container ||
        experienceState.seenFeatures.includes(featureId) ||
        document.querySelector(`[data-feature-tip="${featureId}"]`)
    ) {
        return;
    }

    const tip = createFeatureTip(featureId);
    if (!tip) {
        return;
    }

    if (before && before.parentElement === container) {
        container.insertBefore(tip, before);
    } else {
        container.appendChild(tip);
    }
}


function acknowledgeFeatureTip(featureId) {
    if (!experienceState.seenFeatures.includes(featureId)) {
        experienceState.seenFeatures.push(featureId);
        saveExperienceState();
    }

    document.querySelectorAll("[data-feature-tip]").forEach(tip => {
        if (tip.dataset.featureTip === featureId) {
            tip.remove();
        }
    });
}


function openWhatsNewModal() {
    const modal = createModal("What's New");
    modal.body.appendChild(
        createElement(
            "p",
            "whats-new-intro",
            "A quick look at the latest improvements."
        )
    );

    const featureList = createElement("div", "whats-new-list");
    APP_FEATURES.forEach(feature => {
        const item = createElement("article", "whats-new-item");
        item.appendChild(
            createElement("h3", "", feature.title)
        );
        item.appendChild(
            createElement("p", "", feature.description)
        );
        featureList.appendChild(item);
    });
    modal.body.appendChild(featureList);

    const actions = createElement("div", "modal-actions");
    const gotIt = createElement("button", "modal-submit", "Got it");
    gotIt.type = "button";
    gotIt.dataset.action = "ack-whats-new";
    actions.appendChild(gotIt);
    modal.body.appendChild(actions);
}


function acknowledgeWhatsNew() {
    experienceState.version = APP_VERSION;
    saveExperienceState();
    closeModal();
}


function showWhatsNewIfNeeded() {
    if (experienceState.version !== APP_VERSION) {
        openWhatsNewModal();
    }
}


function applySavedAppearance() {
    const theme = APPEARANCE_THEMES.find(
        item => item.id === appData.theme
    ) || APPEARANCE_THEMES[0];

    appData.theme = theme.id;
    document.documentElement.dataset.theme = theme.id;
}


function selectAppearanceTheme(themeId) {
    const theme = APPEARANCE_THEMES.find(
        item => item.id === themeId
    );

    if (!theme) {
        return;
    }

    if (theme.plusOnly && !isPlusUser()) {
        window.location.href = "plus.html";
        return;
    }

    appData.theme = theme.id;
    appData.profile.plusTheme = theme.plusOnly ? theme.id : null;
    document.documentElement.dataset.theme = theme.id;
    saveData();
    updateThemeSelection();
}


function updateThemeSelection() {
    document.querySelectorAll(".theme-option").forEach(option => {
        const theme = APPEARANCE_THEMES.find(
            item => item.id === option.dataset.theme
        );
        const available = !theme?.plusOnly || isPlusUser();
        const isSelected = available && option.dataset.theme === appData.theme;
        option.classList.toggle("selected", isSelected);
        option.classList.toggle("locked", !available);
        option.setAttribute("aria-pressed", String(isSelected));
        const indicator = option.querySelector(".theme-option-check");
        if (indicator) {
            indicator.textContent = isSelected
                ? "Selected"
                : available
                    ? ""
                    : "Plus";
        }
    });
}


function renderPlusPage() {
    if (!document.querySelector(".plus-page")) {
        return;
    }

    const active = isPlusUser();
    const status = document.querySelector("[data-plus-status]");
    const trialButton = document.querySelector(
        '[data-action="start-plus-trial"]'
    );
    const planDetail = document.querySelector("[data-plus-plan-detail]");

    if (status) {
        status.textContent = active
            ? "Stay Scheduled Plus is active"
            : "You're on the Free plan";
        status.classList.toggle("active", active);
    }

    if (planDetail) {
        if (active && appData.profile.plusAccessSource === "trial") {
            const end = new Date(appData.profile.plusTrialEndsAt);
            planDetail.textContent = `Local trial preview ends ${end.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric"
            })}. No payment is collected.`;
        } else if (active) {
            planDetail.textContent =
                "Plus demo mode is active. No payment is collected.";
        } else {
            planDetail.textContent =
                "Preview Plus for 7 days. Billing is not connected yet.";
        }
    }

    if (trialButton) {
        trialButton.textContent = active
            ? "Plus is Active"
            : "Start 7-Day Free Trial";
        trialButton.disabled = active;
    }
}


function closeModal() {
    const modal = document.querySelector(
        ".app-modal-overlay"
    );

    if (modal) {
        modal.remove();
    }
    profileModalInstance = null;
    accountSyncContainer = null;
}


function showToast(message) {
    const previousToast = document.querySelector(".app-toast");

    if (previousToast) {
        previousToast.remove();
    }

    const toast = createElement("div", "app-toast", message);
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);

    window.setTimeout(() => {
        toast.remove();
    }, 3500);
}


function getNotificationPermissionLabel() {
    if (!("Notification" in window)) {
        return "Not enabled yet";
    }

    if (Notification.permission === "granted") {
        return "Allowed";
    }

    if (Notification.permission === "denied") {
        return "Blocked";
    }

    return "Not enabled yet";
}


function updateNotificationPermissionStatus() {
    document
        .querySelectorAll("[data-notification-permission-status]")
        .forEach(status => {
            status.textContent = getNotificationPermissionLabel();
            status.dataset.permission = getNotificationPermissionLabel()
                .toLowerCase()
                .replace(/\s+/g, "-");
        });
}


async function registerServiceWorker() {
    const isLocalhost =
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1";
    const supportedProtocol = window.location.protocol === "https:" ||
        (window.location.protocol === "http:" && isLocalhost);

    if (
        !window.isSecureContext ||
        !supportedProtocol ||
        !("serviceWorker" in navigator)
    ) {
        return null;
    }

    try {
        serviceWorkerRegistration = await navigator.serviceWorker.register(
            "./service-worker.js"
        );
        return serviceWorkerRegistration;
    } catch (error) {
        console.error("Could not register the Stay Scheduled service worker:", error);
        return null;
    }
}


async function enableBrowserNotifications() {
    if (!("Notification" in window)) {
        updateNotificationPermissionStatus();
        showToast("Notifications aren't supported by this browser.");
        return;
    }

    if (!window.isSecureContext) {
        showToast("Notifications require HTTPS or localhost.");
        return;
    }

    if (Notification.permission === "denied") {
        updateNotificationPermissionStatus();
        showToast("Notifications are blocked. Change this in browser settings.");
        return;
    }

    try {
        const permission = Notification.permission === "granted"
            ? "granted"
            : await Notification.requestPermission();
        updateNotificationPermissionStatus();

        if (permission === "granted") {
            await registerServiceWorker();
            showToast("Notifications are allowed.");
        } else if (permission === "denied") {
            showToast("Notifications are blocked. Change this in browser settings.");
        } else {
            showToast("Notifications haven't been enabled yet.");
        }
    } catch (error) {
        console.error("Could not request notification permission:", error);
        updateNotificationPermissionStatus();
        showToast("Could not enable notifications.");
    }
}


async function showSystemNotification(title, body, notificationKey, url) {
    if (!("Notification" in window) || Notification.permission !== "granted") {
        return false;
    }

    const iconUrl = new URL("images/panda.png", window.location.href).href;
    const options = {
        body,
        icon: iconUrl,
        badge: iconUrl,
        tag: `stay-scheduled-${notificationKey}`,
        renotify: false,
        data: { url }
    };

    try {
        const registration = serviceWorkerRegistration ||
            await registerServiceWorker();

        if (registration) {
            await registration.showNotification(title, options);
            return true;
        }

        const notification = new Notification(title, options);
        notification.onclick = () => {
            window.focus();
            window.location.href = url;
            notification.close();
        };
        return true;
    } catch (error) {
        console.error("Could not show a system notification:", error);
        return false;
    }
}


async function sendTestNotification() {
    if (!("Notification" in window) || Notification.permission !== "granted") {
        updateNotificationPermissionStatus();
        showToast("Enable notifications before sending a test.");
        return;
    }

    const sent = await showSystemNotification(
        "Stay Scheduled",
        "Notifications are ready.",
        `test-${Date.now()}`,
        "./index.html"
    );

    if (sent) {
        showToast("Test notification sent.");
    } else {
        showToast("Could not send the test notification.");
    }
}


function showInAppReminderBanner(notificationKey, title, body, url) {
    const duplicate = [...document.querySelectorAll(
        ".routine-reminder-banner"
    )].some(banner => banner.dataset.notificationKey === notificationKey);

    if (duplicate) {
        return;
    }

    const banner = createElement("aside", "routine-reminder-banner");
    banner.dataset.notificationKey = notificationKey;
    banner.setAttribute("role", "status");
    banner.setAttribute("aria-live", "polite");

    const copy = createElement("div", "routine-reminder-copy");
    copy.appendChild(createElement("strong", "", title));
    copy.appendChild(createElement("span", "", body));

    const open = createElement(
        "button",
        "routine-reminder-open",
        url === "./routines.html" ? "View routines" : "Open Focus"
    );
    open.type = "button";
    open.dataset.action = url === "./routines.html"
        ? "open-routines"
        : "open-focus";

    const dismiss = createElement(
        "button",
        "routine-reminder-dismiss",
        "×"
    );
    dismiss.type = "button";
    dismiss.dataset.action = "dismiss-reminder-banner";
    dismiss.setAttribute("aria-label", "Dismiss reminder");

    banner.appendChild(copy);
    banner.appendChild(open);
    banner.appendChild(dismiss);
    document.body.appendChild(banner);

    window.setTimeout(() => banner.remove(), 15000);
}


function claimNotificationForToday(notificationKey) {
    let history = [];

    try {
        const saved = localStorage.getItem(NOTIFICATION_HISTORY_KEY);
        const parsed = saved ? JSON.parse(saved) : [];
        history = Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error("Could not read notification history:", error);
    }

    if (history.includes(notificationKey)) {
        return false;
    }

    history.push(notificationKey);
    localStorage.setItem(
        NOTIFICATION_HISTORY_KEY,
        JSON.stringify(history.slice(-500))
    );
    return true;
}


async function dispatchScheduledReminder(
    notificationKey,
    title,
    body,
    url
) {
    if (!claimNotificationForToday(notificationKey)) {
        return;
    }

    if ("Notification" in window && Notification.permission === "granted") {
        const sent = await showSystemNotification(
            title,
            body,
            notificationKey,
            url
        );

        if (!sent) {
            showInAppReminderBanner(notificationKey, title, body, url);
        }
        return;
    }

    showInAppReminderBanner(notificationKey, title, body, url);
}


function getLocalTimeString(date) {
    return `${String(date.getHours()).padStart(2, "0")}:${
        String(date.getMinutes()).padStart(2, "0")
    }`;
}


function reminderTimeWasReached(reminderTime, now, previousCheck) {
    const currentTime = getLocalTimeString(now);

    if (currentTime === reminderTime) {
        return true;
    }

    if (!previousCheck || getDateKey(previousCheck) !== getDateKey(now)) {
        return false;
    }

    const elapsed = now.getTime() - previousCheck.getTime();
    return elapsed >= 0 &&
        elapsed <= 5 * 60 * 1000 &&
        getLocalTimeString(previousCheck) < reminderTime &&
        currentTime >= reminderTime;
}


function hasTaskOrFocusActivityToday() {
    const today = todayKey();
    const completedTasks = Number(
        appData.history?.[today]?.completedTasks
    ) || 0;
    const completedFocus = appData.focusSessions.some(session => {
        return getFocusSessionDateKey(session) === today &&
            Number(session.durationMinutes) > 0;
    });

    return completedTasks > 0 || completedFocus;
}


function checkScheduledNotifications() {
    const isLocalhost =
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1";
    const hasStableOrigin = window.location.protocol === "https:" ||
        (window.location.protocol === "http:" && isLocalhost);

    if (
        hasStableOrigin &&
        navigator.locks &&
        typeof navigator.locks.request === "function"
    ) {
        navigator.locks.request(
            "stay-scheduled-notification-check",
            { ifAvailable: true },
            lock => {
                if (lock) {
                    processScheduledNotifications();
                }
            }
        ).catch(error => {
            console.error("Could not coordinate notification checks:", error);
        });
        return;
    }

    processScheduledNotifications();
}


function processScheduledNotifications() {
    const now = new Date();
    const nowTimestamp = now.getTime();
    const previousTimestamp = Number(
        localStorage.getItem(NOTIFICATION_LAST_CHECK_KEY)
    ) || 0;
    const previousCheck = previousTimestamp
        ? new Date(previousTimestamp)
        : null;

    localStorage.setItem(
        NOTIFICATION_LAST_CHECK_KEY,
        String(nowTimestamp)
    );

    appData.routines.forEach(routine => {
        if (
            routine.reminderEnabled !== true ||
            !isValidReminderTime(routine.reminderTime) ||
            !normalizeRoutineDays(routine.days).includes(getTodayRoutineDay()) ||
            !reminderTimeWasReached(routine.reminderTime, now, previousCheck)
        ) {
            return;
        }

        const firstTask = routine.tasks?.[0]?.name;
        const body = firstTask
            ? `Starts with: ${firstTask}`
            : "Start your routine when you're ready.";
        void dispatchScheduledReminder(
            `routine:${todayKey()}:${routine.id}`,
            `Time for ${routine.name}`,
            body,
            "./routines.html"
        );
    });

    if (
        appData.notifications.dailyStreakReminderEnabled &&
        isValidReminderTime(appData.notifications.dailyStreakReminderTime) &&
        reminderTimeWasReached(
            appData.notifications.dailyStreakReminderTime,
            now,
            previousCheck
        ) &&
        !hasTaskOrFocusActivityToday()
    ) {
        void dispatchScheduledReminder(
            `streak:${todayKey()}`,
            "Keep your streak on track",
            "A short routine task or Focus session will count for today.",
            "./focus.html"
        );
    }
}


function setupNotificationScheduler() {
    if (notificationPollHandle !== null) {
        window.clearInterval(notificationPollHandle);
    }

    void registerServiceWorker();
    checkScheduledNotifications();
    notificationPollHandle = window.setInterval(
        checkScheduledNotifications,
        25000
    );

    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) {
            updateNotificationPermissionStatus();
            checkScheduledNotifications();
        }
    });
    window.addEventListener("focus", () => {
        updateNotificationPermissionStatus();
        checkScheduledNotifications();
    });
}


/* =========================================================
   NEW ROUTINE MODAL
========================================================= */

function createQuickPickLibrary({
    categories,
    title,
    searchPlaceholder,
    emptyMessage,
    itemLabel,
    onSelect,
    className = ""
}) {
    const library = createElement(
        "section",
        `quick-library ${className}`.trim()
    );
    library.appendChild(
        createElement("h3", "quick-library-title", title)
    );

    const search = createElement("input", "quick-library-search");
    search.type = "search";
    search.placeholder = searchPlaceholder;
    search.setAttribute("aria-label", searchPlaceholder);
    search.autocomplete = "off";
    library.appendChild(search);

    const mainCategories = createElement(
        "div",
        "quick-library-main-categories"
    );
    mainCategories.setAttribute("role", "group");
    mainCategories.setAttribute("aria-label", "Quick Library categories");
    const subcategories = createElement(
        "div",
        "quick-library-subcategories"
    );
    subcategories.setAttribute("role", "group");
    subcategories.setAttribute("aria-label", "Quick Library subcategories");
    const results = createElement("div", "quick-library-results");
    results.setAttribute("aria-live", "polite");
    library.appendChild(mainCategories);
    library.appendChild(subcategories);
    library.appendChild(results);

    let activeCategory = categories[0]?.name || "";
    let activeSubcategory =
        categories[0]?.subcategories[0]?.name || "All";

    const renderResults = () => {
        clearElement(results);
        const query = search.value.trim().toLocaleLowerCase();
        let groups;

        if (query) {
            groups = categories.flatMap(category =>
                category.subcategories.map(subcategory => ({
                    category,
                    subcategory,
                    items: subcategory.items.filter(item => {
                        const searchableText = [
                            category.name,
                            subcategory.name,
                            item.name
                        ].join(" ").toLocaleLowerCase();
                        return searchableText.includes(query);
                    })
                }))
            ).filter(group => group.items.length > 0);
        } else {
            const category = categories.find(
                item => item.name === activeCategory
            );
            groups = (category?.subcategories || [])
                .filter(subcategory =>
                    activeSubcategory === "All" ||
                    subcategory.name === activeSubcategory
                )
                .map(subcategory => ({
                    category,
                    subcategory,
                    items: subcategory.items
                }));
        }

        if (groups.length === 0) {
            results.appendChild(
                createElement("p", "quick-library-empty", emptyMessage)
            );
            return;
        }

        groups.forEach(group => {
            const resultGroup = createElement(
                "div",
                "quick-library-result-group"
            );
            const heading = query
                ? `${group.category.name} · ${group.subcategory.name}`
                : group.subcategory.name;
            resultGroup.appendChild(
                createElement("h4", "quick-library-subcategory-title", heading)
            );

            const chips = createElement("div", "quick-library-chips");
            group.items.forEach(item => {
                const chip = createElement(
                    "button",
                    "quick-library-chip",
                    itemLabel(item)
                );
                chip.type = "button";
                chip.addEventListener("click", () => onSelect(item));
                chips.appendChild(chip);
            });
            resultGroup.appendChild(chips);
            results.appendChild(resultGroup);
        });
    };

    const renderSubcategories = () => {
        clearElement(subcategories);
        const category = categories.find(
            item => item.name === activeCategory
        );
        const options = ["All", ...(category?.subcategories || [])
            .map(item => item.name)];

        options.forEach(name => {
            const button = createElement(
                "button",
                "quick-library-filter",
                name
            );
            button.type = "button";
            button.setAttribute(
                "aria-pressed",
                String(activeSubcategory === name)
            );
            button.addEventListener("click", () => {
                activeSubcategory = name;
                renderSubcategories();
                renderResults();
            });
            subcategories.appendChild(button);
        });
    };

    categories.forEach(category => {
        const button = createElement(
            "button",
            "quick-library-category",
            category.name
        );
        button.type = "button";
        button.setAttribute(
            "aria-pressed",
            String(activeCategory === category.name)
        );
        button.addEventListener("click", () => {
            activeCategory = category.name;
            activeSubcategory =
                category.subcategories[0]?.name || "All";
            mainCategories.querySelectorAll("button").forEach(option => {
                option.setAttribute(
                    "aria-pressed",
                    String(option === button)
                );
            });
            renderSubcategories();
            renderResults();
        });
        mainCategories.appendChild(button);
    });

    search.addEventListener("input", renderResults);
    search.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
        }
    });
    renderSubcategories();
    renderResults();
    return library;
}


function openNewRoutineModal() {
    openRoutineModal();
}


function openEditRoutineModal(id) {
    const routine = appData.routines.find(item => item.id === id);

    if (!routine) {
        return;
    }

    if (appData.routineRun?.routineId === id) {
        showToast("End this routine before editing it.");
        return;
    }

    openRoutineModal(routine);
}


function openRoutineModal(routineToEdit = null) {
    if (
        !routineToEdit &&
        !isPlusUser() &&
        appData.routines.length >= FREE_ROUTINE_LIMIT
    ) {
        openPlusLimitDialog(
            "Free routine limit reached",
            "Free accounts can create up to 3 routines. Explore Plus for unlimited routines, duplication, and transition breaks."
        );
        return;
    }

    const modal = createModal(
        routineToEdit ? "Edit Routine" : "Create a new routine"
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

    const reminderControls = createElement(
        "div",
        "routine-reminder-controls"
    );
    const reminderToggle = createElement(
        "label",
        "routine-reminder-toggle"
    );
    const reminderEnabledInput = createElement("input");
    reminderEnabledInput.type = "checkbox";
    reminderEnabledInput.id = "routine-reminder-enabled";
    reminderEnabledInput.checked =
        routineToEdit?.reminderEnabled === true;
    const reminderToggleText = createElement(
        "span",
        "",
        "Reminder"
    );
    reminderToggle.appendChild(reminderEnabledInput);
    reminderToggle.appendChild(reminderToggleText);

    const reminderTimeGroup = createFormGroup(
        "Reminder Time",
        "time",
        "routine-reminder-time",
        "",
        false
    );
    const reminderTimeInput =
        reminderTimeGroup.querySelector("input");
    reminderTimeInput.value = isValidReminderTime(
        routineToEdit?.reminderTime
    )
        ? routineToEdit.reminderTime
        : "";
    reminderTimeInput.disabled = !reminderEnabledInput.checked;
    reminderTimeInput.required = reminderEnabledInput.checked;
    reminderControls.appendChild(reminderToggle);
    reminderControls.appendChild(reminderTimeGroup);
    reminderControls.appendChild(
        createElement(
            "p",
            "form-hint",
            "Get a notification at this time when the routine is scheduled."
        )
    );
    reminderEnabledInput.addEventListener("change", () => {
        reminderTimeInput.disabled = !reminderEnabledInput.checked;
        reminderTimeInput.required = reminderEnabledInput.checked;
    });

    const transitionBreakGroup = createElement(
        "div",
        "transition-break-setting"
    );
    if (isPlusUser()) {
        const transitionBreakInput = createFormGroup(
            "Transition break between tasks (minutes)",
            "number",
            "routine-transition-break",
            "0",
            false
        );
        const breakInput = transitionBreakInput.querySelector("input");
        breakInput.min = "0";
        breakInput.max = "30";
        breakInput.step = "1";
        breakInput.value = String(
            normalizeTransitionBreakMinutes(
                routineToEdit?.transitionBreakMinutes
            )
        );
        transitionBreakGroup.appendChild(transitionBreakInput);
        transitionBreakGroup.appendChild(
            createElement(
                "p",
                "form-hint",
                "Add a timed pause after each completed activity."
            )
        );
    } else {
        transitionBreakGroup.appendChild(
            createElement(
                "p",
                "plus-feature-inline",
                "Transition breaks are included with Plus."
            )
        );
        const upgrade = createElement("a", "plus-inline-link", "Explore Plus");
        upgrade.href = "plus.html";
        transitionBreakGroup.appendChild(upgrade);
    }

    if (routineToEdit) {
        nameGroup.querySelector("input").value = routineToEdit.name;
        categoryGroup.querySelector("select").value =
            routineToEdit.category || "Custom";
        timeGroup.querySelector("input").value = routineToEdit.time || "";
    }

    const scheduleGroup = createElement(
        "fieldset",
        "routine-days-group"
    );
    scheduleGroup.appendChild(
        createElement("legend", "form-label", "Scheduled days")
    );
    scheduleGroup.appendChild(
        createElement(
            "p",
            "form-hint",
            "Choose when this routine appears in Today's Schedule."
        )
    );

    const schedulePresets = createElement("div", "routine-days-presets");
    const dayGrid = createElement("div", "routine-days-grid");
    const dayButtons = ROUTINE_DAYS.map(day => {
        const button = createElement("button", "routine-day-button", day);
        button.type = "button";
        button.dataset.day = day;
        button.setAttribute("aria-pressed", "false");
        button.addEventListener("click", () => {
            const isSelected =
                button.getAttribute("aria-pressed") === "true";
            button.setAttribute("aria-pressed", String(!isSelected));
            button.classList.toggle("selected", !isSelected);
        });
        dayGrid.appendChild(button);
        return button;
    });

    const setSelectedDays = days => {
        const selected = new Set(days);
        dayButtons.forEach(button => {
            const isSelected = selected.has(button.dataset.day);
            button.setAttribute("aria-pressed", String(isSelected));
            button.classList.toggle("selected", isSelected);
        });
    };

    [
        { label: "Every day", days: ROUTINE_DAYS },
        { label: "Weekdays", days: ROUTINE_DAYS.slice(0, 5) }
    ].forEach(preset => {
        const button = createElement(
            "button",
            "routine-days-preset",
            preset.label
        );
        button.type = "button";
        button.addEventListener("click", () => {
            setSelectedDays(preset.days);
        });
        schedulePresets.appendChild(button);
    });

    setSelectedDays(
        routineToEdit
            ? normalizeRoutineDays(routineToEdit.days)
            : ROUTINE_DAYS
    );

    scheduleGroup.appendChild(schedulePresets);
    scheduleGroup.appendChild(dayGrid);

    const tasksLabel = createElement("div", "form-label", "Tasks");
    const tasksHint = createElement(
        "p",
        "form-hint",
        "Add and order the activities in this routine."
    );
    const customTaskEntry = createElement(
        "section",
        "quick-custom-entry"
    );
    customTaskEntry.appendChild(
        createElement(
            "h4",
            "quick-custom-entry-title",
            "+ Create Custom"
        )
    );
    customTaskEntry.appendChild(
        createElement(
            "p",
            "quick-custom-entry-description",
            "Create your own custom task."
        )
    );

    const customTaskFields = createElement(
        "div",
        "quick-custom-task-fields"
    );
    const customTaskName = createElement(
        "input",
        "quick-custom-task-name"
    );
    customTaskName.type = "text";
    customTaskName.placeholder = "Task name";
    customTaskName.setAttribute("aria-label", "Custom task name");
    const customTaskMinutes = createElement(
        "input",
        "quick-custom-task-minutes"
    );
    customTaskMinutes.type = "number";
    customTaskMinutes.min = "1";
    customTaskMinutes.max = "1440";
    customTaskMinutes.step = "1";
    customTaskMinutes.value = String(DEFAULT_ROUTINE_TASK_MINUTES);
    customTaskMinutes.inputMode = "numeric";
    customTaskMinutes.setAttribute(
        "aria-label",
        "Custom task duration in minutes"
    );
    const addCustomTask = createElement(
        "button",
        "quick-custom-entry-button",
        "Add Custom Task"
    );
    addCustomTask.type = "button";
    customTaskFields.appendChild(customTaskName);
    customTaskFields.appendChild(customTaskMinutes);
    customTaskEntry.appendChild(customTaskFields);
    customTaskEntry.appendChild(addCustomTask);

    const taskList = createElement("div", "modal-task-list");
    if (routineToEdit?.tasks?.length) {
        routineToEdit.tasks.forEach(task => addTaskInput(taskList, task));
    }
    const taskListTitle = createElement(
        "h4",
        "quick-task-list-title",
        "Your tasks"
    );
    taskListTitle.hidden = taskList.children.length === 0;

    const addCustomTaskToList = () => {
        const name = customTaskName.value.trim();
        const durationMinutes = Number(customTaskMinutes.value);
        if (!name) {
            customTaskName.setCustomValidity("Enter a task name.");
            customTaskName.reportValidity();
            customTaskName.focus();
            return;
        }
        customTaskName.setCustomValidity("");
        if (
            !Number.isSafeInteger(durationMinutes) ||
            durationMinutes < 1 ||
            durationMinutes > 1440
        ) {
            customTaskMinutes.setCustomValidity(
                "Set a duration between 1 and 1440 minutes."
            );
            customTaskMinutes.reportValidity();
            customTaskMinutes.focus();
            return;
        }
        customTaskMinutes.setCustomValidity("");
        addTaskInput(taskList, { name, durationMinutes });
        taskListTitle.hidden = false;
        customTaskName.value = "";
        customTaskMinutes.value = String(DEFAULT_ROUTINE_TASK_MINUTES);
        customTaskName.focus();
    };

    addCustomTask.addEventListener("click", addCustomTaskToList);
    customTaskName.addEventListener("input", () => {
        customTaskName.setCustomValidity("");
    });
    customTaskMinutes.addEventListener("input", () => {
        customTaskMinutes.setCustomValidity("");
    });
    customTaskName.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            addCustomTaskToList();
        }
    });
    customTaskMinutes.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            addCustomTaskToList();
        }
    });

    const taskLibrary = createQuickPickLibrary({
        categories: ROUTINE_TASK_LIBRARY,
        title: "Or pick from Quick Library",
        searchPlaceholder: "Search tasks or exercises...",
        emptyMessage: "No match? Type your own custom task above!",
        itemLabel: item => `${item.name} (${item.minutes} min)`,
        className: "routine-task-library",
        onSelect: item => {
            addTaskInput(taskList, {
                name: item.name,
                durationMinutes: item.minutes
            });
            taskListTitle.hidden = false;
        }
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
        routineToEdit ? "Save Changes" : "Create Routine"
    );

    create.type = "submit";

    actions.appendChild(cancel);
    actions.appendChild(create);

    form.appendChild(nameGroup);
    form.appendChild(categoryGroup);
    form.appendChild(timeGroup);
    form.appendChild(reminderControls);
    form.appendChild(transitionBreakGroup);
    form.appendChild(scheduleGroup);
    form.appendChild(tasksLabel);
    form.appendChild(tasksHint);
    form.appendChild(customTaskEntry);
    form.appendChild(taskLibrary);
    form.appendChild(taskListTitle);
    form.appendChild(taskList);
    form.appendChild(actions);

    form.addEventListener("submit", event => {
        event.preventDefault();

        const name =
            form.querySelector("#routine-name").value.trim();

        const category =
            form.querySelector("#routine-category").value;

        const time =
            form.querySelector("#routine-time").value;

        const transitionBreakInput = form.querySelector(
            "#routine-transition-break"
        );
        const transitionBreakMinutes = isPlusUser()
            ? Number(transitionBreakInput?.value || 0)
            : 0;

        const reminderEnabled = reminderEnabledInput.checked;
        const reminderTime = reminderTimeInput.value;

        const days = dayButtons
            .filter(button =>
                button.getAttribute("aria-pressed") === "true"
            )
            .map(button => button.dataset.day);

        const tasks = [...taskList.querySelectorAll(".modal-task-input")]
            .map(row => {
                const oldTask = routineToEdit?.tasks?.find(
                    task => task.id === row.dataset.taskId
                );

                return {
                    id: row.dataset.taskId || generateId("task"),
                    name: row.querySelector(".task-name-input").value.trim(),
                    durationMinutes: Number(
                        row.querySelector(".task-duration-input").value
                    ),
                    completed: Boolean(oldTask?.completed)
                };
            })
            .filter(task => task.name);

        if (!name) {
            alert("Give your routine a name.");
            return;
        }

        if (reminderEnabled && !isValidReminderTime(reminderTime)) {
            alert("Choose a reminder time or turn reminders off.");
            reminderTimeInput.focus();
            return;
        }

        if (days.length === 0) {
            alert("Choose at least one scheduled day.");
            return;
        }

        if (tasks.length === 0) {
            alert("Add at least one task.");
            return;
        }

        if (tasks.some(task =>
            !Number.isSafeInteger(task.durationMinutes) ||
            task.durationMinutes < 1 ||
            task.durationMinutes > 1440
        )) {
            alert("Set each task duration between 1 and 1440 minutes.");
            return;
        }

        if (
            !Number.isSafeInteger(transitionBreakMinutes) ||
            transitionBreakMinutes < 0 ||
            transitionBreakMinutes > 30
        ) {
            alert("Set a transition break between 0 and 30 minutes.");
            return;
        }

        if (
            !routineToEdit &&
            !isPlusUser() &&
            appData.routines.length >= FREE_ROUTINE_LIMIT
        ) {
            closeModal();
            openPlusLimitDialog(
                "Free routine limit reached",
                "Free accounts can create up to 3 routines. Explore Plus for unlimited routines, duplication, and transition breaks."
            );
            return;
        }

        if (
            routineToEdit &&
            appData.routineRun?.routineId === routineToEdit.id
        ) {
            showToast("End this routine before editing it.");
            return;
        }

        const routine = {
            ...(routineToEdit || {}),
            id: routineToEdit?.id || generateId("routine"),
            name,
            category,
            time,
            days,
            tasks,
            transitionBreakMinutes,
            reminderEnabled,
            reminderTime,
            ...(routineToEdit
                ? { updatedAt: new Date().toISOString() }
                : { createdAt: new Date().toISOString() })
        };

        if (routineToEdit) {
            const routineIndex = appData.routines.findIndex(
                item => item.id === routineToEdit.id
            );

            if (routineIndex === -1) {
                showToast("This routine is no longer available.");
                return;
            }

            appData.routines[routineIndex] = routine;
        } else {
            appData.routines.push(routine);
        }

        updateTodayHistory();
        saveData();

        closeModal();
        renderAll();
    });

    modal.body.appendChild(form);
    customTaskName.focus();
}


function addTaskInput(container, task = null) {
    const wrapper = createElement(
        "div",
        "modal-task-input"
    );
    wrapper.dataset.taskId = task?.id || "";

    const input = createElement("input", "task-name-input");

    input.type = "text";
    input.placeholder = "Task name";
    input.setAttribute("aria-label", "Task name");
    input.value = task?.name || "";

    const durationInput = createElement(
        "input",
        "task-duration-input"
    );

    durationInput.type = "number";
    durationInput.min = "1";
    durationInput.max = "1440";
    durationInput.step = "1";
    durationInput.value = String(
        task
            ? Math.round(getRoutineTaskDurationMs(task) / 60000)
            : DEFAULT_ROUTINE_TASK_MINUTES
    );
    durationInput.inputMode = "numeric";
    durationInput.setAttribute("aria-label", "Task duration in minutes");
    durationInput.title = "Minutes";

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
    wrapper.appendChild(durationInput);
    wrapper.appendChild(remove);

    container.appendChild(wrapper);

    input.focus();
}


/* =========================================================
   NEW GOAL MODAL
========================================================= */

function openNewGoalModal() {
    openGoalModal();
}


function openEditGoalModal(id) {
    const goal = appData.goals.find(item => item.id === id);
    if (!goal) {
        return;
    }

    openGoalModal(goal);
}


function openGoalModal(goalToEdit = null) {
    if (
        !goalToEdit &&
        !isPlusUser() &&
        getActiveGoalCount() >= FREE_ACTIVE_GOAL_LIMIT
    ) {
        openPlusLimitDialog(
            "Free active-goal limit reached",
            "Free accounts can track up to 2 active goals. Explore Plus for unlimited active goals."
        );
        return;
    }

    const modal = createModal(goalToEdit ? "Edit Goal" : "Create a new goal");

    const form = createElement(
        "form",
        "app-form"
    );
    const customGoalEntry = createElement(
        "section",
        "quick-custom-entry"
    );
    customGoalEntry.appendChild(
        createElement(
            "h3",
            "quick-custom-entry-title",
            "+ Create Custom Goal"
        )
    );
    customGoalEntry.appendChild(
        createElement(
            "p",
            "quick-custom-entry-description",
            "Create your own custom goal."
        )
    );

    const nameGroup = createFormGroup(
        "Goal name",
        "text",
        "goal-name",
        "e.g. Run 100 km",
        true
    );
    const nameInput = nameGroup.querySelector("input");
    nameInput.value = goalToEdit?.name || "";

    const goalCategories = [
        "Running",
        "Fitness",
        "Focus",
        "School",
        "Health",
        "Personal"
    ];
    if (
        goalToEdit?.category &&
        !goalCategories.includes(goalToEdit.category)
    ) {
        goalCategories.push(goalToEdit.category);
    }
    const categoryGroup = createSelectGroup(
        "Category",
        "goal-category",
        goalCategories
    );
    const categoryInput = categoryGroup.querySelector("select");
    categoryInput.value = goalToEdit?.category || "Personal";

    const targetGroup = createFormGroup(
        "Target",
        "number",
        "goal-target",
        "e.g. 100",
        true
    );
    const targetInput = targetGroup.querySelector("input");
    targetInput.min = "1";
    targetInput.step = "any";
    targetInput.value = goalToEdit
        ? String(goalToEdit.target)
        : "";

    const unitGroup = createFormGroup(
        "Unit",
        "text",
        "goal-unit",
        "e.g. km, workouts, hours",
        false
    );
    const unitInput = unitGroup.querySelector("input");
    unitInput.value = goalToEdit?.unit || "";

    const descriptionGroup = createFormGroup(
        "Description",
        "text",
        "goal-description",
        "What are you working toward?",
        false
    );
    const descriptionInput = descriptionGroup.querySelector("input");
    descriptionInput.value = goalToEdit?.description || "";

    const goalLibrary = createQuickPickLibrary({
        categories: GOAL_PRESET_LIBRARY,
        title: "Or pick a Goal Preset",
        searchPlaceholder: "Search goal presets...",
        emptyMessage: "No goal found. Create your own custom goal above.",
        itemLabel: item => item.name,
        className: "goal-preset-library",
        onSelect: item => {
            nameInput.value = item.name;
            categoryInput.value = item.category;
            targetInput.value = String(item.target);
            unitInput.value = item.unit;
            nameInput.focus();
        }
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
        goalToEdit ? "Save Changes" : "Create Goal"
    );

    create.type = "submit";

    actions.appendChild(cancel);
    actions.appendChild(create);

    form.appendChild(customGoalEntry);
    form.appendChild(nameGroup);
    form.appendChild(categoryGroup);
    form.appendChild(targetGroup);
    form.appendChild(unitGroup);
    form.appendChild(descriptionGroup);
    form.appendChild(goalLibrary);
    form.appendChild(actions);

    form.addEventListener("submit", event => {
        event.preventDefault();

        const name = nameInput.value.trim();
        const category = categoryInput.value;
        const target = Number(targetInput.value);
        const unit = unitInput.value.trim();
        const description = descriptionInput.value.trim();

        if (!name) {
            nameInput.setCustomValidity("Give your goal a name.");
            nameInput.reportValidity();
            return;
        }
        nameInput.setCustomValidity("");

        if (!Number.isFinite(target) || target <= 0) {
            targetInput.setCustomValidity("Enter a valid target.");
            targetInput.reportValidity();
            return;
        }
        targetInput.setCustomValidity("");

        if (
            !goalToEdit &&
            !isPlusUser() &&
            getActiveGoalCount() >= FREE_ACTIVE_GOAL_LIMIT
        ) {
            closeModal();
            openPlusLimitDialog(
                "Free active-goal limit reached",
                "Free accounts can track up to 2 active goals. Explore Plus for unlimited active goals."
            );
            return;
        }

        if (goalToEdit) {
            const goalIndex = appData.goals.findIndex(
                item => item.id === goalToEdit.id
            );
            if (goalIndex === -1) {
                showToast("This goal is no longer available.");
                return;
            }

            const current = Number(
                goalToEdit.currentValue ?? goalToEdit.current ?? 0
            );
            const updatedGoal = {
                ...goalToEdit,
                name,
                category,
                target,
                unit,
                description,
                current,
                currentValue: current,
                updatedAt: new Date().toISOString()
            };
            if (getGoalProgress(updatedGoal) >= 100) {
                updatedGoal.completedAt =
                    goalToEdit.completedAt || new Date().toISOString();
            } else {
                delete updatedGoal.completedAt;
            }
            appData.goals[goalIndex] = updatedGoal;
        } else {
            appData.goals.push({
                id: generateId("goal"),
                name,
                category,
                current: 0,
                currentValue: 0,
                target,
                unit,
                description,
                createdAt: new Date().toISOString()
            });
        }

        saveData();

        closeModal();
        renderAll();
        if (goalToEdit) {
            showToast("Goal updated.");
        }
    });

    modal.body.appendChild(form);
    nameInput.focus();
}


/* =========================================================
   EVENT HANDLING
========================================================= */

function closeRoutineMenus() {
    document
        .querySelectorAll(".routine-actions-menu:not([hidden])")
        .forEach(menu => {
            menu.hidden = true;
            menu.classList.remove("open");
            menu.parentElement
                .querySelector(
                    '[data-action="toggle-routine-menu"], [data-action="toggle-goal-menu"]'
                )
                ?.setAttribute("aria-expanded", "false");
            menu.closest(".routine-card, .routine-page-card, .goal-card")
                ?.classList.remove("menu-open");
        });
}


function toggleRoutineMenu(trigger) {
    const menu = trigger.parentElement.querySelector(
        ".routine-actions-menu"
    );
    const shouldOpen = menu?.hidden;

    closeRoutineMenus();

    if (!menu || !shouldOpen) {
        return;
    }

    menu.hidden = false;
    menu.classList.add("open");
    trigger.setAttribute("aria-expanded", "true");
    menu.closest(".routine-card, .routine-page-card")
        ?.classList.add("menu-open");
}


function toggleGoalMenu(trigger) {
    const menu = trigger.parentElement.querySelector(
        ".routine-actions-menu"
    );
    const shouldOpen = menu?.hidden;
    closeRoutineMenus();

    if (!menu || !shouldOpen) {
        return;
    }

    menu.hidden = false;
    menu.classList.add("open");
    trigger.setAttribute("aria-expanded", "true");
    menu.closest(".goal-card")?.classList.add("menu-open");
}


function setupGlobalEvents() {

    document.addEventListener("click", event => {

        const target = event.target.closest("[data-action]");

        if (!target) {
            closeRoutineMenus();
            return;
        }

        const action = target.dataset.action;

        if (
            action !== "toggle-routine-menu" &&
            action !== "toggle-goal-menu"
        ) {
            closeRoutineMenus();
        }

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

            case "duplicate-routine":
                duplicateRoutine(target.dataset.id);
                break;

            case "toggle-routine-menu":
                toggleRoutineMenu(target);
                break;

            case "edit-routine":
                openEditRoutineModal(target.dataset.id);
                break;


            case "delete-goal":
                deleteGoal(
                    target.dataset.id
                );
                break;

            case "toggle-goal-menu":
                toggleGoalMenu(target);
                break;

            case "edit-goal":
                openEditGoalModal(target.dataset.id);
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

            case "open-profile":
                openProfileModal();
                break;

            case "open-profile-section":
                renderProfileModalContent(target.dataset.section);
                break;

            case "profile-back":
                renderProfileModalContent("hub");
                break;

            case "request-account-deletion":
                accountDeletionConfirming = true;
                accountDeletionMessage = "";
                if (accountDeletionContainer?.isConnected) {
                    renderAccountDeletionSection(accountDeletionContainer);
                }
                break;

            case "cancel-account-deletion":
                accountDeletionConfirming = false;
                accountDeletionMessage = "";
                if (accountDeletionContainer?.isConnected) {
                    renderAccountDeletionSection(accountDeletionContainer);
                }
                break;

            case "confirm-account-deletion":
                void deleteStayScheduledAccountData();
                break;

            case "export-app-backup":
                exportAppBackup();
                break;

            case "select-app-backup":
                document.querySelector("#profile-backup-file")?.click();
                break;

            case "open-plus":
                window.location.href = "plus.html";
                break;

            case "start-plus-trial":
                startPlusTrial();
                break;

            case "switch-demo-plan":
                setDemoPlan(isPlusUser() ? "free" : "plus");
                break;

            case "select-panda-accessory":
                selectPandaAccessory(target.dataset.accessory);
                break;

            case "set-panda-look": {
                const part = target.dataset.part;
                const value = target.dataset.value;
                if (!part || !value) break;
                const cur = getPandaStudioLook();
                cur[part] = value;
                localStorage.setItem("pandaStudioLook", JSON.stringify(cur));
                saveData();
                const studio = document.querySelector(".profile-panda-studio");
                if (studio) renderPandaStudio(studio);
                if (typeof window.pandaMascot?.updateAppearance === "function") {
                    window.pandaMascot.updateAppearance();
                }
                break;
            }

            case "set-account-mode":
                accountAuthMode = target.dataset.mode === "signup"
                    ? "signup"
                    : "login";
                setAccountAuthMessage("");
                if (accountSyncContainer?.isConnected) {
                    renderAccountSyncSection(accountSyncContainer);
                }
                break;

            case "submit-cloud-auth":
                void submitCloudAuthForm();
                break;

            case "sync-now":
                syncCloudNow();
                break;

            case "cloud-log-out":
                void signOutFromCloud();
                break;

            case "enable-notifications":
                void enableBrowserNotifications();
                break;

            case "send-test-notification":
                void sendTestNotification();
                break;

            case "dismiss-reminder-banner":
                target.closest(".routine-reminder-banner")?.remove();
                break;

            case "replay-app-guide":
                openOnboardingTour();
                break;

            case "open-whats-new":
                openWhatsNewModal();
                break;

            case "onboarding-next":
                moveOnboardingStep(1);
                break;

            case "onboarding-back":
                moveOnboardingStep(-1);
                break;

            case "onboarding-skip":
                finishOnboarding(false);
                break;

            case "select-onboarding-template":
                selectOnboardingTemplate(target.dataset.template);
                break;

            case "complete-onboarding":
                finishOnboarding(true);
                break;

            case "ack-feature-tip":
                acknowledgeFeatureTip(target.dataset.featureId);
                break;

            case "ack-whats-new":
                acknowledgeWhatsNew();
                break;

            case "open-streak-overview":
                openStreakOverviewModal();
                break;

            case "streak-calendar-prev":
                navigateStreakCalendar(target, -1);
                break;

            case "streak-calendar-next":
                navigateStreakCalendar(target, 1);
                break;

            case "select-theme":
                selectAppearanceTheme(target.dataset.theme);
                break;

            case "select-daily-energy":
                saveDailyEnergyCheckIn(target.dataset.energy);
                break;


            case "open-routine-runner":
                openRoutineRunner(
                    target.dataset.id
                );
                break;

            case "routine-run-toggle":
                toggleRoutineRunner();
                break;

            case "routine-run-previous":
                moveToPreviousRoutineTask();
                break;

            case "routine-run-skip":
                skipRoutineTask();
                break;

            case "routine-run-end":
                endRoutineRunner();
                break;
        }
    });


    /* ESC = CLOSE MODAL */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            if (document.querySelector(".routine-actions-menu:not([hidden])")) {
                closeRoutineMenus();
            } else if (document.querySelector(".routine-runner-overlay")) {
                endRoutineRunner();
            } else {
                closeModal();
            }
        }

    });

    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) {
            checkNewDay();
            updateRoutineRunner();
            renderHomeProfile();
            renderDailyCheckIn();
            renderHomeStreak();
            renderHomeSchedule();
            updateProgressStats();
        }
    });

    if (document.querySelector(".home-top-bar")) {
        window.setInterval(() => {
            checkNewDay();
            renderHomeProfile();
            renderDailyCheckIn();
            renderHomeStreak();
            renderHomeSchedule();
        }, 60 * 1000);
    }

    window.addEventListener("storage", event => {
        if (event.key !== STORAGE_KEY || !event.newValue) {
            return;
        }

        try {
            const saved = JSON.parse(event.newValue);
            const savedProfile =
                saved.profile && typeof saved.profile === "object"
                    ? saved.profile
                    : {};

            if (Array.isArray(saved.routines)) {
                appData.routines = saved.routines.map(routine => ({
                    ...routine,
                    days: normalizeRoutineDays(routine?.days),
                    reminderEnabled: routine?.reminderEnabled === true,
                    reminderTime: isValidReminderTime(routine?.reminderTime)
                        ? routine.reminderTime
                        : "",
                    transitionBreakMinutes: normalizeTransitionBreakMinutes(
                        routine?.transitionBreakMinutes
                    )
                }));
            }

            if (Array.isArray(saved.goals)) {
                appData.goals = saved.goals
                    .map(normalizeGoal)
                    .filter(Boolean);
            }

            if (Array.isArray(saved.focusSessions)) {
                appData.focusSessions = saved.focusSessions;
            }

            appData.history =
                saved.history &&
                typeof saved.history === "object" &&
                !Array.isArray(saved.history)
                    ? saved.history
                    : {};
            appData.dailyEnergyCheckIns =
                normalizeDailyEnergyCheckIns(saved.dailyEnergyCheckIns);
            appData.activityDates = normalizeActivityDates(
                saved,
                appData.dailyEnergyCheckIns
            );
            appData.streakFreezeUses =
                normalizeStreakFreezeUses(saved.streakFreezeUses);
            appData.streakFreezeBalance = normalizeFreezeBalance(
                saved.streakFreezeBalance
            );
            appData.streakFreezeRewards = normalizeFreezeRewardKeys(
                saved.streakFreezeRewards
            );
            appData.plusMonthlyFreezeGrants = normalizeFreezeMonthKeys(
                saved.plusMonthlyFreezeGrants
            );
            appData.streakFreezeNotice = normalizeFreezeNotice(
                saved.streakFreezeNotice
            );
            appData.notifications = normalizeNotificationSettings(
                saved.notifications
            );

            if (saved.stats && typeof saved.stats === "object") {
                appData.stats = {
                    ...DEFAULT_DATA.stats,
                    ...saved.stats
                };
            }

            appData.profile = normalizeProfile(savedProfile);
            appData.focus = normalizeFocusSettings(saved.focus);
            const savedTheme = APPEARANCE_THEMES.find(
                theme => theme.id === saved.theme
            );
            if (savedTheme?.plusOnly && !isPlusUser()) {
                appData.profile.plusTheme = savedTheme.id;
            }
            appData.theme = savedTheme &&
                (!savedTheme.plusOnly || isPlusUser())
                ? savedTheme.id
                : DEFAULT_THEME_ID;
            expirePlusTrialIfNeeded();
            ensureMonthlyPlusFreezeBonus();
            applyFreePlanRestrictions();

            applySavedAppearance();
            renderHomeProfile();
            renderDailyCheckIn();
            renderHomeGoals();
            renderHomeFocusSummary();
            renderHomeStreak();
            renderHomeSchedule();
            renderRoutinesPage();
            renderGoalsPage();
            renderFocusPage();
            updateFocusProgress();
            updateProgressStats();
            updateThemeSelection();
            updateNotificationPermissionStatus();
        } catch (error) {
            console.error("Could not sync Stay Scheduled settings:", error);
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

    if (!wasCompleted && task.completed) {
        recordActiveDate();
        appData.bambooCoins += 5;
        appData.bambooCoinsEarnedToday += 5;
        if (typeof window.pandaMascot?.showPopup === "function") {
            window.pandaMascot.showPopup("Bamboo Coins +5!", "Nice work on that task.");
        }
    }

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

    if (appData.routineRun?.routineId === id) {
        clearInterval(routineRunInterval);
        routineRunInterval = null;
        appData.routineRun = null;
        document.querySelector(".routine-runner-overlay")?.remove();
    }

    appData.routines =
        appData.routines.filter(
            item => item.id !== id
        );

    updateTodayHistory();
    saveData();
    renderAll();
}


function duplicateRoutine(id) {
    if (!isPlusUser()) {
        openPlusLimitDialog(
            "Routine duplication is a Plus feature",
            "Switch to Plus to duplicate routines and create unlimited routines."
        );
        return;
    }

    const source = appData.routines.find(item => item.id === id);
    if (!source) {
        return;
    }

    const duplicate = {
        ...source,
        id: generateId("routine"),
        name: `Copy of ${source.name}`,
        tasks: source.tasks.map(task => ({
            ...task,
            id: generateId("task"),
            completed: false
        })),
        createdAt: new Date().toISOString(),
        updatedAt: null
    };

    delete duplicate.updatedAt;
    appData.routines.push(duplicate);
    saveData();
    renderAll();
    showToast("Routine duplicated.");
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
   ROUTINE RUNNER
========================================================= */

function openRoutineRunner(id) {
    const routine = appData.routines.find(item => item.id === id);

    if (!routine) {
        return;
    }

    if (!routine.tasks.length) {
        showToast("Add a task before starting this routine.");
        return;
    }

    const existingRun = appData.routineRun;

    if (
        existingRun &&
        existingRun.routineId !== id &&
        existingRun.status !== "completed"
    ) {
        showToast("End the active routine before opening another.");
        return;
    }

    const firstIncompleteStep = findNextIncompleteRoutineStep(routine);

    if (
        !existingRun ||
        existingRun.routineId !== id ||
        (
            existingRun.status === "completed" &&
            firstIncompleteStep !== -1
        )
    ) {
        const isComplete = firstIncompleteStep === -1;
        const stepIndex = isComplete
            ? routine.tasks.length - 1
            : firstIncompleteStep;

        appData.routineRun = {
            routineId: id,
            stepIndex,
            phase: "task",
            remainingMs: isComplete
                ? 0
                : getRoutineTaskDurationMs(routine.tasks[stepIndex]),
            startedAt: null,
            status: isComplete ? "completed" : "ready",
            completedAt: isComplete ? new Date().toISOString() : null
        };
    }

    saveData();
    renderRoutineRunner();

    if (appData.routineRun.status === "running") {
        startRoutineRunnerClock();
    }
}


function findNextIncompleteRoutineStep(routine, fromIndex = 0) {
    return routine.tasks.findIndex(
        (task, index) => index >= fromIndex && !task.completed
    );
}


function formatRoutineRunnerTime(milliseconds) {
    const totalSeconds = Math.ceil(Math.max(0, milliseconds) / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return hours > 0
        ? `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
        : `${String(Math.floor(totalSeconds / 60)).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}


function setupRoutineRunner() {
    const run = appData.routineRun;

    if (!run) {
        return;
    }

    const routine = appData.routines.find(
        item => item.id === run.routineId
    );

    if (!routine || !routine.tasks.length) {
        appData.routineRun = null;
        saveData();
        return;
    }

    if (
        run.phase === "break" &&
        (!isPlusUser() || !routine.transitionBreakMinutes)
    ) {
        run.phase = "task";
        run.status = run.status === "running" ? "paused" : run.status;
        run.startedAt = null;
        run.remainingMs = getRoutineTaskDurationMs(
            routine.tasks[run.stepIndex] || routine.tasks[0]
        );
    } else if (run.phase !== "break") {
        run.phase = "task";
    }

    const firstIncompleteStep = findNextIncompleteRoutineStep(routine);

    if (run.status === "completed" && firstIncompleteStep !== -1) {
        run.status = "ready";
        run.stepIndex = firstIncompleteStep;
        run.remainingMs = getRoutineTaskDurationMs(
            routine.tasks[firstIncompleteStep]
        );
        run.startedAt = null;
        run.completedAt = null;
    } else if (firstIncompleteStep === -1) {
        run.status = "completed";
        run.stepIndex = routine.tasks.length - 1;
        run.remainingMs = 0;
        run.startedAt = null;
    } else {
        const storedIndex = Number(run.stepIndex);
        const indexIsValid =
            Number.isInteger(storedIndex) &&
            storedIndex >= 0 &&
            storedIndex < routine.tasks.length &&
            !routine.tasks[storedIndex].completed;

        if (!indexIsValid) {
            run.stepIndex = firstIncompleteStep;
            run.remainingMs = getRoutineTaskDurationMs(
                routine.tasks[firstIncompleteStep]
            );
            run.startedAt = null;

            if (run.status === "running") {
                run.status = "paused";
            }
        }

        if (!["ready", "running", "paused"].includes(run.status)) {
            run.status = "ready";
        }

        const remainingMs = Number(run.remainingMs);

        if (
            !Number.isFinite(remainingMs) ||
            remainingMs < 0 ||
            (remainingMs === 0 && run.status !== "running")
        ) {
            run.remainingMs = getRoutineTaskDurationMs(
                routine.tasks[run.stepIndex]
            );
        }

        if (
            run.status === "running" &&
            !Number.isFinite(Number(run.startedAt))
        ) {
            run.startedAt = Date.now();
        }
    }

    saveData();
    renderRoutineRunner();

    if (run.status === "running") {
        startRoutineRunnerClock();
    }

}


function renderRoutineRunner() {
    document.querySelector(".routine-runner-overlay")?.remove();

    const run = appData.routineRun;

    if (!run) {
        return;
    }

    const routine = appData.routines.find(
        item => item.id === run.routineId
    );

    if (!routine || !routine.tasks.length) {
        appData.routineRun = null;
        saveData();
        return;
    }

    const isComplete = run.status === "completed";
    const isTransitionBreak = run.phase === "break" &&
        isPlusUser() &&
        routine.transitionBreakMinutes > 0;
    const stepIndex = Math.min(
        Math.max(0, Number(run.stepIndex) || 0),
        routine.tasks.length - 1
    );
    const currentTask = routine.tasks[stepIndex];
    const nextStepIndex = isTransitionBreak
        ? stepIndex
        : findNextIncompleteRoutineStep(routine, stepIndex + 1);
    const nextTask = nextStepIndex === -1
        ? null
        : routine.tasks[nextStepIndex];

    const overlay = createElement("div", "routine-runner-overlay");
    const runner = createElement("section", "routine-runner");
    runner.setAttribute("role", "dialog");
    runner.setAttribute("aria-modal", "true");
    runner.setAttribute("aria-labelledby", "routine-runner-title");

    const header = createElement("header", "routine-runner-header");
    const eyebrow = createElement(
        "span",
        "routine-runner-eyebrow",
        isComplete
            ? "ROUTINE COMPLETE"
            : isTransitionBreak
                ? "TRANSITION BREAK"
                : "ROUTINE RUNNER"
    );
    const title = createElement(
        "h1",
        "routine-runner-title",
        routine.name
    );

    header.appendChild(eyebrow);
    header.appendChild(title);

    const stepLabel = createElement(
        "p",
        "routine-runner-step",
        isTransitionBreak
            ? `Break before step ${stepIndex + 1} of ${routine.tasks.length}`
            : `Step ${stepIndex + 1} of ${routine.tasks.length}`
    );

    const progressTrack = createElement(
        "div",
        "routine-runner-progress-track"
    );
    progressTrack.setAttribute("aria-hidden", "true");

    const progressFill = createElement(
        "div",
        "routine-runner-progress-fill"
    );
    progressFill.dataset.runnerProgress = "";
    progressFill.style.width = isComplete
        ? "100%"
        : `${((stepIndex + (isTransitionBreak ? 0 : 1)) / routine.tasks.length) * 100}%`;
    progressTrack.appendChild(progressFill);

    const activity = createElement(
        "div",
        "routine-runner-activity"
    );
    const activityLabel = createElement(
        "span",
        "routine-runner-label",
        isComplete
            ? "STATUS"
            : isTransitionBreak
                ? "SHORT BREAK"
                : "CURRENT ACTIVITY"
    );
    const activityName = createElement(
        "h2",
        "routine-runner-activity-name",
        isComplete
            ? "All tasks complete"
            : isTransitionBreak
                ? "Take a short pause"
                : currentTask.name
    );
    const timer = createElement(
        "div",
        "routine-runner-timer",
        isComplete
            ? "00:00"
            : formatRoutineRunnerTime(
                getRoutineRunRemainingMs(run)
            )
    );
    timer.dataset.routineRunnerTimer = "";
    timer.setAttribute("aria-live", "off");

    activity.appendChild(activityLabel);
    activity.appendChild(activityName);
    activity.appendChild(timer);

    if (isTransitionBreak) {
        activity.appendChild(
            createElement(
                "p",
                "routine-runner-duration",
                `Next: ${currentTask.name}`
            )
        );
    } else if (!isComplete) {
        const duration = Math.round(
            getRoutineTaskDurationMs(currentTask) / 60000
        );
        activity.appendChild(
            createElement(
                "p",
                "routine-runner-duration",
                `${duration} min activity`
            )
        );
    }

    const nextActivity = createElement(
        "div",
        "routine-runner-next"
    );
    nextActivity.appendChild(
        createElement("span", "routine-runner-label", "UP NEXT")
    );
    nextActivity.appendChild(
        createElement(
            "strong",
            "routine-runner-next-name",
            isComplete
                ? "Routine finished"
                : isTransitionBreak
                    ? nextTask?.name || "No next activity"
                    : nextTask?.name || "No next activity"
        )
    );

    const controls = createElement(
        "div",
        "routine-runner-controls"
    );
    const toggle = createElement(
        "button",
        "routine-runner-primary",
        "Start"
    );
    toggle.type = "button";
    toggle.dataset.action = "routine-run-toggle";

    const secondaryControls = createElement(
        "div",
        "routine-runner-secondary-controls"
    );
    const previous = createElement(
        "button",
        "routine-runner-secondary",
        "Previous"
    );
    previous.type = "button";
    previous.dataset.action = "routine-run-previous";
    previous.disabled = isComplete ||
        (!isTransitionBreak && stepIndex === 0);

    const skip = createElement(
        "button",
        "routine-runner-secondary",
        isTransitionBreak ? "Skip break" : "Skip"
    );
    skip.type = "button";
    skip.dataset.action = "routine-run-skip";
    skip.disabled = isComplete || (!isTransitionBreak && !nextTask);

    secondaryControls.appendChild(previous);
    secondaryControls.appendChild(skip);

    const end = createElement(
        "button",
        "routine-runner-end",
        "End Routine"
    );
    end.type = "button";
    end.dataset.action = "routine-run-end";

    controls.appendChild(toggle);
    controls.appendChild(secondaryControls);
    controls.appendChild(end);

    runner.appendChild(header);
    runner.appendChild(stepLabel);
    runner.appendChild(progressTrack);
    runner.appendChild(activity);
    runner.appendChild(nextActivity);
    runner.appendChild(controls);
    overlay.appendChild(runner);
    document.body.appendChild(overlay);

    updateRoutineRunnerDisplay();

    if (!isComplete) {
        toggle.focus();
    }
}


function updateRoutineRunnerDisplay() {
    const run = appData.routineRun;
    const overlay = document.querySelector(".routine-runner-overlay");

    if (!run || !overlay) {
        return;
    }

    const routine = appData.routines.find(
        item => item.id === run.routineId
    );

    if (!routine) {
        return;
    }

    const timer = overlay.querySelector("[data-routine-runner-timer]");
    const toggle = overlay.querySelector(
        '[data-action="routine-run-toggle"]'
    );
    const previous = overlay.querySelector(
        '[data-action="routine-run-previous"]'
    );
    const skip = overlay.querySelector(
        '[data-action="routine-run-skip"]'
    );
    const progress = overlay.querySelector("[data-runner-progress]");
    const stepLabel = overlay.querySelector(".routine-runner-step");
    const isComplete = run.status === "completed";
    const isTransitionBreak = run.phase === "break" &&
        isPlusUser() &&
        routine.transitionBreakMinutes > 0;
    const stepIndex = Math.min(
        Math.max(0, Number(run.stepIndex) || 0),
        routine.tasks.length - 1
    );
    const nextTaskIndex = isTransitionBreak
        ? stepIndex
        : findNextIncompleteRoutineStep(routine, stepIndex + 1);

    if (timer) {
        timer.textContent = isComplete
            ? "00:00"
            : formatRoutineRunnerTime(getRoutineRunRemainingMs(run));
    }

    if (toggle) {
        toggle.textContent = run.status === "running"
            ? "Pause"
            : run.status === "paused"
                ? "Resume"
                : isComplete
                    ? "Routine complete"
                    : "Start";
        toggle.disabled = isComplete;
    }

    if (previous) {
        previous.disabled = isComplete ||
            (!isTransitionBreak && stepIndex === 0);
    }

    if (skip) {
        skip.textContent = isTransitionBreak ? "Skip break" : "Skip";
        skip.disabled = isComplete ||
            (!isTransitionBreak && nextTaskIndex === -1);
    }

    if (progress) {
        progress.style.width = isComplete
            ? "100%"
            : `${((stepIndex + (isTransitionBreak ? 0 : 1)) / routine.tasks.length) * 100}%`;
    }

    if (stepLabel) {
        stepLabel.textContent = isComplete
            ? `${routine.tasks.length} of ${routine.tasks.length} steps complete`
            : isTransitionBreak
                ? `Break before step ${stepIndex + 1} of ${routine.tasks.length}`
                : `Step ${stepIndex + 1} of ${routine.tasks.length}`;
    }
}


function toggleRoutineRunner() {
    const run = appData.routineRun;

    if (!run || run.status === "completed") {
        return;
    }

    if (run.status === "running") {
        pauseRoutineRunner();
    } else {
        startRoutineRunner();
    }
}


function startRoutineRunner() {
    const run = appData.routineRun;

    if (!run || run.status === "completed") {
        return;
    }

    const routine = appData.routines.find(
        item => item.id === run.routineId
    );
    const task = routine?.tasks[run.stepIndex];

    if (!task) {
        endRoutineRunner();
        return;
    }

    const remainingMs = getRoutineRunRemainingMs(run);
    run.remainingMs = remainingMs > 0
        ? remainingMs
        : getRoutineTaskDurationMs(task);
    run.startedAt = Date.now();
    run.status = "running";
    saveData();
    startRoutineRunnerClock();
    updateRoutineRunnerDisplay();
}


function pauseRoutineRunner() {
    const run = appData.routineRun;

    if (!run || run.status !== "running") {
        return;
    }

    const remainingMs = getRoutineRunRemainingMs(run);

    if (remainingMs === 0) {
        updateRoutineRunner();
        return;
    }

    run.remainingMs = remainingMs;
    run.startedAt = null;
    run.status = "paused";
    clearInterval(routineRunInterval);
    routineRunInterval = null;
    saveData();
    updateRoutineRunnerDisplay();
}


function startRoutineRunnerClock() {
    clearInterval(routineRunInterval);
    routineRunInterval = null;

    updateRoutineRunner();

    if (appData.routineRun?.status === "running") {
        routineRunInterval = setInterval(updateRoutineRunner, 250);
    }
}


function updateRoutineRunner() {
    const run = appData.routineRun;

    if (!run || run.status !== "running") {
        return;
    }

    const routine = appData.routines.find(
        item => item.id === run.routineId
    );

    if (!routine) {
        endRoutineRunner();
        return;
    }

    const now = Date.now();
    let changed = false;
    let completed = false;
    let taskCompleted = false;

    while (run.status === "running") {
        if (
            run.phase === "break" &&
            (!isPlusUser() || !routine.transitionBreakMinutes)
        ) {
            run.phase = "task";
            run.remainingMs = getRoutineTaskDurationMs(
                routine.tasks[run.stepIndex]
            );
            run.startedAt = now;
            changed = true;
        }

        if (run.phase === "break") {
            if (getRoutineRunRemainingMs(run, now) > 0) {
                break;
            }

            const breakStartedAt = Number(run.startedAt);
            const breakDeadline = Number.isFinite(breakStartedAt)
                ? breakStartedAt + Number(run.remainingMs)
                : now;
            run.phase = "task";
            run.remainingMs = getRoutineTaskDurationMs(
                routine.tasks[run.stepIndex]
            );
            run.startedAt = breakDeadline;
            changed = true;
            continue;
        }

        const task = routine.tasks[run.stepIndex];

        if (!task) {
            run.status = "completed";
            run.remainingMs = 0;
            run.startedAt = null;
            completed = true;
            changed = true;
            break;
        }

        if (getRoutineRunRemainingMs(run, now) > 0) {
            break;
        }

        const startedAt = Number(run.startedAt);
        const deadline = Number.isFinite(startedAt)
            ? startedAt + Number(run.remainingMs)
            : now;

        task.completed = true;
        taskCompleted = true;
        changed = true;
        if (typeof window.pandaMascot?.triggerCelebration === "function") {
            window.pandaMascot.triggerCelebration();
        }

        const nextStepIndex = findNextIncompleteRoutineStep(
            routine,
            run.stepIndex + 1
        );

        if (nextStepIndex === -1) {
            const firstIncompleteStep =
                findNextIncompleteRoutineStep(routine);

            if (firstIncompleteStep === -1) {
                run.status = "completed";
                run.stepIndex = routine.tasks.length - 1;
                run.remainingMs = 0;
                run.completedAt = new Date(deadline).toISOString();
                completed = true;
            } else {
                run.status = "paused";
                run.stepIndex = firstIncompleteStep;
                run.remainingMs = getRoutineTaskDurationMs(
                    routine.tasks[firstIncompleteStep]
                );
            }

            run.startedAt = null;
            break;
        }

        run.stepIndex = nextStepIndex;
        run.phase = "task";
        const transitionBreakMinutes = isPlusUser()
            ? normalizeTransitionBreakMinutes(
                routine.transitionBreakMinutes
            )
            : 0;
        if (transitionBreakMinutes > 0) {
            run.phase = "break";
            run.remainingMs = transitionBreakMinutes * 60 * 1000;
        } else {
            run.remainingMs = getRoutineTaskDurationMs(
                routine.tasks[nextStepIndex]
            );
        }
        run.startedAt = deadline;
        if (run.phase === "break") {
            break;
        }
    }

    if (changed) {
        if (taskCompleted) {
            recordActiveDate();
        }

        updateTodayHistory();
        renderAll();
        renderRoutineRunner();

        if (completed) {
            clearInterval(routineRunInterval);
            routineRunInterval = null;
            showToast("Routine complete.");
            appData.bambooCoins += 15;
            appData.bambooCoinsEarnedToday += 15;
            if (typeof window.pandaMascot?.showPopup === "function") {
                window.pandaMascot.showPopup("Bamboo Coins +15!", "Routine completed!");
            }
            if (typeof window.pandaMascot?.showPopup === "function") {
                window.pandaMascot.showPopup("Routine complete!", "Every task checked off.");
            }
        }

        return;
    }

    updateRoutineRunnerDisplay();
}


function moveToPreviousRoutineTask() {
    const run = appData.routineRun;

    if (!run || run.status === "completed" || run.stepIndex <= 0) {
        return;
    }

    if (
        run.status === "running" &&
        getRoutineRunRemainingMs(run) === 0
    ) {
        updateRoutineRunner();
        return;
    }

    const routine = appData.routines.find(
        item => item.id === run.routineId
    );

    if (!routine) {
        return;
    }

    const wasRunning = run.status === "running";
    const previousIndex = run.stepIndex - 1;
    const previousTask = routine.tasks[previousIndex];

    previousTask.completed = false;
    run.stepIndex = previousIndex;
    run.phase = "task";
    run.remainingMs = getRoutineTaskDurationMs(previousTask);
    run.startedAt = wasRunning ? Date.now() : null;
    run.status = wasRunning
        ? "running"
        : run.status === "paused"
            ? "paused"
            : "ready";

    updateTodayHistory();
    renderAll();
    renderRoutineRunner();

    if (wasRunning) {
        startRoutineRunnerClock();
    }
}


function skipRoutineTask() {
    const run = appData.routineRun;

    if (!run || run.status === "completed") {
        return;
    }

    if (
        run.status === "running" &&
        getRoutineRunRemainingMs(run) === 0
    ) {
        updateRoutineRunner();
        return;
    }

    const routine = appData.routines.find(
        item => item.id === run.routineId
    );

    if (!routine) {
        return;
    }

    if (run.phase === "break") {
        const wasRunning = run.status === "running";
        const nextTask = routine.tasks[run.stepIndex];
        run.phase = "task";
        run.remainingMs = getRoutineTaskDurationMs(nextTask);
        run.startedAt = wasRunning ? Date.now() : null;
        run.status = wasRunning
            ? "running"
            : run.status === "paused"
                ? "paused"
                : "ready";
        saveData();
        renderRoutineRunner();
        if (wasRunning) {
            startRoutineRunnerClock();
        }
        return;
    }

    const nextStepIndex = findNextIncompleteRoutineStep(
        routine,
        run.stepIndex + 1
    );

    if (nextStepIndex === -1) {
        return;
    }

    const wasRunning = run.status === "running";
    run.stepIndex = nextStepIndex;
    run.phase = "task";
    run.remainingMs = getRoutineTaskDurationMs(
        routine.tasks[nextStepIndex]
    );
    run.startedAt = wasRunning ? Date.now() : null;
    run.status = wasRunning
        ? "running"
        : run.status === "paused"
            ? "paused"
            : "ready";

    saveData();
    renderRoutineRunner();

    if (wasRunning) {
        startRoutineRunnerClock();
    }
}


function endRoutineRunner() {
    clearInterval(routineRunInterval);
    routineRunInterval = null;
    appData.routineRun = null;
    saveData();
    document.querySelector(".routine-runner-overlay")?.remove();
    renderAll();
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
        "icon-progress.png": "progress.html",
        "icon-routines.png": "routines.html",
        "icon-home.png": "index.html",
        "icon-focus.png": "focus.html",
        "icon-goals.png": "goals.html"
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
    renderPlusPage();

    updateNavActiveState();

    if (typeof window.pandaMascot?.updateAppearance === "function") {
        window.pandaMascot.updateAppearance();
    }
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
                filename === "icon-home.png"
            ) {
                item.classList.add("active");
            }

            if (
                path === "routines.html" &&
                filename === "icon-routines.png"
            ) {
                item.classList.add("active");
            }

            if (
                path === "progress.html" &&
                filename === "icon-progress.png"
            ) {
                item.classList.add("active");
            }

            if (
                path === "focus.html" &&
                filename === "icon-focus.png"
            ) {
                item.classList.add("active");
            }

            if (
                path === "goals.html" &&
                filename === "icon-goals.png"
            ) {
                item.classList.add("active");
            }
        });
}


/* =========================================================
   DAILY RESET PREPARATION
========================================================= */

function checkNewDay() {
    const storedDate = isValidDateKey(appData.routineResetDate)
        ? appData.routineResetDate
        : localStorage.getItem("stayScheduledLastDate") || "";
    const currentDate = todayKey();
    const dateChanged = Boolean(storedDate && storedDate !== currentDate);

    if (dateChanged) {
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
    }

    const dateNeedsPersistence = appData.routineResetDate !== currentDate;
    appData.routineResetDate = currentDate;
    localStorage.setItem("stayScheduledLastDate", currentDate);

    if (dateChanged || dateNeedsPersistence) {
        saveData();
    }

    return dateChanged;
}


/* =========================================================
   INITIALIZATION
========================================================= */

function initializeApp() {
    if (document.body.dataset.staticPage === "privacy") {
        applySavedAppearance();
        return;
    }

    expirePlusTrialIfNeeded();
    ensureMonthlyPlusFreezeBonus();
    const restrictionsChanged = applyFreePlanRestrictions();
    if (restrictionsChanged) {
        saveData();
    }
    applySavedAppearance();
    checkNewDay();

    setupGlobalEvents();
    setupNavigation();
    setupMainButtons();
    setupRoutineFilters();
    setupFocusTimer();

    renderAll();
    setupRoutineRunner();
    setupNotificationScheduler();

    if (localStorage.getItem(ONBOARDING_STORAGE_KEY) !== "true") {
        openOnboardingTour();
    } else {
        showWhatsNewIfNeeded();
    }

    void initializeSupabaseAuth();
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