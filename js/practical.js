/**
 * Main logic for Practical 1 Page
 */

document.addEventListener('DOMContentLoaded', () => {
    const canvasRenderer = new CanvasRenderer('drawingCanvas');
    let currentFigureId = 'figure1';
    let currentStepCount = 0;

    // DOM Elements
    const titleElement = document.getElementById('figure-title');
    const descriptionElement = document.getElementById('step-description');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const resetBtn = document.getElementById('resetBtn');
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    const stepIndicator = document.getElementById('step-indicator');

    // Initialize with Figure 1
    loadFigure('figure1');

    // Sidebar Navigation
    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const figureId = link.getAttribute('data-figure');

            // Update active link
            sidebarLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            loadFigure(figureId);
        });
    });

    // Control Buttons
    nextBtn.addEventListener('click', () => {
        const figureData = FIGURES_DATA[currentFigureId];
        if (canvasRenderer.currentStepIndex < figureData.steps.length - 1) {
            canvasRenderer.nextStep();
            updateUI();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (canvasRenderer.currentStepIndex >= 0) {
            canvasRenderer.prevStep();
            updateUI();
        }
    });

    resetBtn.addEventListener('click', () => {
        canvasRenderer.reset();
        updateUI();
    });

    function loadFigure(figureId) {
        currentFigureId = figureId;
        const figureData = FIGURES_DATA[figureId];

        if (!figureData) return;

        // Update Title and Objectives
        titleElement.textContent = figureData.title;

        // Reset Canvas
        canvasRenderer.setSteps(figureData.steps);

        // Update UI
        updateUI();
    }

    function updateUI() {
        const figureData = FIGURES_DATA[currentFigureId];
        const stepIndex = canvasRenderer.currentStepIndex;

        // Update Description
        if (stepIndex === -1) {
            descriptionElement.textContent = "Click 'Next Step' to start the geometric construction.";
        } else {
            const currentStep = figureData.steps[stepIndex];
            descriptionElement.textContent = `Step ${stepIndex + 1}: ${currentStep.description || ''}`;
        }

        // Update Buttons State
        prevBtn.disabled = stepIndex === -1;
        nextBtn.disabled = stepIndex === figureData.steps.length - 1;

        // Update Button Text
        if (stepIndex === -1) {
            nextBtn.textContent = "Start Tutorial";
        } else {
            nextBtn.textContent = "Next Step";
        }

        // Update Progress Indicator
        stepIndicator.textContent = `${stepIndex + 1} / ${figureData.steps.length}`;
    }
});
