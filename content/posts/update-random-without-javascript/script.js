const button = document.getElementById("random-2");
const wrapper = document.getElementById("ex-2");
let count = 0;

if (button && wrapper) {
	button.addEventListener("click", () => {
		wrapper.dataset.clicks = count.toString();
		count++;
	});
}
