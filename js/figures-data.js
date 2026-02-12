/**
 * Data for Engineering Visualization Figures
 */

const FIGURES_DATA = {
    'figure1': {
        title: "Figure 1: Perpendicular Line to Line AB from Point P",
        description: "Construction of a perpendicular line to a given line AB from a point P on it.",
        steps: [
            {
                type: 'line',
                from: { x: 150, y: 300 },
                to: { x: 650, y: 300 },
                text: "AB",
                showPoints: true,
                fromLabel: "A",
                toLabel: "B",
                description: "Draw a straight horizontal line AB."
            },
            {
                type: 'text',
                x: 400, y: 320,
                text: "P",
                showPoints: false,
                description: "Mark a point P on the line AB."
            },
            {
                type: 'arc', // Point visualization
                center: { x: 400, y: 300 },
                radius: 2,
                startAngle: 0,
                endAngle: Math.PI * 2,
                color: 'red',
                description: "Point P"
            },
            {
                type: 'arc',
                center: { x: 400, y: 300 }, // P
                radius: 60,
                startAngle: Math.PI,
                endAngle: 0,
                color: '#6a8caf',
                description: "With P as center, draw a semicircle cutting AB at C and D."
            },
            {
                type: 'text',
                x: 330, y: 320,
                text: "C",
                description: "Intersection point C."
            },
            {
                type: 'text',
                x: 470, y: 320,
                text: "D",
                description: "Intersection point D."
            },
            {
                type: 'arc',
                center: { x: 340, y: 300 }, // C
                radius: 80,
                startAngle: -1.5,
                endAngle: -0.5,
                color: '#ff7e67',
                lineDash: [5, 5],
                description: "With C as center and radius > CP, draw an arc above AB."
            },
            {
                type: 'arc',
                center: { x: 460, y: 300 }, // D
                radius: 80,
                startAngle: -2.7,
                endAngle: -1.7,
                color: '#ff7e67',
                lineDash: [5, 5],
                description: "With D as center and same radius, draw an arc intersecting the previous arc at Q."
            },
            {
                type: 'text',
                x: 410, y: 210,
                text: "Q",
                description: "Intersection point Q."
            },
            {
                type: 'line',
                from: { x: 400, y: 300 }, // P
                to: { x: 400, y: 200 }, // Q (approx)
                color: '#333',
                lineWidth: 3,
                description: "Join PQ. This is the required perpendicular."
            }
        ]
    },
    'figure2': {
        title: "Figure 2: Constructing an Angle of 60°",
        description: "Method to construct a 60 degree angle without a protractor.",
        steps: [
            {
                type: 'line',
                from: { x: 200, y: 350 },
                to: { x: 500, y: 350 },
                text: "AB",
                showPoints: true,
                fromLabel: "A",
                toLabel: "B",
                description: "Draw a ray AB."
            },
            {
                type: 'arc',
                center: { x: 200, y: 350 }, // A
                radius: 100,
                startAngle: -1.0,
                endAngle: 0.5,
                color: '#6a8caf',
                description: "With A as center and any convenient radius, draw an arc cutting AB at C."
            },
            {
                type: 'text',
                x: 310, y: 370,
                text: "C",
                description: "Intersection point C."
            },
            {
                type: 'arc',
                center: { x: 300, y: 350 }, // C (approx dist 100 from A)
                radius: 100,
                startAngle: -2.5,
                endAngle: -1.5,
                color: '#ff7e67',
                lineDash: [5, 5],
                description: "With C as center and same radius, draw an arc cutting the previous arc at D."
            },
            {
                type: 'text',
                x: 240, y: 250,
                text: "D",
                description: "Intersection point D."
            },
            {
                type: 'line',
                from: { x: 200, y: 350 }, // A
                to: { x: 250, y: 263.4 }, // D (approx)
                color: '#333',
                lineWidth: 3,
                description: "Join AD and extend. Angle DAB is 60°."
            }
        ]
    },
    'figure3': {
        title: "Figure 3: Dividing a Circle into 6 Equal Parts",
        description: "Method to divide a circle into 6 equal sectors.",
        steps: [
            {
                type: 'arc',
                center: { x: 400, y: 250 },
                radius: 100,
                startAngle: 0,
                endAngle: Math.PI * 2,
                color: '#333',
                description: "Draw a circle with center O and radius R."
            },
            {
                type: 'text',
                x: 395, y: 255,
                text: "O",
                description: "Center O."
            },
            {
                type: 'line',
                from: { x: 400, y: 250 },
                to: { x: 500, y: 250 },
                description: "Mark a starting point A on the circumference."
            },
            {
                type: 'text',
                x: 510, y: 255,
                text: "A",
                description: "Point A."
            },
            {
                type: 'arc',
                center: { x: 500, y: 250 }, // A
                radius: 100,
                startAngle: Math.PI - 0.5,
                endAngle: Math.PI + 0.5,
                color: '#ff7e67',
                lineDash: [5, 5],
                description: "With A as center and radius R, cut the circle at B."
            },
            {
                type: 'text',
                x: 450, y: 160,
                text: "B",
                description: "Point B."
            },
            // Repeat for other points
            {
                type: 'arc',
                center: { x: 450, y: 163.4 }, // B
                radius: 100,
                startAngle: Math.PI / 2,
                endAngle: 3 * Math.PI / 2,
                color: '#ff7e67',
                lineDash: [5, 5],
                description: "With B as center and radius R, cut at C."
            },
            {
                type: 'text',
                x: 350, y: 160,
                text: "C",
                description: "Point C."
            },
            {
                type: 'arc',
                center: { x: 350, y: 163.4 }, // C
                radius: 100,
                color: '#ff7e67',
                lineDash: [5, 5],
                startAngle: Math.PI / 2,
                endAngle: 3 * Math.PI / 2,
                description: "Repeat to find D, E, F."
            },
            {
                type: 'text',
                x: 300, y: 255,
                text: "D",
                description: "Point D."
            },
            {
                type: 'text',
                x: 350, y: 345,
                text: "E",
                description: "Point E."
            },
            {
                type: 'text',
                x: 450, y: 345,
                text: "F",
                description: "Point F."
            },
            {
                type: 'line',
                from: { x: 400, y: 250 }, to: { x: 450, y: 163.4 },
                color: '#333', lineWidth: 1, description: "Join points to center."
            },
            {
                type: 'line',
                from: { x: 400, y: 250 }, to: { x: 350, y: 163.4 },
                color: '#333', lineWidth: 1, description: "Join points to center."
            },
            {
                type: 'line',
                from: { x: 400, y: 250 }, to: { x: 300, y: 250 },
                color: '#333', lineWidth: 1, description: "Join points to center."
            },
            {
                type: 'line',
                from: { x: 400, y: 250 }, to: { x: 350, y: 336.6 },
                color: '#333', lineWidth: 1, description: "Join points to center."
            },
            {
                type: 'line',
                from: { x: 400, y: 250 }, to: { x: 450, y: 336.6 },
                color: '#333', lineWidth: 1, description: "Join points to center."
            },
        ]
    },
    'figure4': {
        title: "Figure 4: Tangent to a Circle",
        description: "Construct a tangent to a circle from a point P outside it.",
        steps: [
            {
                type: 'arc', center: { x: 300, y: 250 }, radius: 80, startAngle: 0, endAngle: Math.PI * 2,
                color: '#333', description: "Draw the given circle with center O."
            },
            { type: 'text', x: 290, y: 255, text: "O", description: "Center O." },
            { type: 'text', x: 500, y: 255, text: "P", description: "Mark point P outside." },
            {
                type: 'line', from: { x: 300, y: 250 }, to: { x: 500, y: 250 },
                description: "Join OP."
            },
            {
                type: 'line', from: { x: 400, y: 240 }, to: { x: 400, y: 260 },
                color: 'red', description: "Bisect OP at M."
            },
            { type: 'text', x: 400, y: 270, text: "M", description: "Midpoint M." },
            {
                type: 'arc', center: { x: 400, y: 250 }, radius: 100, startAngle: 0, endAngle: Math.PI * 2,
                color: '#6a8caf', lineDash: [5, 5], description: "With M as center and MO as radius, draw a circle cutting given circle at T1 and T2."
            },
            { type: 'text', x: 340, y: 180, text: "T1", description: "Tangent point T1." },
            { type: 'text', x: 340, y: 320, text: "T2", description: "Tangent point T2." },
            {
                type: 'line', from: { x: 500, y: 250 }, to: { x: 325, y: 175 }, // Approx T1
                lineWidth: 2, color: '#333', description: "Join PT1. This is the required tangent."
            },
            {
                type: 'line', from: { x: 500, y: 250 }, to: { x: 325, y: 325 }, // Approx T2
                lineWidth: 2, color: '#333', description: "Join PT2. This is the second tangent."
            }
        ]
    },
    'figure5': {
        title: "Figure 5: Dividing a Line into Equal Parts",
        description: "Divide a line AB into 5 equal parts.",
        steps: [
            {
                type: 'line', from: { x: 200, y: 200 }, to: { x: 500, y: 200 },
                showPoints: true, fromLabel: "A", toLabel: "B",
                description: "Draw line AB."
            },
            {
                type: 'line', from: { x: 200, y: 200 }, to: { x: 450, y: 400 },
                color: '#6a8caf', description: "Draw a line AC at any acute angle to AB."
            },
            {
                type: 'arc', center: { x: 200, y: 200 }, radius: 40, startAngle: 0, endAngle: 1,
                color: '#ff7e67', lineDash: [2, 2], description: "Mark 5 equal divisions on AC: 1, 2, 3, 4, 5."
            },
            { type: 'text', x: 230, y: 235, text: "1" },
            { type: 'text', x: 260, y: 270, text: "2" },
            { type: 'text', x: 290, y: 305, text: "3" },
            { type: 'text', x: 320, y: 340, text: "4" },
            { type: 'text', x: 350, y: 375, text: "5" },
            {
                type: 'line', from: { x: 350, y: 360 }, to: { x: 500, y: 200 }, // 5 to B
                lineDash: [5, 5], description: "Join 5 to B."
            },
            // Parallel lines
            { type: 'line', from: { x: 320, y: 328 }, to: { x: 440, y: 200 }, lineDash: [2, 2], description: "Draw lines parallel to 5B from 4, 3, 2, 1." },
            { type: 'line', from: { x: 290, y: 296 }, to: { x: 380, y: 200 }, lineDash: [2, 2] },
            { type: 'line', from: { x: 260, y: 264 }, to: { x: 320, y: 200 }, lineDash: [2, 2] },
            { type: 'line', from: { x: 230, y: 232 }, to: { x: 260, y: 200 }, lineDash: [2, 2], description: "The points on AB divide it into 5 equal parts." }
        ]
    },
    'figure7': {
        title: "Figure 7: Constructing a Regular Pentagon",
        description: "Construct a regular pentagon given side length.",
        steps: [
            {
                type: 'line', from: { x: 300, y: 350 }, to: { x: 400, y: 350 },
                showPoints: true, fromLabel: "A", toLabel: "B",
                description: "Draw side AB."
            },
            {
                type: 'line', from: { x: 400, y: 350 }, to: { x: 400, y: 250 },
                lineDash: [5, 5],
                description: "Draw perpendicular at B."
            },
            {
                type: 'arc', center: { x: 400, y: 350 }, radius: 100, startAngle: Math.PI, endAngle: 1.5 * Math.PI,
                color: '#6a8caf', description: "With B as center and radius AB, draw arc AC cutting perp at P."
            },
            { type: 'text', x: 410, y: 250, text: "P" },
            {
                type: 'line', from: { x: 300, y: 350 }, to: { x: 400, y: 250 }, // A to P
                lineDash: [5, 5], description: "Join AP."
            },
            {
                type: 'arc', center: { x: 350, y: 300 }, radius: 71, startAngle: 0, endAngle: Math.PI * 2, // Midpoint of AP
                color: 'rgba(0,0,0,0.1)', description: "Bisect AP (method omitted). Locate M."
            },
            {
                type: 'arc', center: { x: 350, y: 350 }, radius: 50, startAngle: Math.PI, endAngle: 0, // Midpoint of AB
                color: '#ff7e67', lineDash: [5, 5], description: "Construct perpendicular bisector of AB to find center O (intersection)."
            },
            { type: 'text', x: 350, y: 200, text: "O", description: "O is the center of the circumscribing circle." },
            {
                type: 'arc', center: { x: 350, y: 205 }, radius: 155, startAngle: 0, endAngle: Math.PI * 2,
                color: '#ddd', description: "Draw circle with center O and radius OA."
            },
            {
                type: 'line', from: { x: 300, y: 350 }, to: { x: 400, y: 350 }, lineWidth: 3, description: "Mark off arcs equal to AB on circle."
            },
            {
                type: 'line', from: { x: 400, y: 350 }, to: { x: 485, y: 275 }, lineWidth: 3, description: "Side 2"
            },
            {
                type: 'line', from: { x: 485, y: 275 }, to: { x: 430, y: 170 }, lineWidth: 3, description: "Side 3"
            },
            {
                type: 'line', from: { x: 430, y: 170 }, to: { x: 270, y: 170 }, lineWidth: 3, description: "Side 4"
            },
            {
                type: 'line', from: { x: 270, y: 170 }, to: { x: 300, y: 350 }, lineWidth: 3, description: "Side 5"
            }

        ]
    }
};
