class WhackAMoleGame {
    constructor() {
        this.score = 0;
        this.time = 60;
        this.level = 1;
        this.gameActive = false;
        this.moleSpeed = 1000; // 地鼠出现的速度
        this.moleVisibleTime = 1000; // 地鼠可见的时间
        this.holeCount = 12; // 地鼠洞数量
        this.activeMoles = 0; // 当前活跃的地鼠数量
        this.maxActiveMoles = 1; // 最大活跃地鼠数量
        
        this.gameBoard = document.getElementById('gameBoard');
        this.scoreDisplay = document.getElementById('score');
        this.timeDisplay = document.getElementById('time');
        this.levelDisplay = document.getElementById('level');
        this.startBtn = document.getElementById('startBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.gameOverScreen = document.getElementById('gameOver');
        this.finalScoreDisplay = document.getElementById('finalScore');
        this.finalLevelDisplay = document.getElementById('finalLevel');
        this.restartBtn = document.getElementById('restartBtn');
        
        this.initGame();
        this.bindEvents();
    }
    
    initGame() {
        // 生成地鼠洞
        for (let i = 0; i < this.holeCount; i++) {
            const hole = document.createElement('div');
            hole.className = 'hole';
            
            const mole = document.createElement('div');
            mole.className = 'mole';
            mole.innerHTML = '🐭';
            
            mole.addEventListener('click', () => this.whackMole(mole));
            hole.appendChild(mole);
            this.gameBoard.appendChild(hole);
        }
    }
    
    bindEvents() {
        this.startBtn.addEventListener('click', () => this.startGame());
        this.resetBtn.addEventListener('click', () => this.resetGame());
        this.restartBtn.addEventListener('click', () => this.restartGame());
    }
    
    startGame() {
        if (this.gameActive) return;
        
        this.gameActive = true;
        this.startBtn.disabled = true;
        this.resetBtn.disabled = false;
        
        // 开始倒计时
        this.timer = setInterval(() => this.updateTime(), 1000);
        
        // 开始生成地鼠
        this.spawnMoles();
    }
    
    resetGame() {
        this.stopGame();
        this.score = 0;
        this.time = 60;
        this.level = 1;
        this.moleSpeed = 1000;
        this.moleVisibleTime = 1000;
        this.maxActiveMoles = 1;
        this.updateDisplays();
        this.gameOverScreen.style.display = 'none';
        this.startBtn.disabled = false;
        this.resetBtn.disabled = true;
    }
    
    restartGame() {
        this.resetGame();
        this.startGame();
    }
    
    stopGame() {
        this.gameActive = false;
        clearInterval(this.timer);
        clearInterval(this.moleInterval);
        // 隐藏所有地鼠
        document.querySelectorAll('.mole').forEach(mole => {
            mole.classList.remove('active');
        });
    }
    
    spawnMoles() {
        this.moleInterval = setInterval(() => {
            if (!this.gameActive) return;
            
            // 计算当前活跃的地鼠数量
            this.activeMoles = document.querySelectorAll('.mole.active').length;
            
            // 如果活跃地鼠数量小于最大允许数量，生成新地鼠
            if (this.activeMoles < this.maxActiveMoles) {
                this.spawnSingleMole();
            }
        }, this.moleSpeed);
    }
    
    spawnSingleMole() {
        const moles = document.querySelectorAll('.mole');
        const inactiveMoles = Array.from(moles).filter(mole => !mole.classList.contains('active'));
        
        if (inactiveMoles.length > 0) {
            const randomIndex = Math.floor(Math.random() * inactiveMoles.length);
            const mole = inactiveMoles[randomIndex];
            
            mole.classList.add('active');
            
            // 一段时间后隐藏地鼠
            setTimeout(() => {
                if (mole.classList.contains('active')) {
                    mole.classList.remove('active');
                }
            }, this.moleVisibleTime);
        }
    }
    
    whackMole(mole) {
        if (!this.gameActive || !mole.classList.contains('active')) return;
        
        // 播放打击音效（模拟）
        this.playSound();
        
        // 标记地鼠被击中
        mole.classList.remove('active');
        mole.classList.add('whacked');
        
        // 增加分数
        this.score += 10 * this.level;
        
        // 更新分数显示
        this.updateDisplays();
        
        // 移除被击中的效果
        setTimeout(() => {
            mole.classList.remove('whacked');
        }, 300);
        
        // 检查是否升级
        this.checkLevelUp();
    }
    
    checkLevelUp() {
        const newLevel = Math.floor(this.score / 100) + 1;
        if (newLevel > this.level) {
            this.level = newLevel;
            this.maxActiveMoles = Math.min(this.level, 3); // 最多3个地鼠同时出现
            this.moleSpeed = Math.max(300, 1000 - (this.level - 1) * 100); // 速度越来越快
            this.moleVisibleTime = Math.max(500, 1000 - (this.level - 1) * 50); // 可见时间越来越短
            
            // 播放升级音效（模拟）
            this.playLevelUpSound();
            
            // 更新显示
            this.updateDisplays();
        }
    }
    
    updateTime() {
        if (!this.gameActive) return;
        
        this.time--;
        this.updateDisplays();
        
        if (this.time <= 0) {
            this.endGame();
        }
    }
    
    updateDisplays() {
        this.scoreDisplay.textContent = this.score;
        this.timeDisplay.textContent = this.time;
        this.levelDisplay.textContent = this.level;
    }
    
    endGame() {
        this.stopGame();
        
        // 显示游戏结束屏幕
        this.finalScoreDisplay.textContent = this.score;
        this.finalLevelDisplay.textContent = this.level;
        this.gameOverScreen.style.display = 'block';
        
        // 播放游戏结束音效（模拟）
        this.playGameOverSound();
    }
    
    playSound() {
        // 模拟音效播放
        console.log('🔊 打击音效');
    }
    
    playLevelUpSound() {
        // 模拟升级音效
        console.log('🔊 升级音效');
    }
    
    playGameOverSound() {
        // 模拟游戏结束音效
        console.log('🔊 游戏结束音效');
    }
}

// 初始化游戏
window.addEventListener('DOMContentLoaded', () => {
    new WhackAMoleGame();
});