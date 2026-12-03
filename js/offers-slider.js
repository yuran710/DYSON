export default class OffersSlider {
  constructor(root) {
    this.track = root.querySelector('.offers__track');
    this.slides = root.querySelectorAll('.offers__slide');
    this.prevBtn = root.querySelector('[data-dir="prev"]');
    this.nextBtn = root.querySelector('[data-dir="next"]');
    this.text = root.querySelector('.pager__text');
    this.index = 0;

    this.prevBtn.addEventListener('click', () => this.go(this.index - 1));
    this.nextBtn.addEventListener('click', () => this.go(this.index + 1));
    this.render();
  }

  go(i) {
    this.index = Math.max(0, Math.min(i, this.slides.length - 1));
    this.render();
  }

  render() {
    const pitch =
      this.slides.length > 1
        ? this.slides[1].offsetLeft - this.slides[0].offsetLeft
        : this.slides[0].offsetWidth;

    this.track.style.translate = `-${this.index * pitch}px`;
    this.text.textContent = `${this.index + 1} из ${this.slides.length}`;
    this.prevBtn.disabled = this.index === 0;
    this.nextBtn.disabled = this.index === this.slides.length - 1;
  }
}
