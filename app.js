// ================================
// KIDNEY STONE EDUCATION APP
// Educational Tool - Not for Diagnosis
// ================================

// ================================
// DATA: SYMPTOM CHECKER QUESTIONS
// ================================

const symptomQuestions = [
    {
        groupTitle: "Pain & Timing",
        groupIcon: "⚡",
        questions: [
            {
                id: "pain-location",
                text: "Where is your worst pain right now?",
                type: "single",
                options: [
                    { value: "none", label: "No significant pain" },
                    { value: "flank", label: "Middle or low back on one side (flank)" },
                    { value: "lower-abdomen", label: "Lower abdomen/groin" },
                    { value: "general", label: "General stomach ache" }
                ]
            },
            {
                id: "pain-intensity",
                text: "How would you describe the pain?",
                type: "single",
                options: [
                    { value: "none", label: "No pain" },
                    { value: "mild", label: "Mild ache" },
                    { value: "moderate", label: "Moderate, annoying but tolerable" },
                    { value: "severe", label: "Severe, intense, comes in waves" }
                ]
            },
            {
                id: "pain-onset",
                text: "When did the pain start?",
                type: "single",
                options: [
                    { value: "none", label: "I don't have pain" },
                    { value: "recent", label: "Within the last 24 hours" },
                    { value: "days", label: "1–7 days ago" },
                    { value: "week-plus", label: "More than a week ago" }
                ]
            }
        ]
    },
    {
        groupTitle: "Urinary Changes",
        groupIcon: "💧",
        questions: [
            {
                id: "urinary-symptoms",
                text: "Have you noticed any of the following? (Check all that apply)",
                type: "multi",
                options: [
                    { value: "blood", label: "Blood in urine (pink, red, or brown)" },
                    { value: "cloudy", label: "Cloudy or foul-smelling urine" },
                    { value: "burning", label: "Burning when you pee" },
                    { value: "frequency", label: "Feeling like you must pee often but only pass small amounts" },
                    { value: "none", label: "None of the above" }
                ]
            }
        ]
    },
    {
        groupTitle: "Systemic / Red-Flag Symptoms",
        groupIcon: "🚨",
        questions: [
            {
                id: "systemic-symptoms",
                text: "Do you have any of these right now?",
                type: "multi",
                options: [
                    { value: "fever", label: "Fever or chills" },
                    { value: "nausea", label: "Nausea or vomiting" },
                    { value: "worst-pain", label: "Pain that feels like 'the worst pain of my life'" },
                    { value: "none", label: "None of these" }
                ]
            }
        ]
    },
    {
        groupTitle: "History & Risk Factors",
        groupIcon: "📋",
        questions: [
            {
                id: "personal-history",
                text: "Have you ever been told by a clinician that you had kidney stones?",
                type: "single",
                options: [
                    { value: "yes", label: "Yes" },
                    { value: "no", label: "No" },
                    { value: "unsure", label: "Not sure" }
                ]
            },
            {
                id: "family-history",
                text: "Has a close family member (parent, sibling) had kidney stones?",
                type: "single",
                options: [
                    { value: "yes", label: "Yes" },
                    { value: "no", label: "No" },
                    { value: "unsure", label: "Not sure" }
                ]
            }
        ]
    }
];

// ================================
// DATA: PREVENTION CHECKUP QUESTIONS
// ================================

const preventionQuestions = [
    {
        groupTitle: "Hydration",
        groupIcon: "💦",
        questions: [
            {
                id: "fluid-intake",
                text: "On a typical day, how many 8-oz (250 ml) glasses of fluid do you drink (all fluids, not just water)?",
                type: "single",
                options: [
                    { value: "0-3", label: "0–3 glasses" },
                    { value: "4-5", label: "4–5 glasses" },
                    { value: "6-8", label: "6–8 glasses" },
                    { value: "9+", label: "9+ glasses" }
                ]
            },
            {
                id: "urine-color",
                text: "What color is your urine most of the day?",
                type: "single",
                options: [
                    { value: "dark", label: "Very dark yellow/amber" },
                    { value: "medium", label: "Medium yellow" },
                    { value: "pale", label: "Very pale or nearly clear" }
                ]
            }
        ]
    },
    {
        groupTitle: "Sodium / Salt Intake",
        groupIcon: "🧂",
        questions: [
            {
                id: "processed-food",
                text: "How often do you eat fast food, processed frozen meals, salty snacks, or restaurant meals?",
                type: "single",
                options: [
                    { value: "rarely", label: "Rarely (less than 1x/week)" },
                    { value: "some-days", label: "Some days" },
                    { value: "most-days", label: "Most days" },
                    { value: "daily", label: "Daily or more" }
                ]
            },
            {
                id: "added-salt",
                text: "How often do you add salt at the table or during cooking?",
                type: "single",
                options: [
                    { value: "never", label: "Never" },
                    { value: "sometimes", label: "Sometimes" },
                    { value: "often", label: "Often" },
                    { value: "always", label: "Almost always" }
                ]
            }
        ]
    },
    {
        groupTitle: "Protein Pattern",
        groupIcon: "🥩",
        questions: [
            {
                id: "animal-protein",
                text: "On a typical day, how many meals include animal protein (meat, poultry, fish, eggs)?",
                type: "single",
                options: [
                    { value: "0-1", label: "0–1 meals" },
                    { value: "2", label: "2 meals" },
                    { value: "3+", label: "3+ meals" }
                ]
            },
            {
                id: "plant-protein",
                text: "How often do you eat plant-based proteins such as beans, lentils, tofu, chickpeas?",
                type: "single",
                options: [
                    { value: "rarely", label: "Rarely" },
                    { value: "some-days", label: "Some days" },
                    { value: "most-days", label: "Most days" },
                    { value: "daily", label: "Daily" }
                ]
            }
        ]
    },
    {
        groupTitle: "Calcium / Oxalate Awareness",
        groupIcon: "🥬",
        questions: [
            {
                id: "stone-type",
                text: "Have you ever been told what type of kidney stone you had (if any)?",
                type: "single",
                options: [
                    { value: "calcium-oxalate", label: "Calcium oxalate" },
                    { value: "uric-acid", label: "Uric acid" },
                    { value: "other", label: "Other" },
                    { value: "unsure", label: "Not sure" },
                    { value: "never", label: "Never had stones" }
                ]
            },
            {
                id: "high-oxalate",
                text: "How often do you eat large amounts of foods like spinach, beets, nuts, chocolate, or strong black tea?",
                type: "single",
                options: [
                    { value: "rarely", label: "Rarely" },
                    { value: "sometimes", label: "Sometimes" },
                    { value: "often", label: "Often" },
                    { value: "daily", label: "Almost daily" }
                ]
            }
        ]
    }
];

// ================================
// APP INITIALIZATION
// ================================

document.addEventListener('DOMContentLoaded', () => {
    initializeTabs();
    renderSymptomQuestions();
    renderPreventionQuestions();
    setupEventListeners();
});

// ================================
// TAB NAVIGATION
// ================================

function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            switchTab(targetTab);
        });
    });
}

function switchTab(tabId) {
    // Update button states
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
    
    // Update section visibility
    document.querySelectorAll('.section-card').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(tabId).classList.add('active');
}

// ================================
// RENDER SYMPTOM CHECKER QUESTIONS
// ================================

function renderSymptomQuestions() {
    const form = document.getElementById('symptom-form');
    
    symptomQuestions.forEach(group => {
        const groupDiv = document.createElement('div');
        groupDiv.className = 'question-group';
        
        const groupTitle = document.createElement('h3');
        groupTitle.className = 'question-group-title';
        groupTitle.innerHTML = `${group.groupIcon} ${group.groupTitle}`;
        groupDiv.appendChild(groupTitle);
        
        group.questions.forEach(question => {
            const questionDiv = createQuestionElement(question);
            groupDiv.appendChild(questionDiv);
        });
        
        form.appendChild(groupDiv);
    });
}

// ================================
// RENDER PREVENTION CHECKUP QUESTIONS
// ================================

function renderPreventionQuestions() {
    const form = document.getElementById('prevention-form');
    
    preventionQuestions.forEach(group => {
        const groupDiv = document.createElement('div');
        groupDiv.className = 'question-group';
        
        const groupTitle = document.createElement('h3');
        groupTitle.className = 'question-group-title';
        groupTitle.innerHTML = `${group.groupIcon} ${group.groupTitle}`;
        groupDiv.appendChild(groupTitle);
        
        group.questions.forEach(question => {
            const questionDiv = createQuestionElement(question);
            groupDiv.appendChild(questionDiv);
        });
        
        form.appendChild(groupDiv);
    });
}

// ================================
// CREATE QUESTION ELEMENT
// ================================

function createQuestionElement(question) {
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question-item';
    
    const label = document.createElement('label');
    label.className = 'question-label';
    label.textContent = question.text;
    questionDiv.appendChild(label);
    
    const optionGroup = document.createElement('div');
    optionGroup.className = 'option-group';
    
    question.options.forEach((option, index) => {
        const optionLabel = document.createElement('label');
        optionLabel.className = 'option-label';
        
        const input = document.createElement('input');
        input.type = question.type === 'single' ? 'radio' : 'checkbox';
        input.name = question.id;
        input.value = option.value;
        input.id = `${question.id}-${index}`;
        
        // Handle "none" options for multi-select
        if (question.type === 'multi' && option.value === 'none') {
            input.addEventListener('change', (e) => {
                if (e.target.checked) {
                    // Uncheck all other options in this group
                    const siblings = optionGroup.querySelectorAll('input[type="checkbox"]');
                    siblings.forEach(sibling => {
                        if (sibling !== e.target) sibling.checked = false;
                    });
                }
            });
        } else if (question.type === 'multi') {
            input.addEventListener('change', (e) => {
                // If any other option is checked, uncheck "none"
                const noneCheckbox = optionGroup.querySelector('input[value="none"]');
                if (e.target.checked && noneCheckbox) {
                    noneCheckbox.checked = false;
                }
            });
        }
        
        const labelText = document.createTextNode(option.label);
        
        optionLabel.appendChild(input);
        optionLabel.appendChild(labelText);
        optionGroup.appendChild(optionLabel);
    });
    
    questionDiv.appendChild(optionGroup);
    return questionDiv;
}

// ================================
// EVENT LISTENERS
// ================================

function setupEventListeners() {
    // Symptom Checker
    document.getElementById('symptom-submit').addEventListener('click', handleSymptomSubmit);
    document.getElementById('symptom-reset').addEventListener('click', handleSymptomReset);
    
    // Prevention Checkup
    document.getElementById('prevention-submit').addEventListener('click', handlePreventionSubmit);
    document.getElementById('prevention-reset').addEventListener('click', handlePreventionReset);
}

// ================================
// SYMPTOM CHECKER: COLLECT ANSWERS
// ================================

function collectSymptomAnswers() {
    const answers = {};
    
    symptomQuestions.forEach(group => {
        group.questions.forEach(question => {
            if (question.type === 'single') {
                const selected = document.querySelector(`input[name="${question.id}"]:checked`);
                answers[question.id] = selected ? selected.value : null;
            } else {
                const selected = document.querySelectorAll(`input[name="${question.id}"]:checked`);
                answers[question.id] = Array.from(selected).map(input => input.value);
            }
        });
    });
    
    return answers;
}

// ================================
// SYMPTOM CHECKER: EVALUATE ANSWERS
// (Non-diagnostic, educational reflection)
// ================================

function evaluateSymptomAnswers(answers) {
    let riskLevel = 'low';
    let riskLabel = '';
    let explanation = '';
    let actionSteps = '';
    
    // Check for emergency-level patterns
    const hasSeverePain = answers['pain-intensity'] === 'severe';
    const hasWorstPain = answers['systemic-symptoms'] && answers['systemic-symptoms'].includes('worst-pain');
    const hasFever = answers['systemic-symptoms'] && answers['systemic-symptoms'].includes('fever');
    const hasNausea = answers['systemic-symptoms'] && answers['systemic-symptoms'].includes('nausea');
    
    // Emergency pattern: severe pain + systemic symptoms
    if ((hasSeverePain || hasWorstPain) && (hasFever || hasNausea)) {
        riskLevel = 'emergency';
        riskLabel = '🚨 Emergency-Level Concern';
        explanation = `
            <p>Your answers include severe pain together with symptoms such as fever, chills, or vomiting. 
            <strong>This combination can be serious and may indicate a condition requiring immediate medical attention.</strong></p>
            
            <p><strong>This tool cannot diagnose you</strong>, but these symptoms warrant urgent evaluation. 
            Conditions that present this way can sometimes lead to complications if not addressed promptly.</p>
        `;
        actionSteps = `
            <div class="action-box">
                <p><strong>Recommended Next Step:</strong></p>
                <p>Seek immediate in-person medical care such as an urgent care clinic or emergency department. 
                Do not rely on this educational tool instead of professional care.</p>
                <p>If symptoms worsen rapidly or you feel extremely unwell, consider calling emergency services.</p>
            </div>
        `;
    }
    // High concern pattern: moderate-severe pain + urinary symptoms
    else if (
        (answers['pain-intensity'] === 'severe' || answers['pain-intensity'] === 'moderate') &&
        (answers['pain-location'] === 'flank' || answers['pain-location'] === 'lower-abdomen') &&
        answers['urinary-symptoms'] && answers['urinary-symptoms'].length > 0 && 
        !answers['urinary-symptoms'].includes('none')
    ) {
        riskLevel = 'high';
        riskLabel = '⚠️ High Concern – Prompt Evaluation Recommended';
        explanation = `
            <p>Your answers include pain in the flank or lower abdomen along with urinary changes such as blood in urine, 
            burning, or urinary frequency. <strong>These symptoms can sometimes be seen with kidney stones or other 
            kidney/urinary problems, but only a healthcare professional can diagnose you.</strong></p>
            
            <p>While not necessarily an immediate emergency (based on what you've told this tool), these symptoms 
            should be evaluated by a clinician, especially if they persist or worsen.</p>
        `;
        actionSteps = `
            <div class="action-box">
                <p><strong>Recommended Next Step:</strong></p>
                <p>Contact a healthcare professional soon—this could be your primary care provider, an urgent care clinic, 
                or a telehealth service. Bring your answers from this tool to help describe your symptoms.</p>
                <p>If symptoms worsen significantly (severe pain, fever, inability to pass urine), seek immediate care.</p>
            </div>
        `;
    }
    // Moderate concern pattern
    else if (
        answers['pain-intensity'] === 'moderate' ||
        (answers['urinary-symptoms'] && answers['urinary-symptoms'].includes('blood')) ||
        hasFever
    ) {
        riskLevel = 'moderate';
        riskLabel = '⚠️ Moderate Concern';
        explanation = `
            <p>Your answers suggest some symptoms that could be related to kidney stones or other urinary tract issues, 
            but <strong>this tool cannot diagnose you or tell you what is causing your symptoms.</strong></p>
            
            <p>Many different conditions can cause similar symptoms. A healthcare professional would need to evaluate you, 
            possibly including a physical exam, urine tests, or imaging, to determine what might be going on.</p>
        `;
        actionSteps = `
            <div class="action-box">
                <p><strong>Recommended Next Step:</strong></p>
                <p>Consider scheduling an appointment with a healthcare provider within the next few days. If symptoms 
                become more severe, don't wait—seek care sooner.</p>
                <p>Keep track of your symptoms (pain location, timing, urinary changes) to discuss with your provider.</p>
            </div>
        `;
    }
    // Lower concern pattern
    else {
        riskLevel = 'low';
        riskLabel = '✓ Lower Concern (But Still Monitor)';
        explanation = `
            <p>Based on your answers, you report milder symptoms or no significant pain and urinary changes at this time. 
            <strong>However, this tool cannot rule out kidney stones or any other condition.</strong></p>
            
            <p>If you are concerned about kidney stones because of your medical history or family history, or if your 
            symptoms change or worsen, it would still be appropriate to speak with a healthcare professional.</p>
        `;
        actionSteps = `
            <div class="action-box">
                <p><strong>Recommended Next Step:</strong></p>
                <p>Continue to monitor your symptoms. If they persist, worsen, or cause you worry, schedule an appointment 
                with a healthcare provider.</p>
                <p>You may also want to review the <strong>Prevention Checkup</strong> section of this tool to learn about 
                lifestyle factors that may influence kidney stone risk.</p>
            </div>
        `;
    }
    
    // Additional context based on history
    let historyNote = '';
    if (answers['personal-history'] === 'yes') {
        historyNote = '<p><em>Note: You indicated you have had kidney stones before. People with a history of kidney stones have a higher chance of developing them again, so staying in touch with your healthcare provider about prevention strategies is especially important.</em></p>';
    }
    
    return {
        riskLevel,
        riskLabel,
        explanation,
        actionSteps,
        historyNote
    };
}

// ================================
// SYMPTOM CHECKER: DISPLAY RESULTS
// ================================

function handleSymptomSubmit() {
    const answers = collectSymptomAnswers();
    
    // Validate that key questions are answered
    if (!answers['pain-intensity'] || !answers['pain-location']) {
        alert('Please answer all questions before submitting.');
        return;
    }
    
    const results = evaluateSymptomAnswers(answers);
    
    const resultsDiv = document.getElementById('symptom-results');
    resultsDiv.innerHTML = `
        <div class="results-header">
            <h3>Your Reflection Results</h3>
            <div class="risk-badge risk-${results.riskLevel}">${results.riskLabel}</div>
        </div>
        
        <div class="results-content">
            ${results.explanation}
            ${results.actionSteps}
            ${results.historyNote}
            
            <div class="disclaimer-small">
                <p><strong>Remember:</strong> This tool is for educational purposes only and does not provide a diagnosis or medical care. 
                Always consult with qualified healthcare professionals for medical concerns.</p>
            </div>
            
            <p class="mt-1"><em>💡 Tip: You may want to save or print these results to discuss with your healthcare provider.</em></p>
        </div>
    `;
    
    resultsDiv.style.display = 'block';
    document.getElementById('symptom-reset').style.display = 'inline-block';
    
    // Scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ================================
// SYMPTOM CHECKER: RESET
// ================================

function handleSymptomReset() {
    document.getElementById('symptom-form').reset();
    document.getElementById('symptom-results').style.display = 'none';
    document.getElementById('symptom-reset').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ================================
// PREVENTION CHECKUP: COLLECT ANSWERS
// ================================

function collectPreventionAnswers() {
    const answers = {};
    
    preventionQuestions.forEach(group => {
        group.questions.forEach(question => {
            if (question.type === 'single') {
                const selected = document.querySelector(`input[name="${question.id}"]:checked`);
                answers[question.id] = selected ? selected.value : null;
            } else {
                const selected = document.querySelectorAll(`input[name="${question.id}"]:checked`);
                answers[question.id] = Array.from(selected).map(input => input.value);
            }
        });
    });
    
    return answers;
}

// ================================
// PREVENTION CHECKUP: EVALUATE ANSWERS
// ================================

function evaluatePreventionAnswers(answers) {
    const results = {
        categories: [],
        overallSummary: []
    };
    
    // === HYDRATION ===
    let hydrationStatus = '';
    let hydrationBadge = '';
    let hydrationExplanation = '';
    let hydrationSuggestions = [];
    
    const fluidIntake = answers['fluid-intake'];
    const urineColor = answers['urine-color'];
    
    if ((fluidIntake === '0-3' || fluidIntake === '4-5') || urineColor === 'dark') {
        hydrationStatus = 'Needs Improvement';
        hydrationBadge = 'badge-needs-improvement';
        hydrationExplanation = 'Low fluid intake and dark urine can increase kidney stone risk by making urine more concentrated.';
        hydrationSuggestions = [
            'Aim to drink enough fluid so that your urine is pale yellow or nearly clear',
            'Spread fluid intake throughout the day rather than drinking large amounts at once',
            'Water is best, but other fluids count too (except sugary sodas)',
            'Increase intake in hot weather or when exercising'
        ];
        results.overallSummary.push('increasing hydration');
    } else if (fluidIntake === '6-8' || urineColor === 'medium') {
        hydrationStatus = 'Reasonable';
        hydrationBadge = 'badge-reasonable';
        hydrationExplanation = 'Your fluid intake appears moderate. Keeping urine dilute helps reduce stone risk.';
        hydrationSuggestions = [
            'Continue drinking throughout the day',
            'Monitor urine color—aim for pale yellow',
            'Consider increasing intake if you exercise heavily or live in a hot climate'
        ];
    } else {
        hydrationStatus = 'Excellent';
        hydrationBadge = 'badge-excellent';
        hydrationExplanation = 'Your fluid intake appears good. Well-diluted urine is one of the most important factors in stone prevention.';
        hydrationSuggestions = [
            'Keep up the good work!',
            'Continue to monitor urine color and adjust as needed'
        ];
    }
    
    results.categories.push({
        title: '💦 Hydration',
        status: hydrationStatus,
        badge: hydrationBadge,
        explanation: hydrationExplanation,
        suggestions: hydrationSuggestions
    });
    
    // === SODIUM ===
    let sodiumStatus = '';
    let sodiumBadge = '';
    let sodiumExplanation = '';
    let sodiumSuggestions = [];
    
    const processedFood = answers['processed-food'];
    const addedSalt = answers['added-salt'];
    
    if (processedFood === 'most-days' || processedFood === 'daily' || addedSalt === 'always' || addedSalt === 'often') {
        sodiumStatus = 'Likely High';
        sodiumBadge = 'badge-high';
        sodiumExplanation = 'High sodium intake can increase calcium in urine, which may raise the risk of calcium-based kidney stones.';
        sodiumSuggestions = [
            'Try cooking more meals at home where you control salt levels',
            'Read nutrition labels and choose lower-sodium options',
            'Flavor foods with herbs, spices, lemon, or vinegar instead of salt',
            'Limit processed and restaurant foods'
        ];
        results.overallSummary.push('reducing sodium intake');
    } else if (processedFood === 'some-days' || addedSalt === 'sometimes') {
        sodiumStatus = 'Moderate';
        sodiumBadge = 'badge-moderate';
        sodiumExplanation = 'Your sodium intake appears moderate. Being mindful of salt can help with stone prevention.';
        sodiumSuggestions = [
            'Continue being mindful of sodium sources',
            'Read labels on packaged foods',
            'Consider reducing salt at the table'
        ];
    } else {
        sodiumStatus = 'Lower';
        sodiumBadge = 'badge-low';
        sodiumExplanation = 'Your sodium intake appears lower, which is generally favorable for kidney stone prevention.';
        sodiumSuggestions = [
            'Keep up your current approach',
            'Continue to cook at home and limit processed foods'
        ];
    }
    
    results.categories.push({
        title: '🧂 Sodium Intake',
        status: sodiumStatus,
        badge: sodiumBadge,
        explanation: sodiumExplanation,
        suggestions: sodiumSuggestions
    });
    
    // === PROTEIN PATTERN ===
    let proteinStatus = '';
    let proteinBadge = '';
    let proteinExplanation = '';
    let proteinSuggestions = [];
    
    const animalProtein = answers['animal-protein'];
    const plantProtein = answers['plant-protein'];
    
    if (animalProtein === '3+' && (plantProtein === 'rarely' || plantProtein === 'some-days')) {
        proteinStatus = 'Heavy Animal Protein';
        proteinBadge = 'badge-moderate';
        proteinExplanation = 'Very high animal protein intake may increase uric acid and calcium in urine, potentially raising stone risk.';
        proteinSuggestions = [
            'Consider incorporating more plant-based proteins (beans, lentils, tofu)',
            'You don\'t need to eliminate animal protein, but balance may help',
            'Speak with a dietitian about protein needs for your situation'
        ];
        results.overallSummary.push('balancing protein sources');
    } else if (animalProtein === '2' || plantProtein === 'most-days' || plantProtein === 'daily') {
        proteinStatus = 'Mixed';
        proteinBadge = 'badge-reasonable';
        proteinExplanation = 'Your protein intake appears balanced between animal and plant sources.';
        proteinSuggestions = [
            'Continue eating a variety of protein sources',
            'Plant proteins can be beneficial for stone prevention'
        ];
    } else {
        proteinStatus = 'More Plant-Based';
        proteinBadge = 'badge-excellent';
        proteinExplanation = 'Your diet appears to emphasize plant-based proteins, which may be favorable for stone prevention.';
        proteinSuggestions = [
            'Keep up your current pattern',
            'Ensure you\'re getting adequate protein overall'
        ];
    }
    
    results.categories.push({
        title: '🥩 Protein Pattern',
        status: proteinStatus,
        badge: proteinBadge,
        explanation: proteinExplanation,
        suggestions: proteinSuggestions
    });
    
    // === OXALATE AWARENESS ===
    let oxalateStatus = '';
    let oxalateBadge = '';
    let oxalateExplanation = '';
    let oxalateSuggestions = [];
    
    const stoneType = answers['stone-type'];
    const highOxalate = answers['high-oxalate'];
    
    if (stoneType === 'calcium-oxalate' && (highOxalate === 'often' || highOxalate === 'daily')) {
        oxalateStatus = 'High-Intake Pattern (With History)';
        oxalateBadge = 'badge-moderate';
        oxalateExplanation = 'You\'ve had calcium oxalate stones and eat high-oxalate foods frequently. For some people, moderating these foods may help.';
        oxalateSuggestions = [
            'Consider moderating (not eliminating) very high-oxalate foods',
            'Eat calcium-rich foods WITH meals containing oxalates (helps bind oxalate)',
            'Don\'t cut out calcium—adequate dietary calcium may actually help prevent stones',
            'Work with a dietitian or your doctor for personalized guidance'
        ];
        results.overallSummary.push('discussing oxalate management with your provider');
    } else if (highOxalate === 'often' || highOxalate === 'daily') {
        oxalateStatus = 'High-Intake Pattern';
        oxalateBadge = 'badge-moderate';
        oxalateExplanation = 'You eat high-oxalate foods frequently. This matters more for certain types of stones.';
        oxalateSuggestions = [
            'If you develop calcium oxalate stones, you may need to moderate these foods',
            'Eating calcium-rich foods with meals can help reduce oxalate absorption',
            'Discuss with a healthcare provider if this becomes relevant to your situation'
        ];
    } else {
        oxalateStatus = 'Moderate or Lower';
        oxalateBadge = 'badge-reasonable';
        oxalateExplanation = 'Your intake of very high-oxalate foods appears moderate.';
        oxalateSuggestions = [
            'Continue your current pattern',
            'If you develop stones, you may need to revisit this with your provider'
        ];
    }
    
    results.categories.push({
        title: '🥬 Oxalate-Related Habits',
        status: oxalateStatus,
        badge: oxalateBadge,
        explanation: oxalateExplanation,
        suggestions: oxalateSuggestions
    });
    
    return results;
}

// ================================
// PREVENTION CHECKUP: DISPLAY RESULTS
// ================================

function handlePreventionSubmit() {
    const answers = collectPreventionAnswers();
    
    // Validate
    if (!answers['fluid-intake'] || !answers['urine-color']) {
        alert('Please answer all questions before submitting.');
        return;
    }
    
    const results = evaluatePreventionAnswers(answers);
    
    let categoriesHTML = '';
    results.categories.forEach(cat => {
        const suggestionsHTML = cat.suggestions.map(s => `<li>${s}</li>`).join('');
        categoriesHTML += `
            <div class="category-result">
                <h4>${cat.title}</h4>
                <div class="category-badge ${cat.badge}">${cat.status}</div>
                <p>${cat.explanation}</p>
                <ul class="suggestions-list">
                    ${suggestionsHTML}
                </ul>
            </div>
        `;
    });
    
    const summaryHTML = results.overallSummary.length > 0
        ? `<p><strong>Areas that might benefit from attention:</strong></p><ul>${results.overallSummary.map(s => `<li>${s}</li>`).join('')}</ul>`
        : `<p>Your current habits appear generally favorable for kidney stone prevention. Keep up the good work!</p>`;
    
    const resultsDiv = document.getElementById('prevention-results');
    resultsDiv.innerHTML = `
        <div class="results-header">
            <h3>Your Lifestyle Reflection</h3>
        </div>
        
        <div class="results-content">
            ${categoriesHTML}
            
            <div class="action-box">
                <strong>Overall Summary</strong>
                ${summaryHTML}
                <p class="mt-1"><strong>Important reminder:</strong> These are general educational suggestions. 
                The exact dietary changes that might help you depend on your stone type (if any), lab results, 
                other health conditions, and medications you take. Always discuss significant dietary changes with 
                your healthcare professional or a registered dietitian.</p>
            </div>
            
            <div class="disclaimer-small">
                <p><strong>Disclaimer:</strong> This prevention checkup provides general education only and is not personalized medical or nutritional advice.</p>
            </div>
        </div>
    `;
    
    resultsDiv.style.display = 'block';
    document.getElementById('prevention-reset').style.display = 'inline-block';
    
    // Scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ================================
// PREVENTION CHECKUP: RESET
// ================================

function handlePreventionReset() {
    document.getElementById('prevention-form').reset();
    document.getElementById('prevention-results').style.display = 'none';
    document.getElementById('prevention-reset').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

