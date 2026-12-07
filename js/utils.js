// Create element
/**
 *
 * @param {string} tagName
 * @param {string} className
 */
export const createEl = (tagName, className) => {
  const element = document.createElement(tagName);
  element.classList.add(className);
  return element;
};
