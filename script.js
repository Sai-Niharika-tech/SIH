document.addEventListener('DOMContentLoaded', () => {

    // --- DATA (Simulated Database) ---
    const assessmentQuestions = [
        {
            question: "Which activity do you enjoy the most?",
            options: [
                { text: "Building a model or fixing something mechanical.", type: "Realistic" },
                { text: "Solving a complex puzzle or a math problem.", type: "Investigative" },
                { text: "Creating a piece of art or writing a story.", type: "Artistic" },
                { text: "Leading a group project or organizing an event.", type: "Enterprising" }
            ]
        },
        {
            question: "In a team, you are usually the one who...",
            options: [
                { text: "Offers help and listens to others' problems.", type: "Social" },
                { text: "Keeps things organized and on schedule.", type: "Conventional" },
                { text: "Comes up with new, unconventional ideas.", type: "Artistic" },
                { text: "Analyzes the situation to find the best strategy.", type: "Investigative" }
            ]
        },
        {
            question: "You prefer a work environment that is...",
            options: [
                { text: "Structured, with clear rules and procedures.", type: "Conventional" },
                { text: "Hands-on, where you can work with tools or outdoors.", type: "Realistic" },
                { text: "Collaborative, where you can help and interact with people.", type: "Social" },
                { text: "Competitive and allows you to take charge.", type: "Enterprising" }
            ]
        },
        {
            question: "Which subject sounds most interesting to you?",
            options: [
                { text: "Physics or Biology", type: "Investigative" },
                { text: "Music or Drama", type: "Artistic" },
                { text: "Business or Economics", type: "Enterprising" },
                { text: "Accounting or Data Management", type: "Conventional" }
            ]
        },
        {
            question: "When faced with a problem, your first instinct is to...",
            options: [
                { text: "Take practical, direct action to solve it.", type: "Realistic" },
                { text: "Understand and empathize with the people involved.", type: "Social" },
                { text: "Research and gather all possible information.", type: "Investigative" },
                { text: "Persuade others to adopt your solution.", type: "Enterprising" }
            ]
        }
    ];

    const careers = [
        { name: "Software Engineer", description: "Designs, develops, and maintains software systems.", requiredSkills: ["Logical Thinking", "Problem Solving"], matchTypes: ["Investigative", "Realistic"] },
        { name: "Graphic Designer", description: "Creates visual concepts to communicate ideas.", requiredSkills: ["Creativity", "Attention to Detail"], matchTypes: ["Artistic", "Realistic"] },
        { name: "Marketing Manager", description: "Plans and executes marketing campaigns to promote brands.", requiredSkills: ["Communication", "Leadership"], matchTypes: ["Enterprising", "Social"] },
        { name: "Doctor / Physician", description: "Diagnoses and treats human diseases and injuries.", requiredSkills: ["Empathy", "Analytical Skills"], matchTypes: ["Investigative", "Social"] },
        { name: "Accountant", description: "Inspects financial records and prepares financial reports.", requiredSkills: ["Organization", "Numerical Aptitude"], matchTypes: ["Conventional", "Investigative"] },
        { name: "Civil Engineer", description: "Designs and supervises large construction projects.", requiredSkills: ["Mathematics", "Project Management"], matchTypes: ["Realistic", "Investigative"] },
        { name: "Teacher", description: "Educates students at various levels.", requiredSkills: ["Patience", "Communication"], matchTypes: ["Social", "Artistic"] },
        { name: "Architect", description: "Designs buildings and other physical structures.", requiredSkills: ["Design Skills", "Technical Knowledge"], matchTypes: ["Artistic", "Realistic", "Investigative"] },
    ];

    const colleges = [
        { name: "IIT Bombay", location: "Mumbai", course: "Engineering", type: "Public" },
        { name: "St. Xavier's College", location: "Mumbai", course: "Arts", type: "Private" },
        { name: "SRCC", location: "Delhi", course: "Commerce", type: "Public" },
        { name: "AIIMS", location: "Delhi", course: "Medicine", type: "Public" },
        { name: "BITS Pilani", location: "Hyderabad", course: "Engineering", type: "Private" },
        { name: "NIFT", location: "Hyderabad", course: "Arts", type: "Public" },
        { name: "IIM Bangalore", location: "Bangalore", course: "Commerce", type: "Public" },
        { name: "Christ University", location: "Bangalore", course: "Arts", type: "Private" }
    ];


    // --- STATE MANAGEMENT ---
    let currentQuestionIndex = 0;
    let userAnswers = {};

    // --- DOM SELECTORS ---
    const pages = document.querySelectorAll('.page');
    const navLinks = document.querySelectorAll('.nav-link');
    const startAssessmentBtn = document.getElementById('start-assessment-btn');
    const questionTextEl = document.getElementById('question-text');
    const optionsContainerEl = document.getElementById('options-container');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    const recommendationsContainer = document.getElementById('recommendations-container');
    const collegeFilterForm = document.getElementById('college-filter-form');
    const collegesContainer = document.getElementById('colleges-container');
    const restartAssessmentBtn = document.getElementById('restart-assessment-btn');

    // --- ROUTING / PAGE NAVIGATION ---
    function showPage(pageId) {
        pages.forEach(page => {
            page.classList.remove('active');
            if (page.id === pageId) {
                page.classList.add('active');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.hash === `#${pageId}`) {
                link.classList.add('active');
            }
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = e.target.hash.substring(1);
            showPage(pageId);
        });
    });

    startAssessmentBtn.addEventListener('click', () => showPage('assessment'));
    restartAssessmentBtn.addEventListener('click', () => {
        resetAssessment();
        showPage('assessment');
    });

    // --- ASSESSMENT LOGIC ---
    function resetAssessment() {
        currentQuestionIndex = 0;
        userAnswers = {};
        renderQuestion();
    }

    function renderQuestion() {
        const questionData = assessmentQuestions[currentQuestionIndex];
        questionTextEl.textContent = questionData.question;
        optionsContainerEl.innerHTML = '';

        questionData.options.forEach((option, index) => {
            const optionId = `q${currentQuestionIndex}o${index}`;
            const isChecked = userAnswers[currentQuestionIndex] === option.type ? 'checked' : '';

            optionsContainerEl.innerHTML += `
                <label for="${optionId}" class="option">
                    <input type="radio" id="${optionId}" name="question${currentQuestionIndex}" value="${option.type}" ${isChecked}>
                    ${option.text}
                </label>
            `;
        });
        
        // Add event listeners to newly created radio buttons
        document.querySelectorAll(`input[name="question${currentQuestionIndex}"]`).forEach(input => {
            input.addEventListener('change', (e) => {
                userAnswers[currentQuestionIndex] = e.target.value;
            });
        });

        updateNavButtons();
    }

    function updateNavButtons() {
        prevBtn.classList.toggle('hidden', currentQuestionIndex === 0);
        nextBtn.classList.toggle('hidden', currentQuestionIndex === assessmentQuestions.length - 1);
        submitBtn.classList.toggle('hidden', currentQuestionIndex !== assessmentQuestions.length - 1);
    }

    nextBtn.addEventListener('click', () => {
        if (currentQuestionIndex < assessmentQuestions.length - 1) {
            currentQuestionIndex++;
            renderQuestion();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            renderQuestion();
        }
    });

    submitBtn.addEventListener('click', () => {
        if (Object.keys(userAnswers).length !== assessmentQuestions.length) {
            alert("Please answer all questions before submitting.");
            return;
        }
        calculateAndShowResults();
    });

    // --- CAREER MATCHING ENGINE ---
    function calculateAndShowResults() {
        const scores = { "Realistic": 0, "Investigative": 0, "Artistic": 0, "Social": 0, "Enterprising": 0, "Conventional": 0 };
        for (const key in userAnswers) {
            scores[userAnswers[key]]++;
        }

        const careerMatches = careers.map(career => {
            let matchScore = 0;
            career.matchTypes.forEach(type => {
                if (scores[type] > 0) {
                    matchScore += scores[type];
                }
            });
            // Normalize score to a percentage
            const percentage = Math.min(100, Math.round((matchScore / career.matchTypes.length) * 100));
            return { ...career, percentage };
        });

        careerMatches.sort((a, b) => b.percentage - a.percentage);
        displayRecommendations(careerMatches.slice(0, 3));
        showPage('recommendations');
    }

    function displayRecommendations(recommendedCareers) {
        recommendationsContainer.innerHTML = '';
        if (recommendedCareers.length === 0) {
            recommendationsContainer.innerHTML = '<p>No recommendations found. Try the assessment again!</p>';
            return;
        }
        recommendedCareers.forEach(career => {
            const skillsHtml = career.requiredSkills.map(skill => `<li>${skill}</li>`).join('');
            recommendationsContainer.innerHTML += `
                <div class="result-card">
                    <h3>${career.name}</h3>
                    <p class="match-score">${career.percentage}% Match</p>
                    <p>${career.description}</p>
                    <h4>Required Skills:</h4>
                    <ul>${skillsHtml}</ul>
                </div>
            `;
        });
    }

    // --- COLLEGE DISCOVERY ---
    collegeFilterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const location = document.getElementById('location').value.toLowerCase().trim();
        const course = document.getElementById('course').value;
        const collegeType = document.getElementById('college-type').value;

        const filteredColleges = colleges.filter(college => {
            const locationMatch = !location || college.location.toLowerCase().includes(location);
            const courseMatch = !course || college.course === course;
            const typeMatch = !collegeType || college.type === collegeType;
            return locationMatch && courseMatch && typeMatch;
        });

        displayColleges(filteredColleges);
    });

    function displayColleges(filteredColleges) {
        collegesContainer.innerHTML = '';
        if (filteredColleges.length === 0) {
            collegesContainer.innerHTML = '<p>No colleges found matching your criteria. Try a broader search.</p>';
            return;
        }
        filteredColleges.forEach(college => {
            collegesContainer.innerHTML += `
                <div class="result-card">
                    <h3>${college.name}</h3>
                    <p><strong>Location:</strong> ${college.location}</p>
                    <p><strong>Primary Course:</strong> ${college.course}</p>
                    <p><strong>Type:</strong> ${college.type}</p>
                </div>
            `;
        });
    }

    submitBtn.addEventListener('click', () => {
    if (Object.keys(userAnswers).length !== assessmentQuestions.length) {
        alert("Please answer all questions before submitting.");
        return;
    }

    const answers = Object.values(userAnswers);

    fetch("http://127.0.0.1:5000/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: answers })
    })
    .then(res => res.json())
    .then(data => {
        recommendationsContainer.innerHTML = `
            <div class="result-card">
                <h3>Recommended Career: ${data.recommended_career}</h3>
                <p>This recommendation was generated using an AI model.</p>
            </div>
        `;
        showPage('recommendations');
    });
});


    // --- INITIALIZATION ---
    function initialize() {
        showPage('home'); // Show home page on load
        renderQuestion(); // Prepare the first question
        displayColleges(colleges); // Show all colleges initially
    }



    initialize();
});