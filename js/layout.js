export const loadComponent = async (selector, filePath) => {
  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error(`Error: Page not found`);
    }
    const html = await response.text();
    const container = document.querySelector(selector);

    if (!container) {
      return;
    }
    container.innerHTML = html;
  } catch (error) {
    console.log(error);
  }
};
