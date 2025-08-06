class RockPaperScissors {
    constructor() {
        this.playerScore = 0;
        this.computerScore = 0;
        this.choices = {
            rock: { emoji: '🪨', name: 'Rock' },
            paper: { emoji: '📄', name: 'Paper' },
            scissors: { emoji: '✂️', name: 'Scissors' }
        };
        
        this.initializeGame();
    }

    initializeGame() {
        // Get DOM elements
        this.playerScoreEl = document.getElementById('player-score');
        this.computerScoreEl = document.getElementById('computer-score');
        this.playerChoiceDisplay = document.getElementById('player-choice-display');
        this.computerChoiceDisplay = document.getElementById('computer-choice-display');
        this.resultMessage = document.getElementById('result-message');
        this.choiceButtons = document.querySelectorAll('.choice-btn');
        this.resetButton = document.getElementById('reset-btn');

        // Add event listeners
        this.choiceButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const choice = e.currentTarget.dataset.choice;
                this.playRound(choice);
            });
        });

        this.resetButton.addEventListener('click', () => {
            this.resetGame();
        });
    }

    playRound(playerChoice) {
        // Disable buttons temporarily
        this.toggleButtons(false);

        // Generate computer choice
        const computerChoice = this.getComputerChoice();

        // Update displays with animation
        this.updateChoiceDisplays(playerChoice, computerChoice);

        // Determine winner after animation
        setTimeout(() => {
            const result = this.determineWinner(playerChoice, computerChoice);
            this.updateScore(result);
            this.displayResult(result, playerChoice, computerChoice);
            this.toggleButtons(true);
        }, 800);
    }

    getComputerChoice() {
        const choices = Object.keys(this.choices);
        const randomIndex = Math.floor(Math.random() * choices.length);
        return choices[randomIndex];
    }

    updateChoiceDisplays(playerChoice, computerChoice) {
        // Add animation class
        this.playerChoiceDisplay.classList.add('animate');
        this.computerChoiceDisplay.classList.add('animate');

        // Update player choice immediately
        this.playerChoiceDisplay.textContent = this.choices[playerChoice].emoji;

        // Animate computer choice selection
        let animationCount = 0;
        const animationInterval = setInterval(() => {
            const randomChoice = this.getComputerChoice();
            this.computerChoiceDisplay.textContent = this.choices[randomChoice].emoji;
            animationCount++;

            if (animationCount >= 8) {
                clearInterval(animationInterval);
                this.computerChoiceDisplay.textContent = this.choices[computerChoice].emoji;
                
                // Remove animation class
                setTimeout(() => {
                    this.playerChoiceDisplay.classList.remove('animate');
                    this.computerChoiceDisplay.classList.remove('animate');
                }, 200);
            }
        }, 100);
    }

    determineWinner(playerChoice, computerChoice) {
        if (playerChoice === computerChoice) {
            return 'draw';
        }

        const winConditions = {
            rock: 'scissors',
            paper: 'rock',
            scissors: 'paper'
        };

        return winConditions[playerChoice] === computerChoice ? 'win' : 'lose';
    }

    updateScore(result) {
        if (result === 'win') {
            this.playerScore++;
            this.playerScoreEl.textContent = this.playerScore;
        } else if (result === 'lose') {
            this.computerScore++;
            this.computerScoreEl.textContent = this.computerScore;
        }
    }

    displayResult(result, playerChoice, computerChoice) {
        // Remove previous result classes
        this.resultMessage.classList.remove('win', 'lose', 'draw');
        
        let message = '';
        let resultClass = '';

        switch (result) {
            case 'win':
                message = `🎉 You Win! ${this.choices[playerChoice].name} beats ${this.choices[computerChoice].name}!`;
                resultClass = 'win';
                break;
            case 'lose':
                message = `😔 You Lose! ${this.choices[computerChoice].name} beats ${this.choices[playerChoice].name}!`;
                resultClass = 'lose';
                break;
            case 'draw':
                message = `🤝 It's a Draw! Both chose ${this.choices[playerChoice].name}!`;
                resultClass = 'draw';
                break;
        }

        this.resultMessage.textContent = message;
        this.resultMessage.classList.add(resultClass);

        // Add celebration effect for wins
        if (result === 'win') {
            this.celebrateWin();
        }
    }

    celebrateWin() {
        // Create confetti effect
        const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#84fab0'];
        
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                this.createConfetti(colors[Math.floor(Math.random() * colors.length)]);
            }, i * 50);
        }
    }

    createConfetti(color) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${color};
            left: ${Math.random() * 100}vw;
            top: -10px;
            z-index: 1000;
            border-radius: 50%;
            pointer-events: none;
            animation: confetti-fall 3s linear forwards;
        `;

        document.body.appendChild(confetti);

        // Remove confetti after animation
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }

    toggleButtons(enabled) {
        this.choiceButtons.forEach(button => {
            button.disabled = !enabled;
            button.style.opacity = enabled ? '1' : '0.6';
        });
    }

    resetGame() {
        this.playerScore = 0;
        this.computerScore = 0;
        this.playerScoreEl.textContent = '0';
        this.computerScoreEl.textContent = '0';
        this.playerChoiceDisplay.textContent = '❓';
        this.computerChoiceDisplay.textContent = '❓';
        this.resultMessage.textContent = 'Choose your weapon!';
        this.resultMessage.classList.remove('win', 'lose', 'draw');
        this.toggleButtons(true);
    }
}

// Add confetti animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes confetti-fall {
        0% {
            transform: translateY(-10px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new RockPaperScissors();
});

// Add keyboard support
document.addEventListener('keydown', (e) => {
    const keyMap = {
        'r': 'rock',
        'p': 'paper',
        's': 'scissors'
    };
    
    const choice = keyMap[e.key.toLowerCase()];
    if (choice) {
        const button = document.querySelector(`[data-choice="${choice}"]`);
        if (button && !button.disabled) {
            button.click();
        }
    }
    
    // Reset with spacebar
    if (e.code === 'Space') {
        e.preventDefault();
        document.getElementById('reset-btn').click();
    }
});
