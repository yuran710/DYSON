export default class BurgerMenu {
  constructor(config) {
    this.config = config;
    this.burgerButton = document.querySelector(`.${this.config.BURGER}`);
    this.drawer = document.querySelector(`.${this.config.DRAWER}`);
    this.body = document.querySelector(`.${this.config.PAGE_BODY}`);
    this.main = document.querySelector(`.${this.config.MAIN}`);

    if (!this.burgerButton || !this.drawer || !this.body) {
      throw new Error('Required DOM elements are missing.');
    }

    this.onBurgerClick = this.onBurgerClick.bind(this);
    this.onBodyClick = this.onBodyClick.bind(this);
    this.onKeydown = this.onKeydown.bind(this);
    this.handleTouchStart = this.handleTouchStart.bind(this);
    this.handleTouchMove = this.handleTouchMove.bind(this);
    this.handleTouchEnd = this.handleTouchEnd.bind(this);

    this.initEvents();
  }

  initEvents() {
    this.burgerButton.addEventListener('click', this.onBurgerClick);
    this.body.addEventListener('click', this.onBodyClick);
    this.body.addEventListener('touchstart', this.handleTouchStart);
    this.body.addEventListener('touchmove', this.handleTouchMove);
    this.body.addEventListener('touchend', this.handleTouchEnd);
    document.addEventListener('keydown', this.onKeydown);
  }

  isOpen() {
    return this.drawer.classList.contains(this.config.DRAWER_OPEN);
  }

  onBurgerClick() {
    const isOpen = this.burgerButton.classList.toggle(this.config.BURGER_OPEN);

    this.burgerButton.ariaLabel = isOpen
      ? this.config.LABEL.CLOSE
      : this.config.LABEL.OPEN;
    this.burgerButton.ariaExpanded = isOpen;
    this.drawer.classList.toggle(this.config.DRAWER_OPEN, isOpen);
    this.drawer.ariaHidden = String(!isOpen);
    this.body.classList.toggle(this.config.PAGE_BODY_NO_SCROLL, isOpen);

    if (this.main) {
      this.main.style.pointerEvents = isOpen ? 'none' : '';
    }
  }

  hideDrawer() {
    const wasOpen = this.isOpen();

    this.burgerButton.classList.remove(this.config.BURGER_OPEN);
    this.burgerButton.ariaLabel = this.config.LABEL.OPEN;
    this.burgerButton.ariaExpanded = false;
    this.drawer.classList.remove(this.config.DRAWER_OPEN);
    this.drawer.ariaHidden = 'true';
    this.body.classList.remove(this.config.PAGE_BODY_NO_SCROLL);

    if (this.main) {
      this.main.style.pointerEvents = '';
    }
  }

  onBodyClick(event) {
    const target = event.target;
    const isLinkInDrawer = Boolean(target.closest(`.${this.config.MENU_LINK}`));
    const isClickOutside =
      !target.closest(`.${this.config.DRAWER}`) &&
      !target.closest(`.${this.config.BURGER}`);

    if (isLinkInDrawer || (this.isOpen() && isClickOutside)) {
      this.hideDrawer();
    }
  }

  onKeydown(event) {
    if (event.key === 'Escape' && this.isOpen()) {
      this.hideDrawer();
    }
  }

  /* свайп влево закрывает drawer */
  handleTouchStart(event) {
    if (!this.isOpen()) return;
    this.touchStartX = event.changedTouches[0].screenX;
    this.drawer.style.transition = 'none';
  }

  handleTouchMove(event) {
    if (!this.isOpen()) return;
    const dx = Math.min(0, event.changedTouches[0].screenX - this.touchStartX);
    this.drawer.style.translate = `${dx}px 0`;
  }

  handleTouchEnd(event) {
    if (!this.isOpen()) return;
    const dx = event.changedTouches[0].screenX - this.touchStartX;

    this.drawer.style.transition = '';
    this.drawer.style.translate = '';

    if (dx < -70) {
      this.hideDrawer();
    }
  }
}
