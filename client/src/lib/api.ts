export async function apiFetch(input: RequestInfo, init?: RequestInit) {
  const response = await fetch(input, init);
  if (response.ok && init?.method === 'GET') {
    const data = await response.clone().json();
    const cacheKey = `cache/${typeof input === 'string' ? input : input.url}`;
    await localStorage.setItem(cacheKey, JSON.stringify(data));
  }
  return response;
}
