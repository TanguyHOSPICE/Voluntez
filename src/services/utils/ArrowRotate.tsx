export default function ArrowRotate(e) {
	// Fonction pour faire tourner la flèche
	console.log('click', e.target);
	// add class open to the button

	let arrowTargeted = document.querySelector('svg');
	console.log(arrowTargeted);

	arrowTargeted.classList.toggle('open');
}
