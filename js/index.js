import HeaderFixed from './header.js';
import BurgerMenu from './burger.js';
import OffersSlider from './offers-slider.js';

try {
  const headerFixed = new HeaderFixed({
    HEADER: 'header',
    HEADER_FIXED: 'header--fixed',
  });

  const burger = new BurgerMenu(
    {
      BURGER: 'burger',
      BURGER_OPEN: 'burger--open',
      DRAWER: 'drawer',
      DRAWER_OPEN: 'drawer--open',
      LABEL: {
        OPEN: 'Открыть меню',
        CLOSE: 'Закрыть меню',
      },
      PAGE_BODY: 'page__body',
      PAGE_BODY_NO_SCROLL: 'page__body--no-scroll',
      MENU_LINK: 'drawer__link',
      MAIN: 'main',
    },
    headerFixed
  );

  const offersRoot = document.querySelector('.offers');
  if (offersRoot) new OffersSlider(offersRoot);
} catch (error) {
  console.error(error);
}
