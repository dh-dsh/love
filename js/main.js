/**
 * ========================================
 * 主控制器模块
 * 协调页面初始化、动画时间轴、事件处理
 * ========================================
 */

class LovePageController {
    constructor() {
        this.particleSystem = null;
        this.audioManager = null;
        this.isPageLoaded = false;
        this.cursorHeart = null;
        this.rippleContainer = null;
        this.lastHeartTime = 0;

        this.init();
    }

    init() {
        // 等待 DOM 完全加载
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.onDOMReady());
        } else {
            this.onDOMReady();
        }
    }

    onDOMReady() {
        console.log('🌸 Love Page initializing...');

        // 初始化各子系统
        this.initParticleSystem();
        this.initAudioManager();
        this.initTimestamp();
        this.initScrollAnimations();
        this.initCursorHeart();
        this.initClickRipple();

        // 标记页面加载完成
        this.isPageLoaded = true;

        console.log('💕 Love Page ready! All systems initialized.');
    }

    // 初始化鼠标跟随爱心效果
    initCursorHeart() {
        this.cursorHeart = document.getElementById('cursor-heart');
        if (!this.cursorHeart) return;

        let moveTimeout;

        document.addEventListener('mousemove', (e) => {
            // 显示爱心
            this.cursorHeart.classList.remove('fade-out');
            this.cursorHeart.classList.add('visible');

            // 更新位置
            this.cursorHeart.style.left = `${e.clientX}px`;
            this.cursorHeart.style.top = `${e.clientY}px`;

            // 清除之前的隐藏定时器
            clearTimeout(moveTimeout);

            // 3秒后隐藏爱心
            moveTimeout = setTimeout(() => {
                this.cursorHeart.classList.remove('visible');
                this.cursorHeart.classList.add('fade-out');
            }, 3000);
        });

        // 鼠标离开页面时隐藏
        document.addEventListener('mouseleave', () => {
            this.cursorHeart.classList.remove('visible');
            this.cursorHeart.classList.add('fade-out');
            clearTimeout(moveTimeout);
        });

        console.log('🖱️ Cursor heart effect initialized');
    }

    // 初始化点击涟漪效果
    initClickRipple() {
        this.rippleContainer = document.getElementById('ripple-container');
        if (!this.rippleContainer) return;

        document.addEventListener('click', (e) => {
            const now = Date.now();
            
            // 限制点击频率（每500ms最多一个涟漪）
            if (now - this.lastHeartTime < 500) return;
            this.lastHeartTime = now;

            // 创建涟漪元素
            const ripple = document.createElement('div');
            ripple.className = 'ripple';
            ripple.style.left = `${e.clientX}px`;
            ripple.style.top = `${e.clientY}px`;

            // 添加到容器
            this.rippleContainer.appendChild(ripple);

            // 动画结束后移除
            setTimeout(() => {
                ripple.remove();
            }, 800);
        });

        console.log('✨ Click ripple effect initialized');
    }

    initParticleSystem() {
        try {
            this.particleSystem = new ParticleSystem('particle-canvas');
            this.particleSystem.start();
            console.log('✨ Particle system started');
        } catch (error) {
            console.error('Failed to initialize particle system:', error);
        }
    }

    initAudioManager() {
        try {
            this.audioManager = new AudioManager();
            console.log('🎵 Audio manager initialized');
        } catch (error) {
            console.error('Failed to initialize audio manager:', error);
        }
    }

    initTimestamp() {
        const timestampEl = document.getElementById('timestamp');
        if (!timestampEl) return;

        const updateTimestamp = () => {
            const now = new Date();
            const options = {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false
            };
            timestampEl.textContent = `现在时刻：${now.toLocaleDateString('zh-CN', options)}`;
        };

        // 立即更新一次
        updateTimestamp();

        // 每秒更新
        setInterval(updateTimestamp, 1000);
    }

    initScrollAnimations() {
        // 使用 Intersection Observer 实现滚动触发的动画效果
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // 可选：只触发一次后停止观察
                    // observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // 观察所有需要动画的元素
        const animatedElements = document.querySelectorAll('.love-card');
        animatedElements.forEach(el => observer.observe(el));
    }

    // 页面可见性变化处理（用户切换标签页时暂停/恢复）
    handleVisibilityChange() {
        if (document.hidden) {
            // 页面隐藏时暂停粒子系统以节省性能
            if (this.particleSystem) {
                this.particleSystem.stop();
            }
        } else {
            // 页面可见时恢复
            if (this.particleSystem) {
                this.particleSystem.start();
            }
        }
    }

    // 清理资源
    destroy() {
        if (this.particleSystem) {
            this.particleSystem.destroy();
        }
        if (this.audioManager) {
            this.audioManager.destroy();
        }
        console.log('🧹 Love Page resources cleaned up');
    }
}

// 页面加载完成后初始化控制器
let controller = null;

window.addEventListener('DOMContentLoaded', () => {
    controller = new LovePageController();
});

// 监听页面可见性变化
document.addEventListener('visibilitychange', () => {
    if (controller) {
        controller.handleVisibilityChange();
    }
});

// 页面卸载前清理资源
window.addEventListener('beforeunload', () => {
    if (controller) {
        controller.destroy();
    }
});

// 导出控制器供调试使用
window.LovePageController = LovePageController;

// ========================================
// 情书卡片交互函数
// ========================================

// 打开/关闭信封情书
function toggleLetter(envelopeElement) {
    const card = envelopeElement.closest('.love-letter-card');
    const content = card.querySelector('.letter-content');
    const isOpened = envelopeElement.classList.contains('opened');
    
    if (!isOpened) {
        // 打开信封
        envelopeElement.classList.add('opened');
        
        // 延迟显示内容，等待信封动画完成
        setTimeout(() => {
            content.classList.add('visible');
            
            // 重新触发文字动画
            const lines = content.querySelectorAll('.letter-line');
            lines.forEach(line => {
                line.style.animation = 'none';
                line.offsetHeight; // 触发重排
                line.style.animation = null;
            });
            
            // 播放音效提示（可选）
            console.log('💌 情书已打开！');
        }, 400);
    }
}

// 关闭信封
function closeLetter(button) {
    const content = button.closest('.letter-content');
    const envelope = content.closest('.love-letter-card').querySelector('.letter-envelope');
    
    // 隐藏内容
    content.classList.remove('visible');
    
    // 延迟重置信封状态
    setTimeout(() => {
        envelope.classList.remove('opened');
        console.log('✉️ 情书已收起');
    }, 300);
}

// 打开/关闭书本
function toggleBook(bookElement) {
    const card = bookElement.closest('.love-letter-card');
    const content = card.querySelector('.book-content');
    const isOpened = bookElement.classList.contains('opened');
    
    if (!isOpened) {
        // 打开书本
        bookElement.classList.add('opened');
        
        // 延迟显示内容，等待书本翻转动画完成
        setTimeout(() => {
            content.classList.add('visible');
            
            // 重新触发段落动画
            const paragraphs = content.querySelectorAll('.book-paragraphs p');
            paragraphs.forEach(p => {
                p.style.animation = 'none';
                p.offsetHeight; // 触发重排
                p.style.animation = null;
            });
            
            console.log('📖 书本已打开！');
        }, 500);
    }
}

// 关闭书本
function closeBook(button) {
    const content = button.closest('.book-content');
    const book = content.closest('.love-letter-card').querySelector('.letter-book');
    
    // 隐藏内容
    content.classList.remove('visible');
    
    // 延迟重置书本状态
    setTimeout(() => {
        book.classList.remove('opened');
        console.log('📕 书本已合上');
    }, 300);
}

// 将函数暴露到全局作用域
window.toggleLetter = toggleLetter;
window.closeLetter = closeLetter;
window.toggleBook = toggleBook;
window.closeBook = closeBook;

// ========================================
// 相册交互系统 - 臭小宝回忆录 (33张照片)
// ========================================

// 当前幻灯片索引
let currentSlideIndex = 0;
const totalSlides = 41; // 41张照片

// 打开相册信封
function toggleAlbum(envelopeElement) {
    const card = envelopeElement.closest('.album-card');
    const content = card.querySelector('.album-content');
    const isOpened = envelopeElement.classList.contains('opened');
    
    if (!isOpened) {
        // 打开相册
        envelopeElement.classList.add('opened');
        
        // 延迟显示内容
        setTimeout(() => {
            content.classList.add('visible');
            
            // 初始化第一张图片的粒子效果
            updateParticleIntensity(1);
            updateProgressBar(); // 更新进度条
            console.log('📸 回忆录已打开！共 33 张照片');
        }, 500);
    }
}

// 关闭相册
function closeAlbum(button) {
    const content = button.closest('.album-content');
    const envelope = content.closest('.album-card').querySelector('.album-envelope');
    
    // 隐藏内容
    content.classList.remove('visible');
    
    // 重置粒子强度
    if (typeof controller !== 'undefined' && controller.particleSystem) {
        controller.particleSystem.resetIntensity();
        updateIntensityUI(1);
    }
    
    // 延迟重置信封状态
    setTimeout(() => {
        envelope.classList.remove('opened');
        console.log('✉️ 回忆录已收起');
    }, 400);
}

// 切换幻灯片（上一张/下一张）
function changeSlide(direction) {
    const slides = document.querySelectorAll('.album-slide');
    
    // 计算新索引
    currentSlideIndex += direction;
    
    // 循环处理
    if (currentSlideIndex >= totalSlides) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = totalSlides - 1;
    }
    
    // 更新幻灯片显示
    showSlide(currentSlideIndex, slides);
    
    // 更新进度条
    updateProgressBar();
    
    // 增加粒子强度！
    const newLevel = Math.min(currentSlideIndex + 1, 5); // 最大5级
    updateParticleIntensity(newLevel);
    
    console.log(`🖼️ 切换到第 ${currentSlideIndex + 1}/${totalSlides} 张照片 | 粒子强度: Level ${newLevel}`);
}

// 跳转到指定幻灯片
function goToSlide(index) {
    const slides = document.querySelectorAll('.album-slide');
    
    // 边界检查
    if (index < 0 || index >= totalSlides) {
        console.warn(`⚠️ 无效索引: ${index}，范围应为 0-${totalSlides-1}`);
        return;
    }
    
    currentSlideIndex = parseInt(index); // 确保是数字
    
    showSlide(currentSlideIndex, slides);
    
    // 更新进度条和输入框
    updateProgressBar();
    
    // 更新输入框值（如果存在）
    const jumpInput = document.getElementById('jump-input');
    if (jumpInput) {
        jumpInput.value = currentSlideIndex + 1;
    }
    
    // 更新粒子强度
    const newLevel = Math.min(currentSlideIndex + 1, 5);
    updateParticleIntensity(newLevel);
    
    console.log(`🎯 跳转到第 ${currentSlideIndex + 1}/${totalSlides} 张照片 | 粒子强度: Level ${newLevel}`);
}

// 显示指定幻灯片
function showSlide(index, slides) {
    // 隐藏所有幻灯片
    slides.forEach(slide => slide.classList.remove('active'));
    
    // 显示当前幻灯片
    if (slides[index]) {
        slides[index].classList.add('active');
    }
    
    // 更新计数器
    const counterEl = document.getElementById('current-slide-num');
    if (counterEl) {
        counterEl.textContent = index + 1;
    }
}

// 更新进度条
function updateProgressBar() {
    const progressFill = document.getElementById('progress-fill');
    if (progressFill) {
        // 计算百分比：(当前索引+1) / 总数 * 100
        const percentage = ((currentSlideIndex + 1) / totalSlides) * 100;
        progressFill.style.width = percentage.toFixed(2) + '%';
        
        // 根据进度改变颜色
        if (percentage <= 30) {
            progressFill.style.background = 'linear-gradient(90deg, var(--color-primary-light), var(--color-primary))';
        } else if (percentage <= 60) {
            progressFill.style.background = 'linear-gradient(90deg, var(--color-primary), var(--color-accent-pink))';
        } else {
            progressFill.style.background = 'linear-gradient(90deg, var(--color-accent-pink), #FF1493)';
        }
    }
}

// 更新粒子强度
function updateParticleIntensity(level) {
    if (typeof controller !== 'undefined' && controller.particleSystem) {
        controller.particleSystem.increaseIntensity(level);
        
        // 更新UI指示器
        updateIntensityUI(level);
    }
}

// 更新粒子强度UI显示
function updateIntensityUI(level) {
    const intensityFill = document.getElementById('intensity-fill');
    const intensityLevelEl = document.getElementById('intensity-level');
    
    if (intensityFill) {
        // 计算百分比：Level 1=20%, Level 5=100%
        const percentage = Math.min(20 * level, 100);
        intensityFill.style.width = percentage + '%';
        
        // 根据级别改变颜色
        if (level <= 2) {
            intensityFill.style.background = 'linear-gradient(90deg, var(--color-primary-light), var(--color-primary))';
        } else if (level <= 3) {
            intensityFill.style.background = 'linear-gradient(90deg, var(--color-primary), var(--color-accent-pink))';
        } else {
            intensityFill.style.background = 'linear-gradient(90deg, var(--color-accent-pink), #FF1493)';
        }
    }
    
    if (intensityLevelEl) {
        intensityLevelEl.textContent = `Level ${level}`;
        
        // 根据级别添加特殊样式
        if (level >= 4) {
            intensityLevelEl.style.color = '#FF1493';
            intensityLevelEl.style.animation = 'finalPulse 1s ease-in-out infinite';
        } else {
            intensityLevelEl.style.color = 'var(--color-primary-dark)';
            intensityLevelEl.style.animation = 'none';
        }
    }
}

// 将相册函数暴露到全局作用域
window.toggleAlbum = toggleAlbum;
window.closeAlbum = closeAlbum;
window.changeSlide = changeSlide;
window.goToSlide = goToSlide;
