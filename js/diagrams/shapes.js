const ARROW_HEAD_LENGTH = 8;
const ARROW_HEAD_ANGLE = 0.5;

export function box(x, y, width, height) {
  return `M${x} ${y}h${width}v${height}h${-width}z`;
}

export function arrow(fromX, fromY, toX, toY) {
  const direction = Math.atan2(toY - fromY, toX - fromX);
  const barb = (angle) => {
    const x = toX - ARROW_HEAD_LENGTH * Math.cos(direction + angle);
    const y = toY - ARROW_HEAD_LENGTH * Math.sin(direction + angle);
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  };
  return `M${fromX} ${fromY}L${toX} ${toY}M${barb(ARROW_HEAD_ANGLE)}L${toX} ${toY}L${barb(-ARROW_HEAD_ANGLE)}`;
}
