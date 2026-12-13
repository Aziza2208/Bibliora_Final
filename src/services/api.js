export async function getJSON(path, signal) {
  const response = await fetch(path, { signal });
  if (!response.ok)
    throw new Error(
      response.status === 404 ? 'Book not found' : 'Could not load books. Please try again.'
    );
  return response.json();
}
