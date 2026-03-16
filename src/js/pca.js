document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('pca-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const toggle1D = document.getElementById('pca-toggle-1d');
  const toggle2D = document.getElementById('pca-toggle-2d');
  const compsSlider = document.getElementById('pca-components-slider');
  
  let points = [];
  // Gen elongated cloud
  for(let i=0; i<30; i++) {
    let t = (Math.random() - 0.5) * 400; // spread along PC1
    let n = (Math.random() - 0.5) * 60;  // spread along PC2
    let angle = -Math.PI / 6; // 30 degrees
    let x = 300 + t * Math.cos(angle) - n * Math.sin(angle);
    let y = 150 + t * Math.sin(angle) + n * Math.cos(angle);
    points.push({x, y, origX: x, origY: y, t, n, angle});
  }

  let mode = '2D';

  function draw() {
    ctx.clearRect(0,0, canvas.width, canvas.height);
    
    let angle = -Math.PI / 6;
    
    // Draw PC lines
    if(mode === '2D') {
      ctx.strokeStyle = '#E0E0E0'; ctx.lineWidth = 2;
      ctx.beginPath(); // PC1
      ctx.moveTo(300 - 250*Math.cos(angle), 150 - 250*Math.sin(angle));
      ctx.lineTo(300 + 250*Math.cos(angle), 150 + 250*Math.sin(angle));
      ctx.stroke();
      
      ctx.beginPath(); // PC2
      ctx.moveTo(300 + 100*Math.sin(angle), 150 - 100*Math.cos(angle));
      ctx.lineTo(300 - 100*Math.sin(angle), 150 + 100*Math.cos(angle));
      ctx.stroke();
    }

    // Draw Points
    points.forEach(p => {
      let targetX, targetY;
      if(mode === '1D') {
        targetX = 300 + p.t * Math.cos(angle);
        targetY = 150 + p.t * Math.sin(angle);
      } else {
        targetX = p.origX;
        targetY = p.origY;
      }
      
      // smooth movement logic
      p.x += (targetX - p.x) * 0.1;
      p.y += (targetY - p.y) * 0.1;
      
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5, 0, 2*Math.PI);
      ctx.fillStyle = '#534AB7';
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  toggle1D.addEventListener('click', () => { mode = '1D'; compsSlider.value = 1; document.getElementById('pca-components-val').innerText = 1; });
  toggle2D.addEventListener('click', () => { mode = '2D'; compsSlider.value = 2; document.getElementById('pca-components-val').innerText = 2; });
  compsSlider.addEventListener('input', (e) => {
    let v = e.target.value;
    document.getElementById('pca-components-val').innerText = v;
    mode = v == 1 ? '1D' : '2D';
  });

  draw();

  // PCA Variance Chart
  const vChartCanvas = document.getElementById('pcaVarianceChart');
  if(vChartCanvas) {
    new Chart(vChartCanvas, {
      type: 'bar',
      data: {
        labels: ['PC1', 'PC2', 'PC3', 'PC4', 'PC5'],
        datasets: [
          {
            type: 'line',
            label: 'Cumulative Variance',
            data: [78, 93, 97, 99, 100],
            borderColor: '#D85A30', borderWidth: 2, fill: false, tension: 0.1
          },
          {
            type: 'bar',
            label: 'Explained Variance',
            data: [78, 15, 4, 2, 1],
            backgroundColor: '#534AB7'
          }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        scales: { y: { min: 0, max: 100, title: {display: true, text: '% Variance'} } },
        plugins: {
          annotation: {
            annotations: {
              line1: { type: 'line', yMin: 95, yMax: 95, borderColor: '#9AA0A6', borderDash: [5,5], borderWidth: 2, label: { content: '95% threshold', display: true } }
            }
          }
        }
      }
    });
  }
});
