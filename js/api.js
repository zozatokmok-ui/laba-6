export async function requestJSON(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.json();
}
export const loadJSON = (file) => requestJSON('./data/' + file);
