/**
 * Handles Canvas rendering and animation for Engineering Visualization
 */
class CanvasRenderer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        this.animationId = null;
        this.currentStepIndex = -1;
        this.steps = [];
        this.animationProgress = 1; // 0 to 1
        this.isAnimating = false;

        // Grid setup
        this.gridSize = 20;
    }

    setSteps(steps) {
        this.steps = steps;
        this.currentStepIndex = -1;
        this.resetCanvas();
    }

    resetCanvas() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        this.drawGrid();
    }

    drawGrid() {
        this.ctx.save();
        this.ctx.strokeStyle = '#e0e0e0';
        this.ctx.lineWidth = 0.5;

        for (let x = 0; x <= this.width; x += this.gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.height);
            this.ctx.stroke();
        }

        for (let y = 0; y <= this.height; y += this.gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.width, y);
            this.ctx.stroke();
        }
        this.ctx.restore();
    }

    // Main draw loop
    draw() {
        this.resetCanvas();

        // Draw all completed steps
        for (let i = 0; i <= this.currentStepIndex; i++) {
            const step = this.steps[i];
            const progress = (i === this.currentStepIndex && this.isAnimating) ? this.animationProgress : 1;
            this.drawStep(step, progress);
        }

        if (this.isAnimating) {
            if (this.animationProgress < 1) {
                this.animationProgress += 0.02; // Speed of animation
                this.animationId = requestAnimationFrame(() => this.draw());
            } else {
                this.isAnimating = false;
                this.animationProgress = 1;
                this.draw(); // One last draw to ensure completion
            }
        }
    }

    drawStep(step, progress) {
        this.ctx.save();
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';

        const color = step.color || '#4a4a4a';
        this.ctx.strokeStyle = color;
        this.ctx.fillStyle = color;
        this.ctx.lineWidth = step.lineWidth || 2;

        if (step.lineDash) {
            this.ctx.setLineDash(step.lineDash);
        }

        if (step.type === 'line') {
            const currentEnd = DrawingUtil.lerpPoint(step.from, step.to, progress);
            this.ctx.beginPath();
            this.ctx.moveTo(step.from.x, step.from.y);
            this.ctx.lineTo(currentEnd.x, currentEnd.y);
            this.ctx.stroke();

            // Draw points if specified
            if (step.showPoints) {
                this.drawPoint(step.from, step.fromLabel);
                if (progress >= 1) this.drawPoint(step.to, step.toLabel);
            }
        } else if (step.type === 'arc') {
            const totalAngle = step.endAngle - step.startAngle;
            const currentEndAngle = step.startAngle + totalAngle * progress;

            this.ctx.beginPath();
            this.ctx.arc(step.center.x, step.center.y, step.radius, step.startAngle, currentEndAngle);
            this.ctx.stroke();
        } else if (step.type === 'text') {
            if (progress >= 1) {
                this.ctx.font = step.font || '16px Arial';
                this.ctx.fillText(step.text, step.x, step.y);
            }
        }

        this.ctx.restore();
    }

    drawPoint(p, label) {
        this.ctx.save();
        this.ctx.fillStyle = '#ff7e67';
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        this.ctx.fill();

        if (label) {
            this.ctx.fillStyle = '#4a4a4a';
            this.ctx.font = '14px Arial';
            this.ctx.fillText(label, p.x + 5, p.y - 5);
        }
        this.ctx.restore();
    }

    nextStep() {
        if (this.currentStepIndex < this.steps.length - 1) {
            this.currentStepIndex++;
            this.animationProgress = 0;
            this.isAnimating = true;
            this.draw();
            return true; // Step executed
        }
        return false; // No more steps
    }

    prevStep() {
        if (this.currentStepIndex >= 0) {
            this.currentStepIndex--;
            this.isAnimating = false;
            this.draw();
            return true;
        }
        return false;
    }

    reset() {
        this.currentStepIndex = -1;
        this.isAnimating = false;
        this.draw();
    }
}
