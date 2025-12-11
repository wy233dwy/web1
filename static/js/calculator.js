document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('calc-form');
  const out = document.getElementById('calc-result');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerText;
    
    // UI State: Loading
    btn.disabled = true;
    btn.innerText = '计算中...';
    out.style.display = 'none'; // Hide previous results while calculating
    out.classList.remove('revealed');

    const data = Object.fromEntries(new FormData(form).entries());
    Object.keys(data).forEach(k => data[k] = parseFloat(data[k] || '0') || 0);

    try {
      const res = await fetch('/api/calc', { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify(data) 
      });
      
      if (!res.ok) throw new Error('Network response was not ok');
      
      const json = await res.json();
      
      // Render Results
      out.style.display = 'block';
      // Small delay to allow display:block to apply before adding animation class
      setTimeout(() => out.classList.add('revealed'), 10);

      out.innerHTML = `
        <div style="text-align: center; margin-bottom: 24px;">
          <h3 style="margin: 0 0 8px; color: var(--text);">您的周碳排放量</h3>
          <div style="font-size: 3rem; font-weight: 900; color: var(--green); line-height: 1;">
            ${json.total_kgco2} <span style="font-size: 1rem; color: var(--text-light); font-weight: 500;">kgCO₂</span>
          </div>
        </div>

        <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); gap: 12px; margin-bottom: 30px;">
          <div style="background: rgba(46, 204, 113, 0.1); padding: 12px; border-radius: 12px; text-align: center;">
            <div style="font-size: 1.2rem;">🚗</div>
            <div style="font-weight: 700; color: var(--green-dark);">${json.breakdown.travel}</div>
            <div style="font-size: 0.8rem; color: var(--text-light);">出行</div>
          </div>
          <div style="background: rgba(241, 196, 15, 0.1); padding: 12px; border-radius: 12px; text-align: center;">
            <div style="font-size: 1.2rem;">⚡</div>
            <div style="font-weight: 700; color: #F39C12;">${json.breakdown.energy}</div>
            <div style="font-size: 0.8rem; color: var(--text-light);">能耗</div>
          </div>
          <div style="background: rgba(231, 76, 60, 0.1); padding: 12px; border-radius: 12px; text-align: center;">
            <div style="font-size: 1.2rem;">🥩</div>
            <div style="font-weight: 700; color: #E74C3C;">${json.breakdown.diet}</div>
            <div style="font-size: 0.8rem; color: var(--text-light);">饮食</div>
          </div>
        </div>

        <div style="background: #fff; padding: 20px; border-radius: 16px; border: 1px solid rgba(0,0,0,0.05);">
          <h4 style="margin: 0 0 16px; display: flex; align-items: center; gap: 8px;">
            🌱 减排建议
          </h4>
          <ul style="padding-left: 20px; margin: 0; color: var(--text-light);">
            ${json.suggestions.map(s => `<li style="margin-bottom: 8px;">${s}</li>`).join('')}
          </ul>
        </div>
      `;
      
      // Scroll to result
      out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    } catch (err) {
      console.error(err);
      out.style.display = 'block';
      out.innerHTML = `
        <div style="text-align: center; color: #E74C3C; padding: 20px;">
          <p>⚠️ 计算失败，请检查网络或稍后重试。</p>
        </div>
      `;
    } finally {
      // Restore Button State
      btn.disabled = false;
      btn.innerText = originalText;
    }
  });
});

