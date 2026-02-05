
/* Behavior for the Valentine page */
(function(){
	const container = document.querySelector('.container');
	const noBtn = document.getElementById('noBtn');
	const yesBtn = document.getElementById('yesBtn');
	const modal = document.getElementById('modal');
	const closeModal = document.getElementById('closeModal');

	function ensureAbsoluteOnce(){
		if (noBtn.style.position !== 'absolute'){
			const rect = noBtn.getBoundingClientRect();
			const pRect = container.getBoundingClientRect();
			const left = rect.left - pRect.left;
			const top = rect.top - pRect.top;
			noBtn.style.position = 'absolute';
			noBtn.style.left = left + 'px';
			noBtn.style.top = top + 'px';
		}
	}

	function moveNoButton(){
		ensureAbsoluteOnce();
		const parentRect = container.getBoundingClientRect();
		const btnW = noBtn.offsetWidth;
		const btnH = noBtn.offsetHeight;
		const padding = 12;
		const maxLeft = Math.max(0, parentRect.width - btnW - padding*2);
		const maxTop = Math.max(0, parentRect.height - btnH - padding*2);
		const newLeft = Math.random() * maxLeft + padding;
		const newTop = Math.random() * maxTop + padding + 40;
		noBtn.style.left = newLeft + 'px';
		noBtn.style.top = newTop + 'px';
	}

	function getThreshold(){
		return window.innerWidth < 600 ? 80 : 120;
	}

	document.addEventListener('mousemove', (e) => {
		const rect = noBtn.getBoundingClientRect();
		const noX = rect.left + rect.width/2;
		const noY = rect.top + rect.height/2;
		const dist = Math.hypot(e.clientX - noX, e.clientY - noY);
		if (dist < getThreshold()) moveNoButton();
	});

	// Touch support: move when a finger approaches
	document.addEventListener('touchmove', (e) => {
		const t = e.touches[0];
		if(!t) return;
		const rect = noBtn.getBoundingClientRect();
		const noX = rect.left + rect.width/2;
		const noY = rect.top + rect.height/2;
		const dist = Math.hypot(t.clientX - noX, t.clientY - noY);
		if (dist < getThreshold()) moveNoButton();
	}, {passive:true});

	// On touchstart/click on the No button, jump away
	noBtn.addEventListener('click', (e)=>{ moveNoButton(); e.preventDefault(); });
	noBtn.addEventListener('touchstart', (e)=>{ moveNoButton(); e.preventDefault(); }, {passive:false});

	// Reset positioning on resize/orientation change so layout adapts
	window.addEventListener('resize', ()=>{
		noBtn.style.position = '';
		noBtn.style.left = '';
		noBtn.style.top = '';
	});

	function emitHearts(count){
		for(let i=0;i<count;i++){
			const heart = document.createElement('div');
			heart.className = 'heart confetti-heart';
			heart.innerText = '💖';
			const startX = window.innerWidth/2 + (Math.random()-0.5)*200;
			const startY = window.innerHeight/2 + (Math.random()-0.5)*80;
			heart.style.left = startX + 'px';
			heart.style.top = startY + 'px';
			heart.style.fontSize = (12 + Math.random()*18) + 'px';
			heart.style.transform = `rotate(${Math.random()*60-30}deg)`;
			document.body.appendChild(heart);
			(function(h){
				setTimeout(()=>{ h.remove(); }, 2600 + Math.random()*800);
			})(heart);
		}
	}

	function emitConfetti(count){
 		const colors = ['#ff4d77','#ffd166','#6fe7b1','#7ad7ff','#ff9ac1'];
 		for(let i=0;i<count;i++){
 			const p = document.createElement('div');
 			p.className = 'confetti-piece';
 			p.style.background = colors[Math.floor(Math.random()*colors.length)];
 			const x = window.innerWidth/2 + (Math.random()-0.5)*360;
 			p.style.left = x + 'px';
 			p.style.top = (Math.random()*40 - 40) + 'px';
			const dur = 2000 + Math.random()*1200;
 			p.style.animation = `confettiFall ${dur}ms cubic-bezier(.2,.6,.2,1) forwards`;
 			p.style.transform = `rotate(${Math.random()*360}deg)`;
 			document.body.appendChild(p);
 			setTimeout(()=> p.remove(), dur + 100);
 		}
 	}

	function showModal(){
		modal.classList.remove('hidden');
		const gif = document.getElementById('celebrateGif');
		const playEffects = ()=>{
			emitHearts(14);
			emitConfetti(36);
		};
		if (gif){
			if (gif.tagName === 'IMG'){
				if (gif.complete && gif.naturalWidth > 0){
					gif.classList.remove('hidden');
					playEffects();
					setTimeout(()=> gif.classList.add('hidden'), 6000);
				}else{
					gif.onload = ()=>{ gif.classList.remove('hidden'); playEffects(); setTimeout(()=> gif.classList.add('hidden'), 6000); };
					gif.onerror = ()=>{ gif.classList.add('hidden'); emitConfetti(64); };
				}
			} else {
				gif.classList.remove('hidden');
				playEffects();
				setTimeout(()=> gif.classList.add('hidden'), 4200);
			}
		} else {
			playEffects();
		}
	}

	function hideModal(){
		modal.classList.add('hidden');
	}

	yesBtn.addEventListener('click', showModal);
	closeModal.addEventListener('click', hideModal);
	modal.addEventListener('click', (e)=>{ if(e.target===modal) hideModal(); });

})();

