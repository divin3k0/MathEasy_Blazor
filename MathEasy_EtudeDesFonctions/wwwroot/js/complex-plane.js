window.drawComplexPlane = (canvasId, real, imaginary) => {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas?.getContext('2d');
    if (!ctx || !Number.isFinite(real) || !Number.isFinite(imaginary)) return;

    const width = canvas.width;
    const height = canvas.height;
    const padding = 58;
    const extent = Math.max(Math.abs(real), Math.abs(imaginary), 4);
    const limit = Math.ceil(extent * 1.25);
    const unit = Math.min(
        (width - 2 * padding) / (2 * limit),
        (height - 2 * padding) / (2 * limit)
    );
    const originX = width / 2;
    const originY = height / 2;
    const toX = value => originX + value * unit;
    const toY = value => originY - value * unit;
    const pointX = toX(real);
    const pointY = toY(imaginary);
    const modulus = Math.hypot(real, imaginary);
    const theta = Math.atan2(imaginary, real);
    const degrees = theta * 180 / Math.PI;

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    ctx.fillStyle = '#374151';
    ctx.font = '13px Arial';

    for (let value = -limit; value <= limit; value++) {
        const gridX = toX(value);
        const gridY = toY(value);
        ctx.beginPath();
        ctx.moveTo(gridX, padding / 2);
        ctx.lineTo(gridX, height - padding / 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(padding / 2, gridY);
        ctx.lineTo(width - padding / 2, gridY);
        ctx.stroke();
        if (value !== 0) {
            ctx.fillText(String(value), gridX - 4, originY + 19);
            ctx.fillText(String(value), originX - 22, gridY + 4);
        }
    }

    const drawArrow = (x1, y1, x2, y2, color, lineWidth) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        const angle = Math.atan2(y2 - y1, x2 - x1);
        const length = 10;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - length * Math.cos(angle - Math.PI / 6), y2 - length * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(x2 - length * Math.cos(angle + Math.PI / 6), y2 - length * Math.sin(angle + Math.PI / 6));
        ctx.closePath();
        ctx.fill();
    };

    drawArrow(padding / 2, originY, width - padding / 2, originY, '#111827', 2);
    drawArrow(originX, height - padding / 2, originX, padding / 2, '#111827', 2);
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 16px Arial';
    ctx.fillText('Re(z)', width - padding / 2 - 45, originY - 12);
    ctx.fillText('Im(z)', originX + 12, padding / 2 + 5);
    ctx.fillText('O', originX - 17, originY + 20);

    ctx.setLineDash([6, 5]);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pointX, pointY);
    ctx.lineTo(pointX, originY);
    ctx.moveTo(pointX, pointY);
    ctx.lineTo(originX, pointY);
    ctx.stroke();
    ctx.setLineDash([]);

    drawArrow(originX, originY, pointX, pointY, '#2563eb', 3);
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(originX, originY);
    ctx.lineTo(pointX, pointY);
    ctx.stroke();
    ctx.font = 'bold 16px Arial';
    ctx.fillStyle = '#f97316';
    ctx.fillText(`|z| = ${modulus.toFixed(2)}`, (originX + pointX) / 2 + 10, (originY + pointY) / 2 - 15);

    if (modulus > 0) {
        const radius = 65;
        ctx.strokeStyle = '#16a34a';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(originX, originY, radius, 0, -theta, theta > 0);
        ctx.stroke();
        const middleAngle = -theta / 2;
        const labelX = originX + (radius + 25) * Math.cos(middleAngle);
        const labelY = originY + (radius + 25) * Math.sin(middleAngle);
        ctx.font = 'bold 16px Arial';
        ctx.fillStyle = '#16a34a';
        ctx.fillText(`θ = ${theta.toFixed(3)} rad`, labelX - 25, labelY);
        ctx.fillText(`${degrees.toFixed(2)}°`, labelX - 15, labelY + 22);
    }

    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(pointX, pointY, 6, 0, 2 * Math.PI);
    ctx.fill();
    ctx.font = 'bold 16px Arial';
    ctx.fillText(`M(${real.toFixed(2)} ; ${imaginary.toFixed(2)})`, pointX + 10, pointY - 12);
};
