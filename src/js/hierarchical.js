document.addEventListener('DOMContentLoaded', () => {
  const cutSlider = document.getElementById('cut-slider');
  const cutClustersInfo = document.getElementById('cut-clusters');
  const cutLine = document.getElementById('cut-line');
  
  const linkA = document.querySelectorAll('.link-A'); // P1,P2,P3 (merged at 220, 180)
  const linkB = document.querySelectorAll('.link-B'); // P4,P5,P6,P7 (merged at 240, 230, 150)
  const linkC = document.querySelectorAll('.link-C'); // P8, P9 (merged at 160)
  const linkAB = document.querySelectorAll('.link-AB'); // A+B (merged at 90)
  const linkABC = document.querySelectorAll('.link-ABC'); // AB+C (merged at 30)

  // Map cut level [0, 100] to SVG Y coordinate [300, 0]
  // Cut slider 100 = bottom (Y=280), Cut slider 0 = top (Y=10)
  
  if(!cutSlider) return;

  cutSlider.addEventListener('input', (e) => {
    let val = parseInt(e.target.value);
    let yPos = 280 - (val / 100) * 270;
    cutLine.setAttribute('y1', yPos);
    cutLine.setAttribute('y2', yPos);

    // Default gray
    linkA.forEach(l => l.setAttribute('stroke', '#E0E0E0'));
    linkB.forEach(l => l.setAttribute('stroke', '#E0E0E0'));
    linkC.forEach(l => l.setAttribute('stroke', '#E0E0E0'));
    linkAB.forEach(l => l.setAttribute('stroke', '#E0E0E0'));
    linkABC.forEach(l => l.setAttribute('stroke', '#E0E0E0'));
    
    let clusters = 1;
    
    if (yPos > 260) {
      clusters = 9; // all separate
    } else if (yPos > 240) {
      clusters = 8;
    } else if (yPos > 220) {
      clusters = 7;
    } else if (yPos > 180) {
      clusters = 6;
      linkA.forEach(l => l.setAttribute('stroke', '#1D9E75'));
    } else if (yPos > 160) {
      clusters = 5;
      linkA.forEach(l => l.setAttribute('stroke', '#1D9E75'));
      linkB.forEach(l => l.setAttribute('stroke', '#D85A30'));
    } else if (yPos > 150) {
      clusters = 4;
      linkA.forEach(l => l.setAttribute('stroke', '#1D9E75'));
      linkB.forEach(l => l.setAttribute('stroke', '#D85A30'));
      linkC.forEach(l => l.setAttribute('stroke', '#534AB7'));
    } else if (yPos > 90) {
      clusters = 3;
      linkA.forEach(l => l.setAttribute('stroke', '#1D9E75'));
      linkB.forEach(l => l.setAttribute('stroke', '#D85A30'));
      linkC.forEach(l => l.setAttribute('stroke', '#534AB7'));
    } else if (yPos > 30) {
      clusters = 2;
      linkA.forEach(l => l.setAttribute('stroke', '#1D9E75'));
      linkB.forEach(l => l.setAttribute('stroke', '#1D9E75'));
      linkAB.forEach(l => l.setAttribute('stroke', '#1D9E75'));
      linkC.forEach(l => l.setAttribute('stroke', '#534AB7'));
    } else {
      clusters = 1;
      linkA.forEach(l => l.setAttribute('stroke', '#1D9E75'));
      linkB.forEach(l => l.setAttribute('stroke', '#1D9E75'));
      linkC.forEach(l => l.setAttribute('stroke', '#1D9E75'));
      linkAB.forEach(l => l.setAttribute('stroke', '#1D9E75'));
      linkABC.forEach(l => l.setAttribute('stroke', '#1D9E75'));
    }

    cutClustersInfo.innerText = clusters;
  });
  
  // init
  cutSlider.dispatchEvent(new Event('input'));
});
