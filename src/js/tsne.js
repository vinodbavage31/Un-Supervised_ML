document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('tsne-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  
  const slider = document.getElementById('perplexity-slider');
  const val = document.getElementById('perplexity-val');
  const runBtn = document.getElementById('tsne-run-btn');
  const progress = document.getElementById('tsne-progress');
  const iterText = document.getElementById('tsne-iter');
  
  const colors = ['#1D9E75', '#534AB7', '#D85A30', '#BA7517'];
  let points = [];
  
  // pre-generate 4 clusters
  for(let c=0; c<4; c++) {
    for(let i=0; i<15; i++) {
      points.push({
        cluster: c,
        x: Math.random(),
        y: Math.random(),
        vx: 0, vy: 0
      });
    }
  }

  let iter = 250;
  
  function attractAndRepel(perp) {
    // Fake t-SNE dynamics based on perplexity
    const centers = [
      {x: 100, y: 100}, {x: 500, y: 100}, {x: 100, y: 200}, {x: 500, y: 200}
    ];
    
    // Apply center force if p ~ 30 (sweet spot)
    // Smeared outward if p = 100
    // Fragmented / random if p = 5
    
    let centerPull = perp > 50 ? 0 : 0.05; // sweet spot pulling to clean centers
    if (perp < 15) centerPull = 0.005; // breaks down
    
    let smear = perp > 70 ? 0.05 : 0;
    
    points.forEach(p => {
      let cDistX = centers[p.cluster].x - p.x;
      let cDistY = centers[p.cluster].y - p.y;
      
      p.vx += cDistX * centerPull + (Math.random()-0.5)*10*(30/perp); 
      p.vy += cDistY * centerPull + (Math.random()-0.5)*10*(30/perp);
      
      if(smear > 0) {
        p.vx += (300 - p.x) * -0.01; // push outward
        p.vy += (150 - p.y) * -0.01;
      }
      
      p.vx *= 0.8; // friction
      p.vy *= 0.8;
      
      p.x += p.vx;
      p.y += p.vy;
      
      // bounds
      if(p.x < 10) p.x = 10; if(p.x > 590) p.x = 590;
      if(p.y < 10) p.y = 10; if(p.y > 290) p.y = 290;
    });
  }

  function draw() {
    ctx.clearRect(0,0, canvas.width, canvas.height);
    points.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, 2*Math.PI);
      ctx.fillStyle = colors[p.cluster];
      ctx.fill();
    });
  }
  
  function loop() {
    let p = parseInt(slider.value);
    val.innerText = p;
    
    if (iter < 250) {
      iterText.innerText = Math.floor(iter);
      progress.style.width = (iter/250)*100 + '%';
      attractAndRepel(p);
      iter += 2; // speed up visually
    } else {
      iterText.innerText = 250;
      progress.style.width = '100%';
      // slight continuous morphing
      attractAndRepel(p);
    }
    
    draw();
    requestAnimationFrame(loop);
  }

  runBtn.addEventListener('click', () => {
    iter = 0;
    // slightly randomize positions to re-run
    points.forEach(p => {
      p.x = 300 + (Math.random()-0.5)*100;
      p.y = 150 + (Math.random()-0.5)*100;
    });
  });

  // initial setup
  points.forEach((p, i) => {
    let c = p.cluster;
    let bX = c%2===0 ? 150 : 450;
    let bY = c<2 ? 100 : 200;
    p.x = bX + (Math.random()-0.5)*50;
    p.y = bY + (Math.random()-0.5)*50;
  });

  loop();
});
