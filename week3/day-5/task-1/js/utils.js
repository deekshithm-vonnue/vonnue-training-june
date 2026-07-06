export async function fetchJSON(url, option) {
  try {
    const response = await fetch(url, option);

    if (!response.ok) {
      throw new Error(`response status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(error.message);
  }
}

export function showToast() {
  alert("Welcome");
}

export function debounce(func, delay) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}
showToast();
