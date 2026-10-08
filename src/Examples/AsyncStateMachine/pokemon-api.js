// Тонкий fetch-клиент к PokeAPI. Promise.reject с осмысленным Error —
// чтобы в state машине 'rejected' получал читабельное сообщение.

const BASE_URL = 'https://pokeapi.co/api/v2/pokemon';

export function fetchPokemon(name) {
  return fetch(`${BASE_URL}/${name}`).then(response => {
    if (response.ok) return response.json();
    return Promise.reject(new Error(`No pokemon with name "${name}".`));
  });
}

const api = { fetchPokemon };
export default api;
