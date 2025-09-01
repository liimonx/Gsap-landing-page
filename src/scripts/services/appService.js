/**
 * appService.js
 * Service to manage components, styles, and animations from the index.html file
 */

class AppService {
  constructor() {
    this.components = {};
    this.styles = {};
    this.animations = {};
    this.settings = {
      themeMode: 'dark',
      animationSpeed: 1,
      showPreloader: true
    };
  }

  /**
   * Initialize the app service
   */
  async init() {
    try {
      await this.loadComponents();
      await this.loadStyles();
      await this.loadAnimations();
      this.loadSettings();
      return true;
    } catch (error) {
      console.error('Failed to initialize App Service:', error);
      return false;
    }
  }

  /**
   * Load all available components from the codebase
   */
  async loadComponents() {
    try {
      // Button Component
      this.components.button = {
        name: 'Button',
        type: 'component',
        className: 'c-btn',
        html: `<div class="c-btn">
                <svg class="c-btn__icon" width="26" height="19" viewBox="0 0 26 19" fill="none">
                    <path d="M24.3281 0.25H23.9375V1.22656C23.9375 1.56836 23.6445 1.8125 23.3516 1.8125H21.3984C21.0566 1.8125 20.8125 1.56836 20.8125 1.22656V0.25H5.1875V1.22656C5.1875 1.56836 4.89453 1.8125 4.60156 1.8125H2.64844C2.30664 1.8125 2.0625 1.56836 2.0625 1.22656V0.25H1.67188C0.988281 0.25 0.5 0.787109 0.5 1.42188V17.8281C0.5 18.5117 0.988281 19 1.67188 19H2.0625V18.0234C2.0625 17.7305 2.30664 17.4375 2.64844 17.4375H4.60156C4.89453 17.4375 5.1875 17.7305 5.1875 18.0234V19H20.8125V18.0234C20.8125 17.7305 21.0566 17.4375 21.3984 17.4375H23.3516C23.6445 17.4375 23.9375 17.7305 23.9375 18.0234V19H24.3281C24.9629 19 25.5 18.5117 25.5 17.8281V1.42188C25.5 0.787109 24.9629 0.25 24.3281 0.25Z" fill="white"/>
                </svg>
                <svg class="c-btn__bg" xmlns="http://www.w3.org/2000/svg" width="62" height="62" fill="none"><rect class="c-btn__bg-rect" x="31" y="66.356" width="50" height="50" rx="16" transform="rotate(-135 31 66.356)" stroke="url(#a)" stroke-width="4"/><defs><linearGradient id="a" x1="6" y1="91.823" x2="56.935" y2="141.823" gradientUnits="userSpaceOnUse"><stop stop-color="#D4004A"/><stop offset=".4" stop-color="#D4004A" stop-opacity=".01"/><stop offset=".595" stop-color="#00C9FF" stop-opacity=".01"/><stop offset=".999" stop-color="#00C9FF"/></linearGradient></defs></svg>
              </div>`,
        cssFile: '06-components/components.btn',
        jsFile: 'components/button',
        customizableProps: ['icon', 'hoverEffect', 'cornerRadius']
      };

      // Navbar Component
      this.components.navbar = {
        name: 'Navigation Bar',
        type: 'component',
        className: 'c-navbar',
        html: `<nav class="c-navbar">
                <ul class="c-navbar__list">
                    <li class="c-navbar__item">
                        <div class="c-navbar__item-count">01</div>
                        <div class="c-navbar__item-text">
                            <div class="c-navbar__item-text-1">About Us.</div>
                            <div class="c-navbar__item-text-2">About Us.</div>
                        </div>
                    </li>
                </ul>
              </nav>`,
        cssFile: '06-components/components.navbar',
        jsFile: 'components/navbar/navbar',
        customizableProps: ['itemCount', 'hoverEffect', 'textStyle']
      };

      // Section Nav Component
      this.components.sectionNav = {
        name: 'Section Navigation',
        type: 'component',
        className: 'c-section-nav',
        html: `<div class="c-section-nav">
                <div class="c-section-nav__item">
                    <div class="c-section-nav__count">01</div>
                    <svg class="c-section-nav__icon" width="15" height="23" viewBox="0 0 15 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path class="c-section-nav__icon-line" d="M2.08301 0.0678711L9.05322 18H7.14893L0.178711 0.0678711H2.08301Z" fill="white"/>
                    </svg>
                </div>
              </div>`,
        cssFile: '06-components/components.section-nav',
        jsFile: 'components/section-nav',
        customizableProps: ['itemCount', 'activeState', 'iconStyle']
      };

      // Slanted Component
      this.components.slanted = {
        name: 'Slanted Text',
        type: 'component',
        className: 'c-slanted',
        html: `<div class="c-slanted" data-direction="left">
                <p class="c-slanted__line c-slanted__line--title">Lorem ipsum dolor sit amet</p>
                <p class="c-slanted__line c-slanted__line--sub">Lorem ipsum dolor sit amet</p>
              </div>`,
        cssFile: '06-components/components.slanted',
        jsFile: 'components/slanted',
        customizableProps: ['direction', 'lineCount', 'textStyle']
      };

      // Lights Component
      this.components.lights = {
        name: 'Lights Effect',
        type: 'component',
        className: 'c-lights',
        html: `<div class="c-lights">
                <ul class="c-lights__beams">
                    <li class="c-lights__beam c-lights__beam--red c-lights__beam--1"></li>
                    <li class="c-lights__beam c-lights__beam--red c-lights__beam--2"></li>
                    <li class="c-lights__beam c-lights__beam--red c-lights__beam--3"></li>
                    <li class="c-lights__beam c-lights__beam--blue c-lights__beam--4"></li>
                    <li class="c-lights__beam c-lights__beam--blue c-lights__beam--5"></li>
                </ul>
              </div>`,
        cssFile: '06-components/components.lights',
        jsFile: 'components/lights',
        customizableProps: ['beamCount', 'colorScheme', 'animationSpeed']
      };

      // Oval Component
      this.components.oval = {
        name: 'Oval Decoration',
        type: 'component',
        className: 'c-oval',
        html: `<div class="c-oval">
                <div class="c-oval__group c-oval__group--1">
                    <div class="c-oval__item"></div>
                    <div class="c-oval__item"></div>
                    <div class="c-oval__item"></div>
                </div>
              </div>`,
        cssFile: '06-components/components.oval',
        jsFile: 'components/oval',
        customizableProps: ['groupCount', 'itemsPerGroup', 'animationPattern']
      };

      return this.components;
    } catch (error) {
      console.error('Failed to load components:', error);
      throw error;
    }
  }

  /**
   * Load all available styles from the codebase
   */
  async loadStyles() {
    try {
      // Color Scheme
      this.styles.colorScheme = {
        name: 'Color Scheme',
        type: 'style',
        variables: {
          primary: '#D4004A',
          secondary: '#00C9FF',
          light: '#FFFFFF',
          dark: '#333333',
          background: '#121212'
        },
        cssFile: '01-settings/settings.colors'
      };

      // Typography
      this.styles.typography = {
        name: 'Typography',
        type: 'style',
        variables: {
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          headingSize: '36px',
          bodySize: '16px',
          captionSize: '14px'
        },
        cssFile: '01-settings/settings.typography'
      };

      // Spacing
      this.styles.spacing = {
        name: 'Spacing System',
        type: 'style',
        variables: {
          tiny: '4px',
          small: '8px',
          medium: '16px',
          large: '32px',
          xlarge: '64px'
        },
        cssFile: '01-settings/settings.spacing'
      };

      return this.styles;
    } catch (error) {
      console.error('Failed to load styles:', error);
      throw error;
    }
  }

  /**
   * Load all available animations from the codebase
   */
  async loadAnimations() {
    try {
      // Smooth Scroll
      this.animations.smoothScroll = {
        name: 'Smooth Scroll',
        type: 'animation',
        properties: {
          speed: 1.0,
          easing: 'ease',
          lerp: 0.1
        },
        jsFile: 'animations/smooth-scroll'
      };

      // Parallax
      this.animations.parallax = {
        name: 'Parallax Effect',
        type: 'animation',
        properties: {
          speed: -2.75,
          direction: 'vertical',
          trigger: 'scroll'
        },
        jsFile: 'animations/parallaxIt'
      };

      // Rotation
      this.animations.rotation = {
        name: 'Rotation Animation',
        type: 'animation',
        properties: {
          speed: 1.0,
          direction: 'clockwise',
          trigger: 'hover'
        },
        jsFile: 'components/rotate-block'
      };

      return this.animations;
    } catch (error) {
      console.error('Failed to load animations:', error);
      throw error;
    }
  }

  /**
   * Load settings from local storage
   */
  loadSettings() {
    try {
      const savedSettings = localStorage.getItem('appServiceSettings');
      if (savedSettings) {
        this.settings = JSON.parse(savedSettings);
      }
      return this.settings;
    } catch (error) {
      console.error('Failed to load settings:', error);
      return this.settings;
    }
  }

  /**
   * Save settings to local storage
   */
  saveSettings(settings) {
    try {
      this.settings = {...this.settings, ...settings};
      localStorage.setItem('appServiceSettings', JSON.stringify(this.settings));
      return true;
    } catch (error) {
      console.error('Failed to save settings:', error);
      return false;
    }
  }

  /**
   * Get a component by name
   * @param {string} name Component name
   * @returns {Object|null} Component object or null if not found
   */
  getComponent(name) {
    return this.components[name] || null;
  }

  /**
   * Get all components
   * @returns {Object} Components object
   */
  getAllComponents() {
    return this.components;
  }

  /**
   * Get a style by name
   * @param {string} name Style name
   * @returns {Object|null} Style object or null if not found
   */
  getStyle(name) {
    return this.styles[name] || null;
  }

  /**
   * Get all styles
   * @returns {Object} Styles object
   */
  getAllStyles() {
    return this.styles;
  }

  /**
   * Get an animation by name
   * @param {string} name Animation name
   * @returns {Object|null} Animation object or null if not found
   */
  getAnimation(name) {
    return this.animations[name] || null;
  }

  /**
   * Get all animations
   * @returns {Object} Animations object
   */
  getAllAnimations() {
    return this.animations;
  }

  /**
   * Get settings
   * @returns {Object} Settings object
   */
  getSettings() {
    return this.settings;
  }

  /**
   * Apply a theme mode
   * @param {string} mode Theme mode (dark or light)
   */
  applyThemeMode(mode) {
    document.documentElement.setAttribute('data-theme', mode);
    this.saveSettings({themeMode: mode});
    return true;
  }

  /**
   * Set animation speed globally
   * @param {number} speed Animation speed multiplier
   */
  setAnimationSpeed(speed) {
    document.documentElement.style.setProperty('--animation-speed', speed);
    this.saveSettings({animationSpeed: speed});
    return true;
  }

  /**
   * Toggle preloader visibility
   * @param {boolean} show Whether to show preloader
   */
  togglePreloader(show) {
    this.saveSettings({showPreloader: show});
    return true;
  }
}

// Export as a singleton
const appService = new AppService();
export default appService; 