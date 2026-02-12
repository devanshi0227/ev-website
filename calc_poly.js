
const A = { x: 350, y: 400 };
const B = { x: 450, y: 400 };

// Centers
const C5 = { x: 400, y: 331.7 };
const C6 = { x: 400, y: 313.4 };
const C7 = { x: 400, y: 295.1 };
const C8 = { x: 400, y: 276.8 };

function getDist(p1, p2) {
    return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
}

function getAngle(center, point) {
    return Math.atan2(point.y - center.y, point.x - center.x);
}

function generatePolygon(center, sides, color, name) {
    const radius = getDist(center, A);
    const startAngle = getAngle(center, A);
    const angleStep = (2 * Math.PI) / sides;

    const points = [];
    for (let i = 0; i <= sides; i++) {
        const theta = startAngle + i * angleStep;
        points.push({
            x: center.x + radius * Math.cos(theta),
            y: center.y + radius * Math.sin(theta)
        });
    }

    const steps = [];
    // Circle
    steps.push({
        type: 'arc',
        center: center,
        radius: radius,
        startAngle: 0,
        endAngle: Math.PI * 2,
        color: color,
        description: `Circle with Center ${sides} (Radius ${sides}-A).`
    });

    // Sides
    for (let i = 0; i < sides; i++) {
        const p1 = points[i];
        const p2 = points[i + 1];
        steps.push({
            type: 'line',
            from: { x: Number(p1.x.toFixed(1)), y: Number(p1.y.toFixed(1)) },
            to: { x: Number(p2.x.toFixed(1)), y: Number(p2.y.toFixed(1)) },
            lineWidth: 3,
            color: color,
            description: i === sides - 1 ? `${name} Complete` : `Side ${i + 1}`
        });
    }
    return steps;
}

const pentagon = generatePolygon(C5, 5, '#ff7e67', "Pentagon");
const hexagon = generatePolygon(C6, 6, '#4CAF50', "Hexagon");
const heptagon = generatePolygon(C7, 7, '#9C27B0', "Heptagon");
const octagon = generatePolygon(C8, 8, '#FF5722', "Octagon");

console.log(JSON.stringify([...pentagon, ...hexagon, ...heptagon, ...octagon], null, 2));
