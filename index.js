// Change page background color on mouse click
// Modes supported: 'cycle' (default) and 'random'.
// To change mode, edit `mode` variable below.

/* Configuration */
let mode = 'cycle'; // 'cycle' | 'random'
const colors = [
	'#c50707ff', // red
	'#facc15ff', // yellow
	'#04580fff', // green
	'#04107cff', // blue
	'#610ca1ff', // purple
];

// Optional: initial index for cycle mode
let index = 0;

// Apply a smooth transition for better visual effect
document.documentElement.style.transition = 'background-color 0.35s ease, color 0.35s ease';

/**
 * Compute whether a color (hex) should use black or white text for contrast
 * @param {string} hex - CSS hex color (e.g., '#FF6B6B')
 * @returns {string} - '#000000' or '#FFFFFF'
 */
function getContrastColor(hex) {
	// Remove # if present and convert to RGB
	const fullHex = hex.replace('#', '');
	const r = parseInt(fullHex.substring(0, 2), 16);
	const g = parseInt(fullHex.substring(2, 4), 16);
	const b = parseInt(fullHex.substring(4, 6), 16);
	// Calculate relative luminance
	const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
	return luminance > 0.5 ? '#000000' : '#FFFFFF';
}

/**
 * Pick the next color based on the 'mode'
 * @returns {string} - hex color
 */
function nextColor() {
	if (mode === 'random') {
		const rnd = Math.floor(Math.random() * colors.length);
		return colors[rnd];
	}
	// cycle mode
	index = (index + 1) % colors.length;
	return colors[index];
}

// Set an initial background color if you want
document.body.style.backgroundColor = colors[index];
document.body.style.color = getContrastColor(colors[index]);

// Change background color when the user left-clicks anywhere on the document
document.addEventListener('click', (event) => {
	// If you want to avoid changing color when clicking buttons/links, check event.target here
	const color = nextColor();
	document.body.style.backgroundColor = color;
	document.body.style.color = getContrastColor(color);
});

// Optional keyboard shortcut: press 'C' key to change color as well
document.addEventListener('keydown', (event) => {
	const key = event.key.toLowerCase();
	if (key === 'c') {
		const color = nextColor();
		document.body.style.backgroundColor = color;
		document.body.style.color = getContrastColor(color);
	}
	// Press 'm' to toggle the mode between 'cycle' and 'random'
	if (key === 'm') {
		toggleMode();
	}
});

/** Toggle mode between 'cycle' and 'random' */
function toggleMode() {
	mode = mode === 'cycle' ? 'random' : 'cycle';
	// show a small message using console and a quick on-screen notice
	console.log('Mode changed to:', mode);
	showTempNotice(`Mode: ${mode}`);
}

/**
 * Show a temporary message in the bottom-right corner of the window
 * @param {string} text
 */
function showTempNotice(text) {
	const el = document.createElement('div');
	el.textContent = text;
	el.style.position = 'fixed';
	el.style.right = '12px';
	el.style.bottom = '12px';
	el.style.padding = '8px 10px';
	el.style.borderRadius = '6px';
	el.style.fontSize = '13px';
	el.style.zIndex = 9999;
	el.style.background = 'rgba(0,0,0,0.55)';
	el.style.color = '#fff';
	el.style.pointerEvents = 'none';
	document.body.appendChild(el);
	setTimeout(() => {
		el.remove();
	}, 1500);
}

// End of file
