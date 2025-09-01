/**
 * parseHtmlService.js
 * Service to extract components, elements, styles, and scripts from the index.html file
 */

class ParseHtmlService {
  constructor() {
    this.htmlContent = null;
    this.htmlDoc = null;
    this.components = {};
    this.elements = {};
    this.styles = [];
    this.scripts = [];
  }

  /**
   * Initialize the service by loading the HTML content
   * @returns {Promise} Promise that resolves when HTML is loaded
   */
  async init() {
    try {
      const response = await fetch('index.html');
      this.htmlContent = await response.text();
      
      // Create a DOM parser to work with the HTML
      const parser = new DOMParser();
      this.htmlDoc = parser.parseFromString(this.htmlContent, 'text/html');
      
      // Extract all the required data
      this.extractComponents();
      this.extractElements();
      this.extractStyles();
      this.extractScripts();
      
      return true;
    } catch (error) {
      console.error('Failed to initialize Parse HTML Service:', error);
      return false;
    }
  }

  /**
   * Extract all components from the HTML (elements with class names starting with 'c-')
   */
  extractComponents() {
    // Get all elements that have class names starting with 'c-'
    const componentElements = this.htmlDoc.querySelectorAll('[class*="c-"]');
    
    componentElements.forEach(element => {
      const classNames = Array.from(element.classList);
      
      // Find class names that start with 'c-'
      const componentClasses = classNames.filter(className => className.startsWith('c-'));
      
      componentClasses.forEach(componentClass => {
        // Extract the component name (remove the 'c-' prefix)
        const componentName = componentClass.substring(2);
        
        if (!this.components[componentName]) {
          this.components[componentName] = [];
        }
        
        // Store the HTML structure of this component
        this.components[componentName].push({
          element: element.tagName.toLowerCase(),
          html: element.outerHTML,
          classes: Array.from(element.classList)
        });
      });
    });
  }

  /**
   * Extract all elements from the HTML (elements with class names starting with 'o-')
   */
  extractElements() {
    // Get all elements that have class names starting with 'o-'
    const objectElements = this.htmlDoc.querySelectorAll('[class*="o-"]');
    
    objectElements.forEach(element => {
      const classNames = Array.from(element.classList);
      
      // Find class names that start with 'o-'
      const objectClasses = classNames.filter(className => className.startsWith('o-'));
      
      objectClasses.forEach(objectClass => {
        // Extract the object name (remove the 'o-' prefix)
        const objectName = objectClass.substring(2);
        
        if (!this.elements[objectName]) {
          this.elements[objectName] = [];
        }
        
        // Store the HTML structure of this object
        this.elements[objectName].push({
          element: element.tagName.toLowerCase(),
          html: element.outerHTML,
          classes: Array.from(element.classList)
        });
      });
    });
  }

  /**
   * Extract all style links from the HTML
   */
  extractStyles() {
    // Get all link elements with rel="stylesheet"
    const styleLinks = this.htmlDoc.querySelectorAll('link[rel="stylesheet"]');
    
    styleLinks.forEach(link => {
      this.styles.push({
        href: link.getAttribute('href'),
        media: link.getAttribute('media') || 'all'
      });
    });
    
    // Get all style tags
    const styleTags = this.htmlDoc.querySelectorAll('style');
    
    styleTags.forEach(style => {
      this.styles.push({
        inline: true,
        content: style.textContent
      });
    });
  }

  /**
   * Extract all script tags from the HTML
   */
  extractScripts() {
    // Get all script elements
    const scriptTags = this.htmlDoc.querySelectorAll('script');
    
    scriptTags.forEach(script => {
      const scriptData = {
        type: script.getAttribute('type') || 'text/javascript',
        async: script.hasAttribute('async'),
        defer: script.hasAttribute('defer')
      };
      
      if (script.getAttribute('src')) {
        scriptData.src = script.getAttribute('src');
      } else {
        scriptData.inline = true;
        scriptData.content = script.textContent;
      }
      
      this.scripts.push(scriptData);
    });
  }

  /**
   * Get all extracted components
   * @returns {Object} Components object
   */
  getComponents() {
    return this.components;
  }

  /**
   * Get all extracted elements
   * @returns {Object} Elements object
   */
  getElements() {
    return this.elements;
  }

  /**
   * Get all extracted styles
   * @returns {Array} Styles array
   */
  getStyles() {
    return this.styles;
  }

  /**
   * Get all extracted scripts
   * @returns {Array} Scripts array
   */
  getScripts() {
    return this.scripts;
  }

  /**
   * Get a specific component by name
   * @param {string} name Component name (without the 'c-' prefix)
   * @returns {Array|null} Component instances or null if not found
   */
  getComponentByName(name) {
    return this.components[name] || null;
  }

  /**
   * Get a specific element by name
   * @param {string} name Element name (without the 'o-' prefix)
   * @returns {Array|null} Element instances or null if not found
   */
  getElementByName(name) {
    return this.elements[name] || null;
  }
}

// Export as a singleton
const parseHtmlService = new ParseHtmlService();
export default parseHtmlService; 