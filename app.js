// Simple loan quote generator
(() => {
	const $ = id => document.getElementById(id);

	const amountInput = $('amount');
	const percentInput = $('percent');
	const calcBtn = $('calculate');
	const resetBtn = $('reset');

	const totalEl = $('total');
	const profitEl = $('profit');
	const i3 = $('i3');
	const i6 = $('i6');
	const i8 = $('i8');
	const i12 = $('i12');

	function formatCurrency(n){
		if (Number.isNaN(n) || !isFinite(n)) return '--';
		return new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',maximumFractionDigits:2}).format(n);
	}

	function calculate(){
		const amount = parseFloat(amountInput.value);
		const percent = parseFloat(percentInput.value);

		if (isNaN(amount) || amount <= 0){
			totalEl.textContent = '--';
			profitEl.textContent = '--';
			i3.textContent = i6.textContent = i8.textContent = i12.textContent = '--';
			return;
		}

		const profit = amount * ( (isNaN(percent) ? 0 : percent) / 100 );
		const total = amount + profit;

		totalEl.textContent = formatCurrency(total);
		profitEl.textContent = formatCurrency(profit);

		i3.textContent = formatCurrency(total / 3);
		i6.textContent = formatCurrency(total / 6);
		i8.textContent = formatCurrency(total / 8);
		i12.textContent = formatCurrency(total / 12);
	}

	// Wire events
	calcBtn.addEventListener('click', (e) => { e.preventDefault(); calculate(); });
	resetBtn.addEventListener('click', (e) => {
		e.preventDefault();
		amountInput.value = '';
		percentInput.value = '10';
		calculate();
		amountInput.focus();
	});

	// Auto-calc when fields change (debounced)
	let timeout = null;
	function debounceCalc(){
		clearTimeout(timeout);
		timeout = setTimeout(calculate, 220);
	}
	amountInput.addEventListener('input', debounceCalc);
	percentInput.addEventListener('input', debounceCalc);

	// Initial calculation (if defaults present)
	calculate();

})();
