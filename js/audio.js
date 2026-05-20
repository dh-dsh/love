/**
 * ========================================
 * 音频控制模块 - 自动播放版本
 * 页面加载后立即自动播放背景音乐
 * ========================================
 */

class AudioManager {
    constructor() {
        this.audio = null;
        this.toggleBtn = null;
        this.musicIcon = null;
        this.musicText = null;
        this.volumeControl = null;
        this.volumeSlider = null;

        this.isPlaying = false;
        this.isInitialized = false;

        this.init();
    }

    init() {
        // 获取 DOM 元素
        this.audio = document.getElementById('bg-music');
        this.toggleBtn = document.getElementById('music-toggle-btn');
        this.musicIcon = document.getElementById('music-icon');
        this.musicText = document.getElementById('music-text');
        this.volumeControl = document.getElementById('volume-control');
        this.volumeSlider = document.getElementById('volume-slider');

        if (!this.audio) {
            console.warn('Audio element not found');
            return;
        }

        // 设置初始音量
        const savedVolume = localStorage.getItem('love-music-volume');
        if (savedVolume !== null) {
            this.audio.volume = parseFloat(savedVolume);
            if (this.volumeSlider) {
                this.volumeSlider.value = parseFloat(savedVolume) * 100;
            }
        } else {
            this.audio.volume = 0.7; // 默认 70% 音量
        }

        // 绑定事件
        this.bindEvents();

        // 立即尝试自动播放！
        this.tryAutoPlay();

        console.log('AudioManager initialized - Auto-play mode enabled');
    }

    bindEvents() {
        // 播放/暂停按钮（现在用于手动控制）
        if (this.toggleBtn) {
            this.toggleBtn.addEventListener('click', () => this.handleToggle());
        }

        // 音量滑块变化
        if (this.volumeSlider) {
            this.volumeSlider.addEventListener('input', (e) => {
                this.handleVolumeChange(e.target.value);
            });
        }

        // 监听用户交互作为备用方案
        const interactionEvents = ['click', 'touchstart', 'keydown', 'mousemove'];
        interactionEvents.forEach(event => {
            document.addEventListener(event, () => this.onUserInteraction(), { once: false });
        });

        // 音频事件
        this.audio.addEventListener('ended', () => {
            if (!this.audio.loop) {
                this.audio.currentTime = 0;
                this.audio.play().catch(() => {});
            }
        });

        this.audio.addEventListener('error', (e) => {
            console.error('Audio error:', e);
            this.updateUIForError();
        });

        this.audio.addEventListener('play', () => {
            this.isPlaying = true;
            this.isInitialized = true;
            this.updateUI();
            this.showVolumeControl();
        });

        this.audio.addEventListener('pause', () => {
            this.isPlaying = false;
            this.updateUI();
        });
    }

    // 核心方法：尝试自动播放
    async tryAutoPlay() {
        console.log('🎵 Attempting auto-play...');

        // 策略1：直接尝试播放
        const success = await this.attemptPlay();

        if (success) {
            console.log('✅ Auto-play successful!');
            return;
        }

        // 策略2：延迟后再次尝试（有些浏览器需要一点时间）
        setTimeout(async () => {
            const success2 = await this.attemptPlay();
            if (success2) {
                console.log('✅ Auto-play successful on retry!');
                return;
            }

            // 策略3：监听页面可见性变化时尝试
            document.addEventListener('visibilitychange', () => {
                if (!document.hidden && !this.isPlaying) {
                    this.attemptPlay();
                }
            }, { once: true });
        }, 500);

        // 策略4：如果以上都失败，确保用户首次交互时立即播放
        console.log('⏳ Auto-play blocked, will play on first user interaction');
    }

    async attemptPlay() {
        try {
            // 先设置静音（某些浏览器允许静音自动播放）
            const originalVolume = this.audio.volume;
            
            // 尝试播放
            const playPromise = this.audio.play();
            
            if (playPromise !== undefined) {
                await playPromise;
                this.isPlaying = true;
                this.isInitialized = true;
                this.updateUI();
                this.showVolumeControl();
                return true;
            } else {
                this.isPlaying = true;
                this.isInitialized = true;
                this.updateUI();
                this.showVolumeControl();
                return true;
            }
        } catch (error) {
            console.log('❌ Play attempt failed:', error.message);
            return false;
        }
    }

    // 用户交互时的回调
    onUserInteraction() {
        // 如果还没在播放，立即尝试播放
        if (!this.isPlaying && this.audio) {
            this.attemptPlay().then(success => {
                if (success) {
                    console.log('▶️ Music started on user interaction');
                }
            });
        }
    }

    handleToggle() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    play() {
        if (this.audio) {
            this.attemptPlay().then(() => {
                if (this.isPlaying) {
                    console.log('▶️ Manual play successful');
                }
            });
        }
    }

    pause() {
        if (this.audio && this.isPlaying) {
            this.audio.pause();
            this.isPlaying = false;
            this.updateUI();
            console.log('⏸️ Music paused');
        }
    }

    handleVolumeChange(value) {
        const volume = value / 100;
        if (this.audio) {
            this.audio.volume = volume;
        }
        localStorage.setItem('love-music-volume', volume.toString());
    }

    updateUI() {
        if (!this.musicIcon || !this.musicText || !this.toggleBtn) return;

        if (this.isPlaying) {
            this.musicIcon.textContent = '🎵';
            this.musicText.textContent = '音乐播放中...';
            this.toggleBtn.classList.add('playing');
        } else {
            this.musicIcon.textContent = '🔇';
            this.musicText.textContent = '点击播放音乐';
            this.toggleBtn.classList.remove('playing');
        }
    }

    updateUIForError() {
        if (this.musicIcon && this.musicText && this.toggleBtn) {
            this.musicIcon.textContent = '⚠️';
            this.musicText.textContent = '音乐文件未找到';
            this.toggleBtn.disabled = true;
            this.toggleBtn.style.opacity = '0.6';
        }
    }

    showVolumeControl() {
        if (this.volumeControl) {
            setTimeout(() => {
                this.volumeControl.classList.add('visible');
            }, 300);
        }
    }

    destroy() {
        if (this.audio) {
            this.pause();
            this.audio = null;
        }
    }
}

// 导出供其他模块使用
window.AudioManager = AudioManager;
