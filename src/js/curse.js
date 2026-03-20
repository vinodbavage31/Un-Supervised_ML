document.addEventListener('DOMContentLoaded', () => {
  const slider = document.getElementById('curse-dim-slider');
  if (!slider) return;
  const valLabel = document.getElementById('curse-dim-val');
  const readout = document.getElementById('curse-readout');
  const box = document.getElementById('curse-box');

  slider.addEventListener('input', (e) => {
    const d = parseInt(e.target.value);
    valLabel.textContent = d;
    
    // Calculate required edge length to capture 10% volume
    const requiredLength = Math.pow(0.10, 1/d);
    const percentage = (requiredLength * 100).toFixed(1);
    
    let color = 'var(--teal)';
    let bgOpacityColor = 'rgba(29, 158, 117, 0.5)'; // teal
    if (d > 5 && d <= 15) {
      color = 'var(--amber)';
      bgOpacityColor = 'rgba(186, 117, 23, 0.5)'; // amber
    } else if (d > 15) {
      color = 'var(--coral)';
      bgOpacityColor = 'rgba(216, 90, 48, 0.5)'; // coral
    }

    readout.innerHTML = `In ${d} dimensions, you need to search <span style="color:${color};">${percentage}%</span> of each dimension's range to find 10% of your data.`;
    
    box.style.width = `${percentage}%`;
    box.style.height = `${percentage}%`;
    box.style.background = bgOpacityColor;
  });
  
  // Initialize
  slider.dispatchEvent(new Event('input'));
});
