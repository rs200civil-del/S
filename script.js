// Role Definitions
const ROLES = {
    PM: { name: "Project Manager", desc: "You oversee the big picture, managing time, people, and resources." },
    QS: { name: "Quantity Surveyor", desc: "You manage the budget, costs, and financial value of projects." },
    SE: { name: "Structural Engineer", desc: "You ensure the building is safe, strong, and mathematically sound." },
    DA: { name: "Architectural Draftsperson", desc: "You bring visions to life through design, CAD, and visuals." }
};

// Potential Weaknesses per Role (to be displayed if this is the top role)
const ROLE_WEAKNESSES = {
    PM: ["May overlook technical engineering calculations", "Might focus too much on speed over detail", "High stress from managing people conflicts"],
    QS: ["Could be seen as 'pinching pennies'", "Might struggle with abstract design concepts", "Office-focused role, less time outdoors"],
    SE: ["Can get too bogged down in math/physics details", "Might struggle with aesthetic/creative flexibility", "High liability and safety pressure"],
    DA: ["Might prioritize looks over budget or structure", "Can be frustrated by technical limitations", "Sedentary work focused on screens"]
};

// Question Bank
const questions = [
    {
        text: "In a group project, which task do you immediately volunteer for?",
        options: [
            { text: "Organizing the team and setting deadlines", role: "PM", strength: "Natural leadership & organization" },
            { text: "Calculating the costs and budget", role: "QS", strength: "Financial awareness" },
            { text: "Checking the physics and load math", role: "SE", strength: "Mathematical precision" },
            { text: "Creating the drawings and slides", role: "DA", strength: "Visual communication" }
        ]
    },
    {
        text: "Which tool would you rather use for a full day?",
        options: [
            { text: "Microsoft Excel (Spreadsheets)", role: "QS", strength: "Data analysis skills" },
            { text: "AutoCAD / Revit (3D Modeling)", role: "DA", strength: "Digital design proficiency" },
            { text: "Scientific Calculator", role: "SE", strength: "Engineering calculation skills" },
            { text: "Microsoft Project (Gantt Charts)", role: "PM", strength: "Scheduling & planning" }
        ]
    },
    {
        text: "A problem arises on site. How do you handle it?",
        options: [
            { text: "Check if the design can be changed", role: "DA", strength: "Creative problem solving" },
            { text: "Calculate if it's safe to proceed", role: "SE", strength: "Safety-first mindset" },
            { text: "Negotiate a solution between parties", role: "PM", strength: "Conflict resolution" },
            { text: "Check how much it costs to fix", role: "QS", strength: "Cost control" }
        ]
    },
    {
        text: "What concept interests you the most?",
        options: [
            { text: "Gravity, Forces, and Loads", role: "SE", strength: "Interest in physics" },
            { text: "Profit, Loss, and Value", role: "QS", strength: "Commercial acumen" },
            { text: "People, Teams, and Motivation", role: "PM", strength: "People management" },
            { text: "Aesthetics, Space, and Flow", role: "DA", strength: "Design appreciation" }
        ]
    },
    {
        text: "If you could only save one thing on a project, what would it be?",
        options: [
            { text: " The Budget", role: "QS", strength: "Fiscal responsibility" },
            { text: "The Schedule (Time)", role: "PM", strength: "Time management" },
            { text: "The Structural Integrity", role: "SE", strength: "Technical integrity" },
            { text: "The Visual Design", role: "DA", strength: "Artistic vision" }
        ]
    },
    {
        text: "Which school subject did you enjoy most?",
        options: [
            { text: "Business / Economics", role: "QS", strength: "Economic understanding" },
            { text: "Physics / Advanced Math", role: "SE", strength: "Analytical capability" },
            { text: "Art / Graphics", role: "DA", strength: "Creative expression" },
            { text: "Social Studies / Team Sports", role: "PM", strength: "Team dynamics" }
        ]
    },
    {
        text: "You are looking at a skyscraper. What do you think first?",
        options: [
            { text: "How does it stay up?", role: "SE", strength: "Curiosity about mechanics" },
            { text: "How much did that cost?", role: "QS", strength: "Curiosity about value" },
            { text: "Who managed that huge team?", role: "PM", strength: "Appreciation for scale/logistics" },
            { text: "It looks beautiful/ugly.", role: "DA", strength: "Aesthetic critique" }
        ]
    },
    {
        text: "Your team is arguing. What do you do?",
        options: [
            { text: "Listen to everyone and make a decision", role: "PM", strength: "Decisiveness" },
            { text: "Analyze the facts/numbers to see who is right", role: "QS", strength: "Objective analysis" },
            { text: "Ignore the noise, focus on the technical error", role: "SE", strength: "Focus on facts" },
            { text: "Sketch a new idea to bypass the argument", role: "DA", strength: "Visual mediation" }
        ]
    },
    {
        text: "Which phrase best describes you?",
        options: [
            { text: "The Leader", role: "PM", strength: "Leadership identity" },
            { text: "The Accountant", role: "QS", strength: "Financial identity" },
            { text: "The Scientist", role: "SE", strength: "Scientific identity" },
            { text: "The Artist", role: "DA", strength: "Artistic identity" }
        ]
    },
    {
        text: "What is your preferred output?",
        options: [
            { text: "A set of detailed blueprints", role: "DA", strength: "Drafting skills" },
            { text: "A completed project schedule", role: "PM", strength: "Organizational skills" },
            { text: "A bill of quantities (cost list)", role: "QS", strength: "Detailed listing skills" },
            { text: "A structural calculation report", role: "SE", strength: "Calculation skills" }
        ]
    },
    {
        text: "How do you handle risk?",
        options: [
            { text: "I calculate safety margins", role: "SE", strength: "Risk mitigation" },
            { text: "I budget for contingencies", role: "QS", strength: "Financial planning" },
            { text: "I plan for delays", role: "PM", strength: "Strategic planning" },
            { text: "I design around it", role: "DA", strength: "Adaptive design" }
        ]
    },
    {
        text: "What software sounds most fun?",
        options: [
            { text: "Primavera / MS Project", role: "PM", strength: "Project management software skills" },
            { text: "CostX / Cubit", role: "QS", strength: "Estimating software skills" },
            { text: "SketchUp / Rhino", role: "DA", strength: "Modelling software skills" },
            { text: "SpaceGass / Etabs", role: "SE", strength: "Analysis software skills" }
        ]
    },
    {
        text: "On a construction site, where are you found?",
        options: [
            { text: "In the site office with the client", role: "PM", strength: "Client facing" },
            { text: "Checking the steel reinforcement", role: "SE", strength: "Inspection skills" },
            { text: "Measuring materials in the yard", role: "QS", strength: "Quantification skills" },
            { text: "Visualizing the final finish in a room", role: "DA", strength: "Visualisation" }
        ]
    },
    {
        text: "What drives you crazy?",
        options: [
            { text: "Wasted money", role: "QS", strength: "Efficiency focus" },
            { text: "Bad communication", role: "PM", strength: "Communication focus" },
            { text: "Things that don't align/fit", role: "DA", strength: "Perfectionism" },
            { text: "Unsafe structures", role: "SE", strength: "Safety focus" }
        ]
    },
    {
        text: "Pick a hobby:",
        options: [
            { text: "Lego / Mechanics", role: "SE", strength: "Mechanical aptitude" },
            { text: "Painting / Photography", role: "DA", strength: "Creative eye" },
            { text: "Strategy Games / Chess", role: "QS", strength: "Strategic thinking" },
            { text: "Team Sports Captain", role: "PM", strength: "Team leadership" }
        ]
    },
    {
        text: "What is the most important document?",
        options: [
            { text: "The Contract", role: "PM", strength: "Legal/Contract awareness" },
            { text: "The Invoice", role: "QS", strength: "Commercial awareness" },
            { text: "The Building Code", role: "SE", strength: "Regulatory compliance" },
            { text: "The Floor Plan", role: "DA", strength: "Spatial awareness" }
        ]
    },
    {
        text: "How do you view money?",
        options: [
            { text: "A tool to get things done", role: "PM", strength: "Resource allocation" },
            { text: "Something to be counted and saved", role: "QS", strength: "Cost consciousness" },
            { text: "Secondary to safety", role: "SE", strength: "Prioritization of safety" },
            { text: "Secondary to beauty", role: "DA", strength: "Prioritization of quality" }
        ]
    },
    {
        text: "Your desk is:",
        options: [
            { text: "Covered in sketches", role: "DA", strength: "Creative workflow" },
            { text: "Covered in calculation pads", role: "SE", strength: "Analytical workflow" },
            { text: "Covered in spreadsheets", role: "QS", strength: "Data workflow" },
            { text: "Covered in sticky notes and phones", role: "PM", strength: "Multitasking ability" }
        ]
    },
    {
        text: "What is your goal?",
        options: [
            { text: "To build the tallest tower", role: "SE", strength: "Ambition for engineering feats" },
            { text: "To build the most profitable tower", role: "QS", strength: "Ambition for financial success" },
            { text: "To build the most iconic tower", role: "DA", strength: "Ambition for recognition" },
            { text: "To finish the tower first", role: "PM", strength: "Ambition for efficiency" }
        ]
    },
    {
        text: "You notice a mistake in the plan. You:",
        options: [
            { text: "Redraw it correctly", role: "DA", strength: "Attention to visual detail" },
            { text: "Calculate the impact", role: "SE", strength: "Impact analysis" },
            { text: "Estimate the cost to fix", role: "QS", strength: "Cost estimation" },
            { text: "Call a meeting to resolve it", role: "PM", strength: "Proactive management" }
        ]
    },
    {
        text: "Which sounds best?",
        options: [
            { text: "Design Manager", role: "DA", strength: "Design leadership" },
            { text: "Commercial Manager", role: "QS", strength: "Commercial leadership" },
            { text: "Construction Manager", role: "PM", strength: "Construction leadership" },
            { text: "Technical Director", role: "SE", strength: "Technical leadership" }
        ]
    },
    {
        text: "When buying a car, you look at:",
        options: [
            { text: "The styling", role: "DA", strength: "Aesthetic preference" },
            { text: "The price and resale value", role: "QS", strength: "Value assessment" },
            { text: "The safety rating and engine", role: "SE", strength: "Performance assessment" },
            { text: "Depending on if it fits the family", role: "PM", strength: "Practicality" }
        ]
    },
    {
        text: "Why do you want to work in construction?",
        options: [
            { text: "To lead teams", role: "PM", strength: "Management aspiration" },
            { text: "To make money", role: "QS", strength: "Financial motivation" },
            { text: "To solve hard problems", role: "SE", strength: "Intellectual challenge" },
            { text: "To create beautiful cities", role: "DA", strength: "Creative legacy" }
        ]
    },
    {
        text: "Group presentation time. You:",
        options: [
            { text: "Do the talking", role: "PM", strength: "Presentation skills" },
            { text: "Made the graphs", role: "QS", strength: "Data presentation" },
            { text: "Checked the facts", role: "SE", strength: "Fact checking" },
            { text: "Designed the slides", role: "DA", strength: "Graphic design" }
        ]
    },
    {
        text: "Final Question: Which word fits you best?",
        options: [
            { text: "Responsible", role: "PM", strength: "High responsibility" },
            { text: "Precise", role: "SE", strength: "High precision" },
            { text: "Thrifty", role: "QS", strength: "Resourcefulness" },
            { text: "Visionary", role: "DA", strength: "Forward thinking" }
        ]
    }
];

// State
let currentQuestionIndex = 0;
let userScores = { PM: 0, QS: 0, SE: 0, DA: 0 };
let userStrengths = [];

// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressBar = document.getElementById('progress-bar');
const questionCount = document.getElementById('question-count');

// Event Listeners
document.getElementById('login-form').addEventListener('submit', handleLogin);
// startBtn.addEventListener('click', startQuiz); // Removed as start button is now after login
document.getElementById('start-btn').addEventListener('click', startQuiz);
document.getElementById('print-btn').addEventListener('click', () => window.print());

// Variables for Student Details
let studentDetails = {};

// Functions
function handleLogin(e) {
    e.preventDefault();
    studentDetails = {
        name: document.getElementById('student-name').value,
        pearson: document.getElementById('pearson-no').value,
        reg: document.getElementById('student-reg').value,
        email: document.getElementById('student-email').value,
        date: new Date().toLocaleDateString()
    };

    const loginScreen = document.getElementById('login-screen');
    loginScreen.classList.remove('active');
    loginScreen.classList.add('hidden');

    setTimeout(() => {
        loginScreen.style.display = 'none';
        welcomeScreen.classList.remove('hidden');
        welcomeScreen.style.display = 'flex';
        setTimeout(() => {
            welcomeScreen.classList.add('active');
        }, 50);
    }, 400);
}

function startQuiz() {
    welcomeScreen.classList.remove('active');
    welcomeScreen.classList.add('hidden');

    // Wait for transition
    setTimeout(() => {
        welcomeScreen.style.display = 'none';
        quizScreen.classList.remove('hidden');
        quizScreen.style.display = 'flex'; // Ensure flex layout
        // Small delay to trigger opacity transition
        setTimeout(() => {
            quizScreen.classList.add('active');
        }, 50);
    }, 500);

    currentQuestionIndex = 0;
    userScores = { PM: 0, QS: 0, SE: 0, DA: 0 };
    userStrengths = [];
    showQuestion();
}

function showQuestion() {
    const q = questions[currentQuestionIndex];
    questionText.textContent = q.text;
    questionCount.textContent = `Question ${currentQuestionIndex + 1}/${questions.length}`;

    // Update Progress Bar
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;

    optionsContainer.innerHTML = '';

    // Shuffle options for randomness so pattern isn't obvious
    const shuffledOptions = [...q.options].sort(() => Math.random() - 0.5);

    shuffledOptions.forEach(opt => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = opt.text;
        btn.addEventListener('click', () => handleAnswer(opt));
        optionsContainer.appendChild(btn);
    });
}

function handleAnswer(selectedOption) {
    // 1. Update Score
    userScores[selectedOption.role]++;

    // 2. Add Strength
    userStrengths.push(selectedOption.strength);

    // 3. Move to next
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    quizScreen.classList.remove('active');
    quizScreen.classList.add('hidden');

    setTimeout(() => {
        quizScreen.style.display = 'none';
        resultScreen.classList.remove('hidden');
        resultScreen.style.display = 'flex';
        setTimeout(() => {
            resultScreen.classList.add('active');
        }, 50);
    }, 500);

    calculateAndDisplayResults();
}

function calculateAndDisplayResults() {
    // Sort roles by score
    const sortedRoles = Object.keys(userScores).sort((a, b) => userScores[b] - userScores[a]);

    const primaryCode = sortedRoles[0];
    const secondaryCode = sortedRoles[1];

    // Primary
    document.getElementById('primary-role').textContent = ROLES[primaryCode].name;
    document.getElementById('primary-desc').textContent = ROLES[primaryCode].desc;

    // Secondary
    document.getElementById('secondary-role').textContent = ROLES[secondaryCode].name;
    document.getElementById('secondary-desc').textContent = ROLES[secondaryCode].desc;

    // SWOT: Strengths
    const uniqueMyStrengths = [...new Set(userStrengths)];
    const displayStrengths = uniqueMyStrengths.sort(() => 0.5 - Math.random()).slice(0, 4);

    const strengthsList = document.getElementById('strengths-list');
    strengthsList.innerHTML = displayStrengths.map(s => `<li>${s}</li>`).join('');

    // SWOT: Weaknesses
    const weaknessesList = document.getElementById('weaknesses-list');
    const roleWeaknesses = ROLE_WEAKNESSES[primaryCode];
    weaknessesList.innerHTML = roleWeaknesses.map(w => `<li>${w}</li>`).join('');

    // Inject Student Details into Report Header
    document.getElementById('display-name').textContent = studentDetails.name;
    document.getElementById('display-pearson').textContent = studentDetails.pearson;
    document.getElementById('display-reg').textContent = studentDetails.reg;
    document.getElementById('display-email').textContent = studentDetails.email;
    document.getElementById('display-date').textContent = studentDetails.date;
}
