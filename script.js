const display = document.getElementById('display');
let current = '';
let last = '';

function updateDisplay(v){ display.textContent = v || '0'; }

function safeEval(expr){
  if(!/^[0-9+\-*/(). ]+$/.test(expr)) return 'Error';
  try{return Function('return '+expr)().toString();}catch(e){return 'Error'}
}

document.querySelectorAll('.btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const val = btn.getAttribute('data-value');
    const action = btn.getAttribute('data-action');
    if(val != null){ current += val; updateDisplay(current); return }
    if(action === 'clear'){ current=''; last=''; updateDisplay('0'); return }
    if(action === 'backspace'){ current = current.slice(0, -1); updateDisplay(current); return }
    if(action === 'neg'){ if(current.startsWith('-')) current = current.slice(1); else current = current ? '-'+current : current; updateDisplay(current); return }
    if(action === 'percent'){ if(current){ current = String(parseFloat(current)/100); updateDisplay(current);} return }
    if(action === '='){ if(!current) return; const safe = current.replace(/×/g,'*').replace(/÷/g,'/'); const res = safeEval(safe); updateDisplay(res); last = res; current = String(res); return }
    // operators
    if(['+','-','*','/'].includes(action)){ current += action; updateDisplay(current); return }
  })
})

// keyboard support
window.addEventListener('keydown', (e)=>{
  if((e.key >= '0' && e.key <= '9') || e.key === '.') { current += e.key; updateDisplay(current); return }
  if(e.key === 'Enter' || e.key === '='){ const res = safeEval(current); updateDisplay(res); current = String(res); return }
  if(['+','-','*','/','(',')'].includes(e.key)){ current += e.key; updateDisplay(current); return }
  if(e.key === 'Backspace'){ current = current.slice(0,-1); updateDisplay(current); return }
  if(e.key.toLowerCase() === 'c'){ current=''; updateDisplay('0'); }
})
