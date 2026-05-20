/**
 * ========================================
 * 爱心粒子系统模块 - 增强版
 * 添加多种粒子类型：爱心、星星、花瓣
 * ========================================
 */

// 爱心粒子类
class Heart {
    constructor(canvas) {
        this.canvas = canvas;
        this.type = 'heart';
        this.reset();
    }

    reset() {
        const width = this.canvas.width;
        const height = this.canvas.height;

        this.x = Math.random() * width;
        this.y = height + Math.random() * 100;
        this.size = Math.random() * 20 + 8;
        this.speedY = -(Math.random() * 1.2 + 0.4);
        this.speedX = (Math.random() - 0.5) * 0.6;
        this.wobbleSpeed = Math.random() * 0.02 + 0.01;
        this.wobbleAmount = Math.random() * 25 + 10;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
        this.opacity = Math.random() * 0.5 + 0.5;
        this.fadeSpeed = Math.random() * 0.002 + 0.0008;

        const colors = [
            'rgba(233, 30, 99,',
            'rgba(248, 187, 217,',
            'rgba(255, 105, 180,',
            'rgba(255, 182, 193,',
            'rgba(225, 190, 231,'
        ];
        this.colorBase = colors[Math.floor(Math.random() * colors.length)];
        this.timeOffset = Math.random() * Math.PI * 2;
    }

    update(deltaTime, time) {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(time * this.wobbleSpeed + this.timeOffset) * 0.4;
        this.rotation += this.rotationSpeed;

        if (this.y < this.canvas.height * 0.3) {
            this.opacity -= this.fadeSpeed;
        }

        if (this.y < -50 || this.opacity <= 0) {
            this.reset();
        }
    }

    // 应用速度乘数
    applySpeedMultiplier(multiplier) {
        const baseSpeedY = -(Math.random() * 1.2 + 0.4);
        this.speedY = baseSpeedY * multiplier;
        this.wobbleSpeed = (Math.random() * 0.02 + 0.01) * multiplier;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02 * multiplier;
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = Math.max(0, this.opacity);
        ctx.fillStyle = this.colorBase + ' ' + this.opacity + ')';

        this.drawHeartShape(ctx, this.size);
        ctx.restore();
    }

    drawHeartShape(ctx, size) {
        ctx.beginPath();
        ctx.moveTo(0, -size * 0.3);
        ctx.bezierCurveTo(-size * 0.5, -size * 0.8, -size, -size * 0.3, 0, size * 0.4);
        ctx.bezierCurveTo(size, -size * 0.3, size * 0.5, -size * 0.8, 0, -size * 0.3);
        ctx.fill();

        if (this.size > 15) {
            ctx.shadowColor = this.colorBase.replace('rgba', 'rgb').replace(',)', ')');
            ctx.shadowBlur = 12;
            ctx.fill();
        }
    }
}

// 星星粒子类
class Star {
    constructor(canvas) {
        this.canvas = canvas;
        this.type = 'star';
        this.reset();
    }

    reset() {
        const width = this.canvas.width;
        const height = this.canvas.height;

        this.x = Math.random() * width;
        this.y = height + Math.random() * 100;
        this.size = Math.random() * 8 + 4;
        this.speedY = -(Math.random() * 0.8 + 0.3);
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.twinkleSpeed = Math.random() * 0.03 + 0.02;
        this.opacity = Math.random() * 0.4 + 0.6;
        this.fadeSpeed = Math.random() * 0.0015 + 0.0005;
        this.timeOffset = Math.random() * Math.PI * 2;
    }

    update(deltaTime, time) {
        this.y += this.speedY;
        this.x += this.speedX;

        // 闪烁效果
        this.opacity = 0.5 + Math.sin(time * this.twinkleSpeed + this.timeOffset) * 0.3;

        if (this.y < this.canvas.height * 0.2) {
            this.opacity -= this.fadeSpeed;
        }

        if (this.y < -30 || this.opacity <= 0) {
            this.reset();
        }
    }

    // 应用速度乘数
    applySpeedMultiplier(multiplier) {
        const baseSpeedY = -(Math.random() * 0.8 + 0.3);
        this.speedY = baseSpeedY * multiplier;
        this.twinkleSpeed = (Math.random() * 0.03 + 0.02) * multiplier;
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.globalAlpha = Math.max(0, this.opacity);
        ctx.fillStyle = `rgba(255, 215, 0, ${this.opacity})`;
        ctx.shadowColor = '#FFD700';
        ctx.shadowBlur = 10;

        this.drawStarShape(ctx, this.size);
        ctx.restore();
    }

    drawStarShape(ctx, size) {
        ctx.beginPath();
        const spikes = 5;
        const outerRadius = size;
        const innerRadius = size * 0.4;

        for (let i = 0; i < spikes * 2; i++) {
            const radius = i % 2 === 0 ? outerRadius : innerRadius;
            const angle = (Math.PI / spikes) * i - Math.PI / 2;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }

        ctx.closePath();
        ctx.fill();
    }
}

// 花瓣粒子类
class Petal {
    constructor(canvas) {
        this.canvas = canvas;
        this.type = 'petal';
        this.reset();
    }

    reset() {
        const width = this.canvas.width;
        const height = this.canvas.height;

        this.x = Math.random() * width;
        this.y = height + Math.random() * 100;
        this.size = Math.random() * 12 + 6;
        this.speedY = -(Math.random() * 1 + 0.5);
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.wobbleSpeed = Math.random() * 0.015 + 0.01;
        this.wobbleAmount = Math.random() * 40 + 20;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.03;
        this.opacity = Math.random() * 0.4 + 0.5;
        this.fadeSpeed = Math.random() * 0.002 + 0.0006;

        const colors = [
            'rgba(255, 182, 193,',
            'rgba(255, 105, 180,',
            'rgba(248, 187, 217,',
            'rgba(255, 228, 225,'
        ];
        this.colorBase = colors[Math.floor(Math.random() * colors.length)];
        this.timeOffset = Math.random() * Math.PI * 2;
    }

    update(deltaTime, time) {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(time * this.wobbleSpeed + this.timeOffset) * 0.6;
        this.rotation += this.rotationSpeed;

        if (this.y < this.canvas.height * 0.25) {
            this.opacity -= this.fadeSpeed;
        }

        if (this.y < -40 || this.opacity <= 0) {
            this.reset();
        }
    }

    // 应用速度乘数
    applySpeedMultiplier(multiplier) {
        const baseSpeedY = -(Math.random() * 1 + 0.5);
        this.speedY = baseSpeedY * multiplier;
        this.wobbleSpeed = (Math.random() * 0.015 + 0.01) * multiplier;
        this.rotationSpeed = (Math.random() - 0.5) * 0.03 * multiplier;
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = Math.max(0, this.opacity);
        ctx.fillStyle = this.colorBase + ' ' + this.opacity + ')';

        this.drawPetalShape(ctx, this.size);
        ctx.restore();
    }

    drawPetalShape(ctx, size) {
        ctx.beginPath();
        ctx.ellipse(0, 0, size, size * 1.5, 0, 0, Math.PI * 2);
        ctx.fill();
    }
}

class ParticleSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            console.error('Canvas element not found:', canvasId);
            return;
        }

        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.animationFrameId = null;
        this.lastTime = 0;
        this.isRunning = false;

        // 动态调整参数
        this.baseParticleCount = 150;
        this.speedMultiplier = 1.0;
        this.densityMultiplier = 1.0;
        this.intensityLevel = 1;

        this.particleCount = this.getOptimalParticleCount();

        this.resize();
        this.initParticles();

        window.addEventListener('resize', () => this.resize());
    }

    getOptimalParticleCount() {
        const isMobile = window.innerWidth < 768;
        const isTablet = window.innerWidth >= 768 && window.innerWidth < 1200;

        let baseCount;
        if (isMobile) baseCount = 60;
        else if (isTablet) baseCount = 100;
        else baseCount = 150;

        // 应用密度乘数
        return Math.floor(baseCount * this.densityMultiplier);
    }

    // 增加粒子强度（用于相册浏览）
    increaseIntensity(level) {
        this.intensityLevel = Math.min(level, 5); // 最大5级
        
        // 根据级别设置参数
        switch(this.intensityLevel) {
            case 1:
                this.speedMultiplier = 1.0;
                this.densityMultiplier = 1.0;
                break;
            case 2:
                this.speedMultiplier = 1.3;
                this.densityMultiplier = 1.2;
                break;
            case 3:
                this.speedMultiplier = 1.6;
                this.densityMultiplier = 1.4;
                break;
            case 4:
                this.speedMultiplier = 2.0;
                this.densityMultiplier = 1.7;
                break;
            case 5:
                this.speedMultiplier = 2.5;
                this.densityMultiplier = 2.0;
                break;
        }

        // 更新粒子数量
        const newCount = this.getOptimalParticleCount();
        if (newCount > this.particles.length) {
            // 添加新粒子
            const particlesToAdd = newCount - this.particles.length;
            for (let i = 0; i < particlesToAdd; i++) {
                const particle = this.createRandomParticle();
                particle.y = Math.random() * this.canvas.height; // 分散在不同高度
                this.particles.push(particle);
            }
        } else if (newCount < this.particles.length) {
            // 移除多余粒子
            this.particles.splice(newCount);
        }

        // 更新现有粒子的速度
        this.updateParticleSpeeds();

        console.log(`✨ 粒子强度提升到 Level ${this.intensityLevel} | 速度: ${this.speedMultiplier}x | 密度: ${this.densityMultiplier}x`);
    }

    // 重置粒子强度
    resetIntensity() {
        this.intensityLevel = 1;
        this.speedMultiplier = 1.0;
        this.densityMultiplier = 1.0;

        // 重置为原始数量
        this.particleCount = this.getOptimalParticleCount();
        
        // 如果当前粒子太多，移除多余的
        while (this.particles.length > this.particleCount) {
            this.particles.pop();
        }

        this.updateParticleSpeeds();

        console.log('💫 粒子强度已重置为 Level 1');
    }

    // 更新所有粒子的速度
    updateParticleSpeeds() {
        for (const particle of this.particles) {
            particle.applySpeedMultiplier(this.speedMultiplier);
        }
    }

    // 创建随机粒子
    createRandomParticle() {
        const types = ['heart', 'heart', 'star']; // 爱心概率更高
        const type = types[Math.floor(Math.random() * types.length)];

        let particle;
        switch(type) {
            case 'heart':
                particle = new Heart(this.canvas);
                break;
            case 'star':
                particle = new Star(this.canvas);
                break;
            default:
                particle = new Heart(this.canvas);
        }

        return particle;
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;

        const newCount = this.getOptimalParticleCount();
        if (newCount !== this.particleCount) {
            this.particleCount = newCount;
            this.initParticles();
        }
    }

    initParticles() {
        this.particles = [];
        
        // 分配粒子类型比例：爱心 50%，星星 30%，花瓣 20%
        const heartCount = Math.floor(this.particleCount * 0.5);
        const starCount = Math.floor(this.particleCount * 0.3);
        const petalCount = this.particleCount - heartCount - starCount;

        for (let i = 0; i < heartCount; i++) {
            const heart = new Heart(this.canvas);
            heart.y = Math.random() * this.canvas.height;
            this.particles.push(heart);
        }

        for (let i = 0; i < starCount; i++) {
            const star = new Star(this.canvas);
            star.y = Math.random() * this.canvas.height;
            this.particles.push(star);
        }

        for (let i = 0; i < petalCount; i++) {
            const petal = new Petal(this.canvas);
            petal.y = Math.random() * this.canvas.height;
            this.particles.push(petal);
        }

        // 随机打乱粒子顺序
        this.particles.sort(() => Math.random() - 0.5);
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.lastTime = performance.now();
        this.animate(this.lastTime);
    }

    stop() {
        this.isRunning = false;
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
    }

    animate(currentTime) {
        if (!this.isRunning) return;

        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        const time = currentTime * 0.001;

        for (const particle of this.particles) {
            particle.update(deltaTime, time);
            particle.draw(this.ctx);
        }

        this.animationFrameId = requestAnimationFrame((time) => this.animate(time));
    }

    destroy() {
        this.stop();
        this.particles = [];
        window.removeEventListener('resize', this.resize);
    }
}

// 导出供其他模块使用
window.ParticleSystem = ParticleSystem;