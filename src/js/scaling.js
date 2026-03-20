document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('scaling-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const toggleBtn = document.getElementById('scale-toggle-btn');
  const statusLabel = document.getElementById('scale-status-label');
  
  let isScaled = false;
  
  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw axes
    ctx.strokeStyle = '#E0E0E0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(50, 250); ctx.lineTo(550, 250); // X-axis
    ctx.moveTo(50, 250); ctx.lineTo(50, 50); // Y-axis
    ctx.stroke();
    
    ctx.fillStyle = '#5F6368';
    ctx.font = '14px sans-serif';
    ctx.fillText('Salary', 510, 270);
    ctx.fillText('Age', 20, 45);
    
    if (!isScaled) {
      // Unscaled mode
      const p1 = [ {x: 150, y: 150}, {x: 160, y: 155}, {x: 140, y: 145}, {x: 155, y: 170}, {x: 145, y: 140} ];
      const p2 = [ {x: 450, y: 150}, {x: 440, y: 155}, {x: 460, y: 145}, {x: 455, y: 170}, {x: 445, y: 140} ];
      
      ctx.fillStyle = '#1D9E75';
      p1.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, Math.PI*2); ctx.fill(); });
      
      ctx.fillStyle = '#534AB7';
      p2.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, Math.PI*2); ctx.fill(); });
      
      // Draw boundaries
      ctx.strokeStyle = '#D85A30';
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(300, 50); ctx.lineTo(300, 250); ctx.stroke();
      ctx.setLineDash([]);
      
      ctx.fillStyle = '#D85A30';
      ctx.fillText('Split purely by Salary', 310, 100);
    } else {
      // Scaled mode
      const p1 = [ {x: 150, y: 80}, {x: 160, y: 90}, {x: 140, y: 70}, {x: 230, y: 75}, {x: 210, y: 90} ];
      const p2 = [ {x: 350, y: 220}, {x: 360, y: 210}, {x: 340, y: 230}, {x: 450, y: 220}, {x: 440, y: 200} ];
      
      ctx.fillStyle = '#1D9E75';
      p1.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, Math.PI*2); ctx.fill(); });
      
      ctx.fillStyle = '#534AB7';
      p2.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, Math.PI*2); ctx.fill(); });
      
      // Draw boundary
      ctx.strokeStyle = '#1D9E75';
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(50, 250); ctx.lineTo(550, 50); ctx.stroke();
      ctx.setLineDash([]);
      
      ctx.fillStyle = '#1D9E75';
      ctx.fillText('True natural groups found', 380, 100);
    }
  };
  
  draw();
  
  toggleBtn.addEventListener('click', () => {
    isScaled = !isScaled;
    if (isScaled) {
      toggleBtn.textContent = 'Show Unscaled Data';
      statusLabel.textContent = 'Scaled: Both features contribute. K-Means finds the true natural groups.';
      statusLabel.style.color = 'var(--teal)';
    } else {
      toggleBtn.textContent = 'Show Scaled Data';
      statusLabel.textContent = 'Unscaled: Salary dominates the distance calculation. Wrong clusters are found.';
      statusLabel.style.color = 'var(--coral)';
    }
    draw();
  });
});
