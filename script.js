const numbers = document.querySelector('.numbers');
for(let i=1;i<=20;i++){const tile=document.createElement('span');tile.textContent=String(i).padStart(2,'0');numbers.append(tile);}
document.querySelector('#registration').addEventListener('submit',event=>{event.preventDefault();document.querySelector('#status').textContent='This is a preview. Your information has not been sent or saved. Community registration will open when the live form is connected.';});

document.querySelectorAll('[data-rail]').forEach(button=>button.addEventListener('click',()=>{const rail=document.getElementById(button.dataset.rail);rail.scrollBy({left:Number(button.dataset.dir)*(rail.firstElementChild.offsetWidth+12),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}));
document.querySelectorAll('[data-story]').forEach(button=>button.addEventListener('click',()=>document.getElementById(button.dataset.story).showModal()));document.querySelectorAll('.close-story').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
