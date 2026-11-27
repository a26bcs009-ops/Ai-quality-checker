
/* =====================================
   AI PROMPT QUALITY CHECKER
   Vanilla JavaScript
===================================== */

// Get HTML elements
const promptInput = document.getElementById("promptInput");
const checkBtn = document.getElementById("checkBtn");
const sampleBtn = document.getElementById("sampleBtn");
const clearBtn = document.getElementById("clearBtn");

const scoreElement = document.getElementById("score");
const ratingElement = document.getElementById("rating");
const progressBar = document.getElementById("progress-bar");
const progressPercent = document.getElementById("progress-percent");

const suggestionsElement = document.getElementById("suggestions");
const errorMessage = document.getElementById("error-message");
const charCount = document.getElementById("char-count");

// Sample prompt for students
const samplePrompt = `ROLE:
Act as a professional computer science teacher.

TASK:
Explain artificial intelligence and its applications.

CONTEXT:
The explanation is for college students who are beginners in AI.

CONSTRAINTS:
Use simple English and limit the explanation to 300 words.
Include suitable real-world examples.

OUTPUT FORMAT:
Present the answer in bullet points with clear headings.`;


/* =====================================
   KEYWORD DETECTION RULES
===================================== */

// Keywords and phrases for each component
const keywords = {

    role: [
        /\brole\b/i,
        /\bact as\b/i,
        /\byou are\b/i,
        /\bacting as\b/i,
        /\bassume the role\b/i,
        /\bserve as\b/i,
        /\bas a professional\b/i,
        /\bas an expert\b/i
    ],

    task: [
        /\btask\b/i,
        /\bexplain\b/i,
        /\bwrite\b/i,
        /\bcreate\b/i,
        /\bdevelop\b/i,
        /\bdesign\b/i,
        /\bsummarize\b/i,
        /\banalyze\b/i,
        /\bdescribe\b/i,
        /\bgenerate\b/i,
        /\bcompare\b/i,
        /\bdiscuss\b/i,
        /\bprepare\b/i,
        /\bcalculate\b/i,
        /\btranslate\b/i
    ],

    context: [
        /\bcontext\b/i,
        /\bbackground\b/i,
        /\bfor college students\b/i,
        /\bfor students\b/i,
        /\bfor beginners\b/i,
        /\btarget audience\b/i,
        /\bsituation\b/i,
        /\bpurpose\b/i,
        /\bscenario\b/i,
        /\bintended audience\b/i,
        /\bwho will use\b/i,
        /\bdesigned for\b/i
    ],

    constraints: [
        /\bconstraints?\b/i,
        /\bmust\b/i,
        /\bshould\b/i,
        /\bdo not\b/i,
        /\bdon't\b/i,
        /\bavoid\b/i,
        /\blimit\b/i,
        /\bless than\b/i,
        /\bmaximum\b/i,
        /\bminimum\b/i,
        /\bno more than\b/i,
        /\bword count\b/i,
        /\bwithin\b/i,
        /\bonly\b/i,
        /\bdeadline\b/i
    ],

    output: [
        /\boutput format\b/i,
        /\boutput\b/i,
        /\bformat\b/i,
        /\bbullet points\b/i,
        /\bnumbered list\b/i,
        /\btable\b/i,
        /\bjson\b/i,
        /\bxml\b/i,
        /\bmarkdown\b/i,
        /\bparagraphs\b/i,
        /\bheadings\b/i,
        /\bstep by step\b/i,
        /\bcode block\b/i,
        /\bpresent your answer\b/i,
        /\bprovide the answer\b/i
    ]

};


/* =====================================
   IMPROVEMENT SUGGESTIONS
===================================== */

const suggestions = {

    role:
        "Add a Role: Tell the AI who it should act as. Example: Act as a professional teacher.",

    task:
        "Add a Task: Clearly explain what you want the AI to do. Example: Explain the basics of artificial intelligence.",

    context:
        "Add Context: Provide background information or identify your target audience. Example: This explanation is for first-year college students.",

    constraints:
        "Add Constraints: Include rules or limitations. Example: Use simple English and limit the answer to 200 words.",

    output:
        "Add Output Format: Specify how you want the answer. Example: Present the answer in bullet points."
};


/* =====================================
   CHECK PROMPT FUNCTION
===================================== */

function checkPrompt() {

    // Get the entered prompt
    const prompt = promptInput.value.trim();

    // Validate empty input
    if (prompt === "") {

        errorMessage.textContent =
            "⚠ Please enter a prompt before checking!";

        return;
    }

    // Clear previous error
    errorMessage.textContent = "";

    // Convert prompt to lowercase for case-insensitive checking
    const lowerPrompt = prompt.toLowerCase();

    let score = 0;

    // Store detected components
    let detected = {};

    // Store missing components
    let missing = [];

    // Check each component
    for (let component in keywords) {

        // Check whether any keyword matches
        const found = keywords[component].some(keyword =>
            keyword.test(lowerPrompt)
        );

        detected[component] = found;

        // Get corresponding HTML element
        const componentElement = document.getElementById(
            component === "output" ? "output" : component
        );

        const statusElement =
            componentElement.querySelector(".status");

        if (found) {

            // Add 20 marks for detected component
            score += 20;

            componentElement.classList.remove("missing");
            componentElement.classList.add("detected");

            // Display green tick
            statusElement.textContent = "✓";

        } else {

            // Store missing component
            missing.push(component);

            componentElement.classList.remove("detected");
            componentElement.classList.add("missing");

            // Display red cross
            statusElement.textContent = "✕";
        }
    }

    // Display total score
    scoreElement.textContent = score;

    // Display rating
    ratingElement.textContent = getRating(score);

    // Update progress bar
    updateProgress(score);

    // Display suggestions
    showSuggestions(missing);

}


/* =====================================
   GET PROMPT RATING
===================================== */

function getRating(score) {

    if (score === 100) {
        return "🌟 Excellent!";
    }

    else if (score === 80) {
        return "👏 Very Good!";
    }

    else if (score === 60) {
        return "👍 Good!";
    }

    else if (score === 40) {
        return "🙂 Average!";
    }

    else {
        return "📘 Needs Improvement!";
    }
}


/* =====================================
   UPDATE PROGRESS BAR
===================================== */

function updateProgress(score) {

    // Set progress bar width
    progressBar.style.width = score + "%";

    // Display percentage
    progressPercent.textContent = score + "%";

}


/* =====================================
   DISPLAY SUGGESTIONS
===================================== */

function showSuggestions(missing) {

    // Clear previous suggestions
    suggestionsElement.innerHTML = "";

    // If all components are detected
    if (missing.length === 0) {

        suggestionsElement.innerHTML = `
            <div class="success-message">
                🎉 Excellent! Your prompt contains all
                five essential components. Keep up the
                good work!
            </div>
        `;

        return;
    }

    // Display suggestions for missing components
    missing.forEach(component => {

        const suggestion = document.createElement("div");

        suggestion.className = "suggestion-item";

        suggestion.textContent =
            "⚠ " + suggestions[component];

        suggestionsElement.appendChild(suggestion);

    });

}


/* =====================================
   LOAD SAMPLE PROMPT
===================================== */

sampleBtn.addEventListener("click", function() {

    // Insert sample prompt into textarea
    promptInput.value = samplePrompt;

    // Update character count
    updateCharacterCount();

    // Clear previous error
    errorMessage.textContent = "";

});


/* =====================================
   CLEAR AND RESET FUNCTION
===================================== */

clearBtn.addEventListener("click", function() {

    // Clear input
    promptInput.value = "";

    // Reset score and rating
    scoreElement.textContent = "0";
    ratingElement.textContent = "Not checked yet";

    // Reset progress bar
    progressBar.style.width = "0%";
    progressPercent.textContent = "0%";

    // Reset component checklist
    const components = document.querySelectorAll(".component");

    components.forEach(component => {

        component.classList.remove("detected", "missing");

        component.querySelector(".status").textContent = "—";

    });

    // Reset suggestions
    suggestionsElement.innerHTML = `
        <p class="suggestion-placeholder">
            Check your prompt to receive improvement suggestions.
        </p>
    `;

    // Clear error
    errorMessage.textContent = "";

    // Reset character count
    updateCharacterCount();

});


/* =====================================
   CHARACTER COUNTER
===================================== */

function updateCharacterCount() {

    const count = promptInput.value.length;

    charCount.textContent = count + " characters";

}

// Update character count whenever user types
promptInput.addEventListener("input", function() {

    updateCharacterCount();

    // Clear old validation error while typing
    errorMessage.textContent = "";

});


/* =====================================
   CHECK BUTTON EVENT
===================================== */

checkBtn.addEventListener("click", checkPrompt);


/* =====================================
   INITIALIZE APPLICATION
===================================== */

// Set initial character count
updateCharacterCount();
