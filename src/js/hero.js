document.addEventListener('DOMContentLoaded', () => {
  // Hero SVG Animation
  const rawGroup = document.getElementById('hero-dots-raw');
  const clusteredGroup = document.getElementById('hero-dots-clustered');
  
  if (!rawGroup || !clusteredGroup) return;

  const dotsCount = 40;
  const colors = ['#1D9E75', '#534AB7', '#D85A30'];
  let dots = [];

  // Generate random dots
  for(let i=0; i<dotsCount; i++) {
    const cx = Math.random() * 80 - 40;
    const cy = Math.random() * 80 - 40;
    const clusterId = Math.floor(Math.random() * 3);
    dots.push({ cx, cy, clusterId });
    
    // Raw dot
    const rDot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    rDot.setAttribute('cx', cx);
    rDot.setAttribute('cy', cy);
    rDot.setAttribute('r', 3);
    rDot.setAttribute('fill', '#9AA0A6');
    rawGroup.appendChild(rDot);
    
    // Clustered dot (starts centered, then animates out)
    const cDot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    // initially same position, gray
    cDot.setAttribute('cx', cx);
    cDot.setAttribute('cy', cy);
    cDot.setAttribute('r', 3);
    cDot.setAttribute('fill', '#9AA0A6');
    cDot.style.transition = 'all 1s cubic-bezier(0.4, 0, 0.2, 1)';
    clusteredGroup.appendChild(cDot);
  }

  // Animation trigger after 2s
  setTimeout(() => {
    const clusterCenters = [
      { x: -30, y: -30 }, // Teal
      { x: 40, y: 0 },    // Purple
      { x: -10, y: 40 }   // Coral
    ];

    const cDots = clusteredGroup.querySelectorAll('circle');
    cDots.forEach((dot, i) => {
      const data = dots[i];
      const center = clusterCenters[data.clusterId];
      // small random offset from center
      const nx = center.x + (Math.random() * 20 - 10);
      const ny = center.y + (Math.random() * 20 - 10);
      
      dot.setAttribute('cx', nx);
      dot.setAttribute('cy', ny);
      dot.setAttribute('fill', colors[data.clusterId]);
    });
  }, 2000);
});
