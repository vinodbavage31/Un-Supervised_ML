document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('dbscan-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  
  const epsSlider = document.getElementById('eps-slider');
  const minSamplesSlider = document.getElementById('min-samples-slider');
  const epsVal = document.getElementById('eps-val');
  const minSamplesVal = document.getElementById('min-samples-val');
  const clustersCount = document.getElementById('dbscan-clusters-count');
  const noiseCount = document.getElementById('dbscan-noise-count');

  // Predefined points
  // Scale points to 0-1 range for distance calc, but render scaled up
  const points = [
    // Ring shape
    {x:0.3, y:0.3}, {x:0.4, y:0.25}, {x:0.5, y:0.2}, {x:0.6, y:0.25}, {x:0.7, y:0.3},
    {x:0.75, y:0.4}, {x:0.75, y:0.5}, {x:0.7, y:0.6}, {x:0.6, y:0.65}, {x:0.5, y:0.7},
    {x:0.4, y:0.65}, {x:0.3, y:0.6}, {x:0.25, y:0.5}, {x:0.25, y:0.4},
    // Inner Blob
    {x:0.5, y:0.4}, {x:0.52, y:0.45}, {x:0.48, y:0.47}, {x:0.5, y:0.5},
    {x:0.55, y:0.48}, {x:0.45, y:0.42}, {x:0.47, y:0.52}, {x:0.53, y:0.53},
    // Noise
    {x:0.1, y:0.1}, {x:0.9, y:0.8}, {x:0.8, y:0.1}, {x:0.15, y:0.85}
  ];

  function runDBSCAN(eps, minSamples) {
    let labels = new Array(points.length).fill("UNCLASSIFIED");
    let c = 0;
    
    function getRegion(pointIdx) {
      let neighbors = [];
      points.forEach((p2, i2) => {
        let p1 = points[pointIdx];
        let d = Math.hypot(p1.x - p2.x, p1.y - p2.y);
        if (d <= eps) neighbors.push(i2);
      });
      return neighbors;
    }

    for (let p=0; p < points.length; p++) {
      if (labels[p] !== "UNCLASSIFIED") continue;
      
      let neighbors = getRegion(p);
      if (neighbors.length < minSamples) {
        labels[p] = "NOISE";
      } else {
        c++;
        labels[p] = c;
        let pIndex = 0;
        while(pIndex < neighbors.length) {
          let np = neighbors[pIndex];
          if (labels[np] === "NOISE") labels[np] = c;
          if (labels[np] === "UNCLASSIFIED") {
            labels[np] = c;
            let newNeighbors = getRegion(np);
            if (newNeighbors.length >= minSamples) {
              neighbors = neighbors.concat(newNeighbors);
            }
          }
          pIndex++;
        }
      }
    }
    return labels;
  }

  function render() {
    let eps = parseFloat(epsSlider.value);
    let minSamples = parseInt(minSamplesSlider.value);
    epsVal.innerText = eps.toFixed(2);
    minSamplesVal.innerText = minSamples;

    let labels = runDBSCAN(eps, minSamples);
    
    let uniqueC = new Set();
    let nCount = 0;
    labels.forEach(l => {
      if(l === "NOISE") nCount++;
      else uniqueC.add(l);
    });
    
    clustersCount.innerText = uniqueC.size;
    noiseCount.innerText = nCount;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const colors = ['#1D9E75', '#D85A30', '#534AB7', '#BA7517', '#eab308'];
    
    points.forEach((p, i) => {
      let l = labels[i];
      let cx = p.x * canvas.width;
      let cy = p.y * canvas.height;
      
      if (l === "NOISE") {
        ctx.strokeStyle = '#9AA0A6';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx-4, cy-4); ctx.lineTo(cx+4, cy+4);
        ctx.moveTo(cx+4, cy-4); ctx.lineTo(cx-4, cy+4);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(cx, cy, 6, 0, 2*Math.PI);
        ctx.fillStyle = colors[(l-1) % colors.length];
        ctx.fill();
      }
    });
  }

  epsSlider.addEventListener('input', render);
  minSamplesSlider.addEventListener('input', render);
  render();
});
