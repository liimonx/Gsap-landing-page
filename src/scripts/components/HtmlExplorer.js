/**
 * HtmlExplorer.js
 * A component that demonstrates how to use the parseHtmlService
 */

import { parseHtmlService } from '../services';

class HtmlExplorer {
  constructor(containerSelector = '#html-explorer') {
    this.container = document.querySelector(containerSelector);
    this.isInitialized = false;
  }

  /**
   * Initialize the HTML Explorer
   */
  async init() {
    if (!this.container) {
      console.error('HTML Explorer container not found');
      return false;
    }

    try {
      // Initialize the HTML parsing service
      await parseHtmlService.init();
      
      // Create the UI for the explorer
      this.createExplorerUI();
      
      this.isInitialized = true;
      return true;
    } catch (error) {
      console.error('Failed to initialize HTML Explorer:', error);
      return false;
    }
  }

  /**
   * Create the UI for the HTML Explorer
   */
  createExplorerUI() {
    // Create tabs for different sections
    const tabs = document.createElement('div');
    tabs.className = 'html-explorer__tabs';
    
    // Tab buttons
    const tabButtons = `
      <button class="html-explorer__tab-btn active" data-tab="components">Components</button>
      <button class="html-explorer__tab-btn" data-tab="elements">Elements</button>
      <button class="html-explorer__tab-btn" data-tab="styles">Styles</button>
      <button class="html-explorer__tab-btn" data-tab="scripts">Scripts</button>
    `;
    tabs.innerHTML = tabButtons;
    
    // Tab content containers
    const tabContents = document.createElement('div');
    tabContents.className = 'html-explorer__tab-contents';
    
    // Create content for each tab
    const componentsContent = this.createComponentsTab();
    const elementsContent = this.createElementsTab();
    const stylesContent = this.createStylesTab();
    const scriptsContent = this.createScriptsTab();
    
    // Set active tab initially
    componentsContent.classList.add('active');
    
    // Add all content containers
    tabContents.appendChild(componentsContent);
    tabContents.appendChild(elementsContent);
    tabContents.appendChild(stylesContent);
    tabContents.appendChild(scriptsContent);
    
    // Clear and append to main container
    this.container.innerHTML = '';
    this.container.appendChild(tabs);
    this.container.appendChild(tabContents);
    
    // Add event listeners for tab switching
    this.addTabEventListeners();
  }

  /**
   * Create the components tab content
   */
  createComponentsTab() {
    const components = parseHtmlService.getComponents();
    const container = document.createElement('div');
    container.className = 'html-explorer__tab-content html-explorer__tab-content--components';
    
    if (Object.keys(components).length === 0) {
      container.innerHTML = '<p>No components found</p>';
      return container;
    }
    
    // Create a list of components
    const componentsList = document.createElement('div');
    componentsList.className = 'html-explorer__components-list';
    
    Object.keys(components).forEach(componentName => {
      const componentItem = document.createElement('div');
      componentItem.className = 'html-explorer__component-item';
      componentItem.innerHTML = `
        <h3 class="html-explorer__component-name">c-${componentName}</h3>
        <div class="html-explorer__component-count">${components[componentName].length} instances</div>
        <button class="html-explorer__component-toggle">View instances</button>
        <div class="html-explorer__component-instances hidden">
          ${components[componentName].map((instance, index) => `
            <div class="html-explorer__component-instance">
              <h4>Instance #${index + 1}</h4>
              <div class="html-explorer__component-html">
                <pre><code>${this.escapeHtml(instance.html)}</code></pre>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      
      componentsList.appendChild(componentItem);
    });
    
    container.appendChild(componentsList);
    return container;
  }

  /**
   * Create the elements tab content
   */
  createElementsTab() {
    const elements = parseHtmlService.getElements();
    const container = document.createElement('div');
    container.className = 'html-explorer__tab-content html-explorer__tab-content--elements';
    
    if (Object.keys(elements).length === 0) {
      container.innerHTML = '<p>No elements found</p>';
      return container;
    }
    
    // Create a list of elements
    const elementsList = document.createElement('div');
    elementsList.className = 'html-explorer__elements-list';
    
    Object.keys(elements).forEach(elementName => {
      const elementItem = document.createElement('div');
      elementItem.className = 'html-explorer__element-item';
      elementItem.innerHTML = `
        <h3 class="html-explorer__element-name">o-${elementName}</h3>
        <div class="html-explorer__element-count">${elements[elementName].length} instances</div>
        <button class="html-explorer__element-toggle">View instances</button>
        <div class="html-explorer__element-instances hidden">
          ${elements[elementName].map((instance, index) => `
            <div class="html-explorer__element-instance">
              <h4>Instance #${index + 1}</h4>
              <div class="html-explorer__element-html">
                <pre><code>${this.escapeHtml(instance.html)}</code></pre>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      
      elementsList.appendChild(elementItem);
    });
    
    container.appendChild(elementsList);
    return container;
  }

  /**
   * Create the styles tab content
   */
  createStylesTab() {
    const styles = parseHtmlService.getStyles();
    const container = document.createElement('div');
    container.className = 'html-explorer__tab-content html-explorer__tab-content--styles';
    
    if (styles.length === 0) {
      container.innerHTML = '<p>No styles found</p>';
      return container;
    }
    
    // Create a list of styles
    const stylesList = document.createElement('div');
    stylesList.className = 'html-explorer__styles-list';
    
    styles.forEach((style, index) => {
      const styleItem = document.createElement('div');
      styleItem.className = 'html-explorer__style-item';
      
      if (style.inline) {
        styleItem.innerHTML = `
          <h3 class="html-explorer__style-name">Inline Style #${index + 1}</h3>
          <div class="html-explorer__style-content">
            <pre><code>${this.escapeHtml(style.content)}</code></pre>
          </div>
        `;
      } else {
        styleItem.innerHTML = `
          <h3 class="html-explorer__style-name">External Style #${index + 1}</h3>
          <div class="html-explorer__style-href">
            <a href="${style.href}" target="_blank">${style.href}</a>
          </div>
          <div class="html-explorer__style-media">Media: ${style.media}</div>
        `;
      }
      
      stylesList.appendChild(styleItem);
    });
    
    container.appendChild(stylesList);
    return container;
  }

  /**
   * Create the scripts tab content
   */
  createScriptsTab() {
    const scripts = parseHtmlService.getScripts();
    const container = document.createElement('div');
    container.className = 'html-explorer__tab-content html-explorer__tab-content--scripts';
    
    if (scripts.length === 0) {
      container.innerHTML = '<p>No scripts found</p>';
      return container;
    }
    
    // Create a list of scripts
    const scriptsList = document.createElement('div');
    scriptsList.className = 'html-explorer__scripts-list';
    
    scripts.forEach((script, index) => {
      const scriptItem = document.createElement('div');
      scriptItem.className = 'html-explorer__script-item';
      
      const attributes = [];
      if (script.async) attributes.push('async');
      if (script.defer) attributes.push('defer');
      
      if (script.inline) {
        scriptItem.innerHTML = `
          <h3 class="html-explorer__script-name">Inline Script #${index + 1}</h3>
          <div class="html-explorer__script-type">Type: ${script.type}</div>
          ${attributes.length > 0 ? `<div class="html-explorer__script-attrs">Attributes: ${attributes.join(', ')}</div>` : ''}
          <div class="html-explorer__script-content">
            <pre><code>${this.escapeHtml(script.content)}</code></pre>
          </div>
        `;
      } else {
        scriptItem.innerHTML = `
          <h3 class="html-explorer__script-name">External Script #${index + 1}</h3>
          <div class="html-explorer__script-src">
            <a href="${script.src}" target="_blank">${script.src}</a>
          </div>
          <div class="html-explorer__script-type">Type: ${script.type}</div>
          ${attributes.length > 0 ? `<div class="html-explorer__script-attrs">Attributes: ${attributes.join(', ')}</div>` : ''}
        `;
      }
      
      scriptsList.appendChild(scriptItem);
    });
    
    container.appendChild(scriptsList);
    return container;
  }

  /**
   * Add event listeners for tab switching
   */
  addTabEventListeners() {
    const tabButtons = this.container.querySelectorAll('.html-explorer__tab-btn');
    const tabContents = this.container.querySelectorAll('.html-explorer__tab-content');
    
    tabButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Remove active class from all tabs
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to the clicked tab
        button.classList.add('active');
        const tabName = button.getAttribute('data-tab');
        this.container.querySelector(`.html-explorer__tab-content--${tabName}`).classList.add('active');
      });
    });
    
    // Add event listeners for component toggles
    this.container.querySelectorAll('.html-explorer__component-toggle').forEach(toggle => {
      toggle.addEventListener('click', () => {
        const instances = toggle.nextElementSibling;
        instances.classList.toggle('hidden');
        toggle.textContent = instances.classList.contains('hidden') ? 'View instances' : 'Hide instances';
      });
    });
    
    // Add event listeners for element toggles
    this.container.querySelectorAll('.html-explorer__element-toggle').forEach(toggle => {
      toggle.addEventListener('click', () => {
        const instances = toggle.nextElementSibling;
        instances.classList.toggle('hidden');
        toggle.textContent = instances.classList.contains('hidden') ? 'View instances' : 'Hide instances';
      });
    });
  }

  /**
   * Helper to escape HTML for safe display
   * @param {string} html HTML string to escape
   * @returns {string} Escaped HTML
   */
  escapeHtml(html) {
    const div = document.createElement('div');
    div.textContent = html;
    return div.innerHTML;
  }
}

export default HtmlExplorer; 