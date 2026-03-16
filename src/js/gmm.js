document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('gmm-canvas');
  const slider = document.getElementById('overlap-slider');
  if(!canvas || !slider) return;
  const ctx = canvas.getContext('2d');
  
  // Base configuration
  const c1y = 100, c2y = 100;
  
  function drawGMM(overlap) {
    ctx.clearRect(0,0, canvas.width, canvas.height);
    
    // overlap 0 -> well separated (c1x=200, c2x=400)
    // overlap 100 -> heavily overlap (c1x=280, c2x=320)
    let separation = 200 - (overlap * 1.5);
    let c1x = 300 - separation / 2;
    let c2x = 300 + separation / 2;
    
    // Draw gaussians as ellipses
    ctx.fillStyle = 'rgba(29, 158, 117, 0.2)'; // Teal
    ctx.beginPath(); ctx.ellipse(c1x, c1y, 70, 50, 0, 0, 2*Math.PI); ctx.fill();
    ctx.lineWidth = 1; ctx.strokeStyle = '#1D9E75'; ctx.stroke();
    
    ctx.fillStyle = 'rgba(83, 74, 183, 0.2)'; // Purple
    ctx.beginPath(); ctx.ellipse(c2x, c2y, 70, 50, 0, 0, 2*Math.PI); ctx.fill();
    ctx.strokeStyle = '#534AB7'; ctx.stroke();

    // 3 Fixed points
    let p1 = {x: 200, y: 100};
    let p2 = {x: 300, y: 100};
    let p3 = {x: 400, y: 100};
    
    let drawPoint = (p) => {
      // Calc prob based on distance to centers (mock gaussian PDF)
      let d1 = Math.abs(p.x - c1x);
      let d2 = Math.abs(p.x - c2x);
      let w1 = Math.exp(-0.001 * d1 * d1);
      let w2 = Math.exp(-0.001 * d2 * d2);
      let sum = w1 + w2;
      let prob1 = w1 / sum;
      let prob2 = w2 / sum;
      
      // Draw pie
      let angle = prob1 * 2 * Math.PI;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.arc(p.x, p.y, 8, 0, angle);
      ctx.fillStyle = '#1D9E75';
      ctx.fill();
      
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.arc(p.x, p.y, 8, angle, 2*Math.PI);
      ctx.fillStyle = '#534AB7';
      ctx.fill();

      return {p1: (prob1*100).toFixed(0), p2: (prob2*100).toFixed(0)};
    };

    let p1Res = drawPoint(p1);
    let p2Res = drawPoint(p2);
    let p3Res = drawPoint(p3);
    
    document.getElementById('p1-teal').innerText = p1Res.p1 + '%';
    document.getElementById('p1-purple').innerText = p1Res.p2 + '%';
    document.getElementById('p2-teal').innerText = p2Res.p1 + '%';
    document.getElementById('p2-purple').innerText = p2Res.p2 + '%';
    document.getElementById('p3-teal').innerText = p3Res.p1 + '%';
    document.getElementById('p3-purple').innerText = p3Res.p2 + '%';
  }

  slider.addEventListener('input', (e) => drawGMM(parseInt(e.target.value)));
  drawGMM(0);
});
