const minPriceInput = document.getElementById("minPrice");
const maxPriceInput = document.getElementById("maxPrice");
const minSlider = document.getElementById("minSlider");
const maxSlider = document.getElementById("maxSlider");
const sliderTrack = document.querySelector(".slider-track");

function updateSlider() {
  let minVal = parseInt(minSlider.value);
  let maxVal = parseInt(maxSlider.value);

  if (maxVal - minVal < 50) {
    if (event.target === minSlider) {
      minSlider.value = maxVal - 50;
    } else {
      maxSlider.value = minVal + 50;
    }
  }

  minPriceInput.value = minSlider.value;
  maxPriceInput.value = maxSlider.value;

  let minPercent = (minSlider.value / 1000) * 100;
  let maxPercent = (maxSlider.value / 1000) * 100;
  sliderTrack.style.left = minPercent + "%";
  sliderTrack.style.width = maxPercent - minPercent + "%";
}

function updateInputs() {
  let minVal = parseInt(minPriceInput.value);
  let maxVal = parseInt(maxPriceInput.value);

  if (maxVal - minVal >= 50 && maxVal <= 1000 && minVal >= 0) {
    minSlider.value = minVal;
    maxSlider.value = maxVal;
    updateSlider();
  }
}

minSlider.addEventListener("input", updateSlider);
maxSlider.addEventListener("input", updateSlider);
minPriceInput.addEventListener("input", updateInputs);
maxPriceInput.addEventListener("input", updateInputs);

updateSlider();
