// Java Interview Quiz Application - Fixed Version
class QuizApp {
    constructor() {
        this.currentTopic = null;
        this.currentMode = 'study';
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.startTime = null;
        
        this.initializeEventListeners();
        this.showScreen('topic-selection');
    }
    
    initializeEventListeners() {
        // Topic selection
        document.querySelectorAll('.topic-card').forEach(card => {
            card.addEventListener('click', () => this.selectTopic(card.dataset.topic));
        });
        
        // Quiz mode selection  
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', () => this.selectMode(btn.dataset.mode));
        });
        
        // Start quiz button
        document.getElementById('start-quiz').addEventListener('click', () => this.startQuiz());
        
        // Option selection
        document.querySelectorAll('.option').forEach(option => {
            option.addEventListener('click', () => this.selectOption(parseInt(option.dataset.option)));
        });
        
        // Navigation
        document.getElementById('next-question').addEventListener('click', () => this.nextQuestion());
        document.getElementById('prev-question').addEventListener('click', () => this.previousQuestion());
    }
    
    selectTopic(topic) {
        document.querySelectorAll('.topic-card').forEach(card => {
            card.classList.remove('selected');
        });
        
        document.querySelector(`[data-topic="${topic}"]`).classList.add('selected');
        this.currentTopic = topic;
        this.enableStartButton();
    }
    
    selectMode(mode) {
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        document.querySelector(`[data-mode="${mode}"]`).classList.add('active');
        this.currentMode = mode;
        this.enableStartButton();
    }
    
    enableStartButton() {
        const startBtn = document.getElementById('start-quiz');
        if (this.currentTopic && this.currentMode) {
            startBtn.disabled = false;
        }
    }
    
    async startQuiz() {
        try {
            await this.loadQuestions();
            this.initializeQuiz();
            this.showScreen('quiz-screen');
            this.startTime = new Date();
            this.displayQuestion();
        } catch (error) {
            console.error('Failed to start quiz:', error);
            alert('Starting quiz with demo questions...');
            this.questions = this.getDemoQuestions();
            this.initializeQuiz();
            this.showScreen('quiz-screen');
            this.displayQuestion();
        }
    }
    
    async loadQuestions() {
        const demoQuestions = [
            {
                "id": 1,
                "question": "What is the main difference between JDK, JRE, and JVM?",
                "type": "multiple-choice",
                "options": [
                    "JDK contains JRE, JRE contains JVM - JDK is for development, JRE for running programs",
                    "JVM contains JRE, JRE contains JDK - JVM executes bytecode",
                    "All three are the same thing with different names",
                    "JDK and JRE are the same, JVM is different"
                ],
                "correct": 0,
                "explanation": "JDK (Java Development Kit) includes development tools + JRE. JRE (Java Runtime Environment) includes JVM + core libraries to run Java programs. JVM (Java Virtual Machine) is the runtime that executes bytecode.",
                "difficulty": "easy",
                "category": "fundamentals"
            },
            {
                "id": 2,
                "question": "Which statement about Java's platform independence is correct?",
                "type": "multiple-choice",
                "options": [
                    "Java is 100% platform independent including the JVM",
                    "Java bytecode is platform independent, but JVM is platform specific",
                    "Java source code runs directly on any platform",
                    "Only Java applications are platform independent, not the language"
                ],
                "correct": 1,
                "explanation": "Java achieves 'Write Once, Run Anywhere' because Java bytecode (.class files) is platform independent. However, the JVM itself is platform-specific.",
                "difficulty": "easy",
                "category": "fundamentals"
            },
            {
                "id": 3,
                "question": "What happens with this Integer comparison? Integer a = 100; Integer b = 100; System.out.println(a == b);",
                "type": "multiple-choice",
                "options": [
                    "Prints false - creates two different Integer objects",
                    "Prints true - Integer caching for values -128 to 127",
                    "Compilation error - cannot use == with Integer objects",
                    "Prints true - autoboxing always creates same reference"
                ],
                "correct": 1,
                "explanation": "Integer objects are cached for values from -128 to 127 (by default). So Integer.valueOf(100) returns the same cached object, making a == b true.",
                "difficulty": "medium",
                "category": "data-types"
            }
        ];
        
        this.questions = demoQuestions;
    }
    
    initializeQuiz() {
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        
        this.questions.forEach(() => {
            this.userAnswers.push({
                selectedOption: null,
                isCorrect: false,
                timeSpent: 0
            });
        });
        
        this.updateProgressBar();
    }
    
    displayQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        const answer = this.userAnswers[this.currentQuestionIndex];
        
        // Update question content
        document.getElementById('current-question').textContent = question.question;
        document.querySelector('.question-category').textContent = question.category || 'General';
        document.querySelector('.question-difficulty').textContent = '⭐'.repeat(this.getDifficultyStars(question.difficulty));
        
        // Update options
        const options = document.querySelectorAll('.option');
        options.forEach((option, index) => {
            const optionText = option.querySelector('.option-text');
            optionText.textContent = question.options[index] || '';
            
            // Reset option states
            option.classList.remove('selected', 'correct', 'incorrect', 'disabled');
            
            // Show previous selection if exists
            if (answer.selectedOption === index) {
                option.classList.add('selected');
            }
        });
        
        // Handle explanation display
        const explanationContainer = document.querySelector('.explanation-container');
        const shouldShowExplanation = this.currentMode === 'study' && answer.selectedOption !== null;
        
        if (shouldShowExplanation) {
            this.showExplanation(question, answer.selectedOption);
            explanationContainer.style.display = 'block';
        } else {
            explanationContainer.style.display = 'none';
        }
        
        // Update navigation buttons
        document.getElementById('prev-question').disabled = this.currentQuestionIndex === 0;
        const nextBtn = document.getElementById('next-question');
        
        if (this.currentQuestionIndex === this.questions.length - 1) {
            nextBtn.textContent = 'Finish Quiz';
        } else {
            nextBtn.textContent = 'Next →';
        }
        
        this.updateProgressBar();
    }
    
    selectOption(optionIndex) {
        const question = this.questions[this.currentQuestionIndex];
        const answer = this.userAnswers[this.currentQuestionIndex];
        
        // Record the answer
        answer.selectedOption = optionIndex;
        answer.isCorrect = optionIndex === question.correct;
        
        // Update visual feedback
        const options = document.querySelectorAll('.option');
        options.forEach((option, index) => {
            option.classList.remove('selected', 'correct', 'incorrect');
            
            if (index === optionIndex) {
                option.classList.add('selected');
            }
        });
        
        // Show immediate feedback in study mode
        if (this.currentMode === 'study') {
            this.showAnswerFeedback(question, optionIndex);
            this.showExplanation(question, optionIndex);
            document.querySelector('.explanation-container').style.display = 'block';
        }
    }
    
    showAnswerFeedback(question, selectedOption) {
        const options = document.querySelectorAll('.option');
        
        options.forEach((option, index) => {
            if (index === question.correct) {
                option.classList.add('correct');
            } else if (index === selectedOption && index !== question.correct) {
                option.classList.add('incorrect');
            }
            option.classList.add('disabled');
        });
    }
    
    showExplanation(question, selectedOption) {
        const explanationText = document.getElementById('explanation-text');
        explanationText.textContent = question.explanation || 'No explanation available.';
    }
    
    nextQuestion() {
        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
            this.displayQuestion();
        } else {
            this.finishQuiz();
        }
    }
    
    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.displayQuestion();
        }
    }
    
    finishQuiz() {
        const correctAnswers = this.userAnswers.filter(answer => answer.isCorrect).length;
        const totalQuestions = this.questions.length;
        const percentage = Math.round((correctAnswers / totalQuestions) * 100);
        
        // Update results
        document.getElementById('final-score').textContent = `${percentage}%`;
        document.getElementById('correct-count').textContent = correctAnswers;
        document.getElementById('incorrect-count').textContent = totalQuestions - correctAnswers;
        document.getElementById('accuracy-rate').textContent = `${percentage}%`;
        
        // Score message
        const scoreMessage = document.getElementById('score-message');
        if (percentage >= 90) {
            scoreMessage.textContent = 'Outstanding! You have mastered this topic!';
        } else if (percentage >= 80) {
            scoreMessage.textContent = 'Great job! You have a solid understanding!';
        } else if (percentage >= 60) {
            scoreMessage.textContent = 'Good effort! Review the topics you missed.';
        } else {
            scoreMessage.textContent = 'Keep studying! Focus on the fundamentals.';
        }
        
        this.showScreen('results-screen');
    }
    
    updateProgressBar() {
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        document.querySelector('.progress-fill').style.width = `${progress}%`;
        document.querySelector('.progress-text').textContent = 
            `Question ${this.currentQuestionIndex + 1} of ${this.questions.length}`;
    }
    
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        document.getElementById(screenId).classList.add('active');
    }
    
    getDifficultyStars(difficulty) {
        switch(difficulty?.toLowerCase()) {
            case 'easy': return 2;
            case 'medium': return 3; 
            case 'hard': return 5;
            default: return 3;
        }
    }
    
    getDemoQuestions() {
        return [
            {
                "id": "demo1",
                "question": "What is the main difference between JDK, JRE, and JVM?",
                "type": "multiple-choice",
                "options": [
                    "JDK contains JRE, JRE contains JVM - JDK is for development, JRE for running programs",
                    "JVM contains JRE, JRE contains JDK - JVM executes bytecode",
                    "All three are the same thing with different names",
                    "JDK and JRE are the same, JVM is different"
                ],
                "correct": 0,
                "explanation": "JDK (Java Development Kit) includes development tools + JRE. JRE (Java Runtime Environment) includes JVM + core libraries to run Java programs. JVM (Java Virtual Machine) is the runtime that executes bytecode.",
                "difficulty": "easy",
                "category": "fundamentals"
            }
        ];
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.quizApp = new QuizApp();
});