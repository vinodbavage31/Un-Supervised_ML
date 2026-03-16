document.addEventListener('DOMContentLoaded', () => {
  // --- K-MEANS STEPPER ---
  const kCanvas = document.getElementById('kmeans-stepper-canvas');
  if (!kCanvas) return;
  const ctx = kCanvas.getContext('2d');
  
  const colors = ['#1D9E75', '#D85A30', '#534AB7'];
  const labels = [
    "K=3 cross markers placed randomly — just initial guesses",
    "Each point colored by nearest centroid",
    "Centroids move to the average position of their cluster",
    "Some points may switch clusters after centroids moved",
    "No more changes — K-Means has found 3 clusters"
  ];
  
  // Data points in 3 obvious clusters
  let points = [
    // Top Left
    {x: 100, y: 80}, {x: 120, y: 90}, {x: 110, y: 110}, {x: 80, y: 100}, {x: 130, y: 70},
    // Bottom Left
    {x: 150, y: 220}, {x: 130, y: 240}, {x: 160, y: 250}, {x: 140, y: 210}, {x: 170, y: 230},
    // Right
    {x: 450, y: 150}, {x: 470, y: 140}, {x: 460, y: 170}, {x: 440, y: 160}, {x: 480, y: 155}
  ];
  points.forEach(p => p.cluster = -1);
  
  // Hardcoded steps to ensure pedagogical clarity
  const stepsData = [
    // Step 0: Random centroids
    {
      centroids: [{x: 300, y: 50}, {x: 350, y: 250}, {x: 50, y: 150}],
      assignPoints: false, moveCentroids: false, drawEllipses: false
    },
    // Step 1: Assign
    {
      centroids: [{x: 300, y: 50}, {x: 350, y: 250}, {x: 50, y: 150}],
      assignPoints: true, moveCentroids: false, drawEllipses: false
    },
    // Step 2: Move
    {
      centroids: [{x: 334, y: 113}, {x: 236, y: 200}, {x: 110, y: 90}], // Approx averages of initial assigned
      assignPoints: true, moveCentroids: true, drawEllipses: false
    },
    // Step 3: Reassign
    {
      centroids: [{x: 460, y: 155}, {x: 150, y: 230}, {x: 108, y: 90}], // Almost final
      assignPoints: true, moveCentroids: false, drawEllipses: false
    },
    // Step 4: Converged
    {
      centroids: [{x: 460, y: 155}, {x: 150, y: 230}, {x: 108, y: 90}],
      assignPoints: true, moveCentroids: false, drawEllipses: true
    }
  ];

  let currentStep = 0;
  
  function drawStepper() {
    ctx.clearRect(0, 0, kCanvas.width, kCanvas.height);
    const state = stepsData[currentStep];
    
    // Nearest neighbor assignment
    if (state.assignPoints) {
      points.forEach(p => {
        let minDist = Infinity;
        let cIdx = -1;
        state.centroids.forEach((c, idx) => {
          let dist = Math.hypot(p.x - c.x, p.y - c.y);
          if (dist < minDist) { minDist = dist; cIdx = idx; }
        });
        p.cluster = cIdx;
      });
    } else {
      points.forEach(p => p.cluster = -1);
    }
    
    // Draw Ellipses if converged
    if(state.drawEllipses) {
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      // Top Left
      ctx.strokeStyle = colors[2]; // assuming 3rd centroid matched here
      ctx.beginPath(); ctx.ellipse(108, 90, 40, 30, 0, 0, 2*Math.PI); ctx.stroke();
      // Bottom Left
      ctx.strokeStyle = colors[1];
      ctx.beginPath(); ctx.ellipse(150, 230, 40, 30, 0, 0, 2*Math.PI); ctx.stroke();
      // Right
      ctx.strokeStyle = colors[0];
      ctx.beginPath(); ctx.ellipse(460, 155, 40, 30, 0, 0, 2*Math.PI); ctx.stroke();
      ctx.setLineDash([]);
    }

    // Draw points
    points.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 6, 0, 2*Math.PI);
      ctx.fillStyle = p.cluster === -1 ? '#9AA0A6' : colors[p.cluster];
      ctx.fill();
    });

    // Draw centroids
    state.centroids.forEach((c, idx) => {
      ctx.strokeStyle = colors[idx];
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(c.x - 10, c.y - 10); ctx.lineTo(c.x + 10, c.y + 10);
      ctx.moveTo(c.x + 10, c.y - 10); ctx.lineTo(c.x - 10, c.y + 10);
      ctx.stroke();
    });
    
    // UI Updates
    document.getElementById('kmeans-step-label').innerText = labels[currentStep];
    document.getElementById('kmeans-prev').disabled = currentStep === 0;
    document.getElementById('kmeans-next').disabled = currentStep === 4;
    
    document.querySelectorAll('#kmeans-dots .stepper-dot').forEach((d, i) => {
      d.className = 'stepper-dot' + (i === currentStep ? ' active' : '');
    });
  }

  document.getElementById('kmeans-prev').addEventListener('click', () => {
    if(currentStep > 0) { currentStep--; drawStepper(); }
  });
  document.getElementById('kmeans-next').addEventListener('click', () => {
    if(currentStep < 4) { currentStep++; drawStepper(); }
  });
  drawStepper();

  // --- ELBOW CHART & K-SLIDER ---
  const elbowCanvas = document.getElementById('elbowChart');
  const kSlider = document.getElementById('k-slider');
  const dCanvas = document.getElementById('kmeans-dynamic-canvas');
  if(!elbowCanvas || !kSlider || !dCanvas) return;
  const dCtx = dCanvas.getContext('2d');

  const K_values = [1, 2, 3, 4, 5, 6, 7, 8];
  const inertias = [9200, 5800, 2200, 1700, 1450, 1280, 1180, 1100];
  
  let elbowChart = new Chart(elbowCanvas, {
    type: 'line',
    data: {
      labels: K_values,
      datasets: [{
        label: 'Inertia',
        data: inertias,
        borderColor: '#534AB7',
        tension: 0.1,
        pointBackgroundColor: inertias.map((_, i) => i === 2 ? '#D85A30' : '#534AB7'),
        pointRadius: inertias.map((_, i) => i === 2 ? 8 : 4)
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: true, title: {display: true, text: 'Inertia'} }, x: { title: {display: true, text: 'K'} } },
      plugins: { legend: {display: false} }
    }
  });

  // Dynamic K-Means Logic for slider
  // 18 points fixed
  const dPoints = [
    {x:100, y:50}, {x:120, y:60}, {x:110, y:80}, {x:90, y:70}, {x:130, y:40}, {x:140, y:70},
    {x:400, y:150}, {x:420, y:140}, {x:410, y:170}, {x:390, y:160}, {x:430, y:130}, {x:440, y:160},
    {x:250, y:150}, {x:230, y:140}, {x:260, y:170}, {x:240, y:160}, {x:270, y:130}, {x:280, y:160}
  ];

  function runKMeans(k) {
    // Basic k-means for visualization
    let centroids = [];
    for(let i=0; i<k; i++) centroids.push({...dPoints[i * Math.floor(dPoints.length/k)]});
    
    let assignments = new Array(dPoints.length).fill(-1);
    let changed = true;
    let iters = 0;
    while(changed && iters < 20) {
      changed = false;
      let sums = Array(k).fill(0).map(()=>({x:0, y:0, c:0}));
      
      dPoints.forEach((p, pi) => {
        let minDist = Infinity; let minId = 0;
        centroids.forEach((c, ci) => {
          let d = Math.hypot(p.x - c.x, p.y - c.y);
          if(d < minDist) { minDist = d; minId = ci; }
        });
        if(assignments[pi] !== minId) changed = true;
        assignments[pi] = minId;
        sums[minId].x += p.x; sums[minId].y += p.y; sums[minId].c++;
      });
      
      centroids.forEach((c, ci) => {
        if(sums[ci].c > 0) { c.x = sums[ci].x/sums[ci].c; c.y = sums[ci].y/sums[ci].c; }
      });
      iters++;
    }
    
    // Draw
    dCtx.clearRect(0,0, dCanvas.width, dCanvas.height);
    const dynColors = ['#1D9E75', '#D85A30', '#534AB7', '#BA7517', '#eab308', '#ec4899', '#06b6d4', '#8b5cf6'];
    dPoints.forEach((p, i) => {
      dCtx.beginPath(); dCtx.arc(p.x, p.y, 6, 0, 2*Math.PI);
      dCtx.fillStyle = dynColors[assignments[i]]; dCtx.fill();
    });
  }

  kSlider.addEventListener('input', (e) => {
    const k = parseInt(e.target.value);
    document.getElementById('k-slider-val').innerText = k;
    
    // update chart
    elbowChart.data.datasets[0].pointBackgroundColor = K_values.map(v => v === k ? '#D85A30' : '#534AB7');
    elbowChart.data.datasets[0].pointRadius = K_values.map(v => v === k ? 8 : 4);
    elbowChart.update();
    
    runKMeans(k);
  });
  runKMeans(3); // init

  // --- SILHOUETTE CHART ---
  const silCanvas = document.getElementById('silhouetteChart');
  if(silCanvas) {
    new Chart(silCanvas, {
      type: 'bar',
      data: {
        labels: ['K=2', 'K=3', 'K=4', 'K=5', 'K=6'],
        datasets: [{
          label: 'Silhouette Score',
          data: [0.51, 0.72, 0.48, 0.42, 0.35],
          backgroundColor: ['#E0E0E0', '#1D9E75', '#E0E0E0', '#E0E0E0', '#E0E0E0']
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: {display: false} },
        scales: { y: { min: 0, max: 1 } }
      }
    });
  }
});
