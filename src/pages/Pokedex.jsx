import { useState } from "react";
import axios from "axios";

export default function Pokedex() {

  const [search, setSearch] = useState("");
  const [pokemonFound, setPokemonFound] = useState(null);
  const [searchError, setSearchError] = useState(false);

  const searchPokemon = async (e) => {
    e.preventDefault();

    if (!search) return;

    setPokemonFound(null);
    setSearchError(false);

    try {
      const response = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${search.toLowerCase()}`
      );

      setPokemonFound({
        pokemon_name: response.data.name,
        pokemon_image: response.data.sprites.front_default,
        pokemon_type: response.data.types[0].type.name,
        pokemon_id: response.data.id
      });

    } catch {
      setSearchError(true);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold mb-4 text-blue-600">Pokédex</h2>

      <form onSubmit={searchPokemon} className="flex gap-4 mb-6">

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar Pokémon (ej: pikachu)"
          className="flex-1 border rounded px-4 py-2"
        />

        <button
          type="submit"
          className="bg-yellow-400 px-6 rounded font-semibold hover:bg-yellow-300"
        >
          Buscar
        </button>

      </form>

      {searchError && (
        <p className="text-red-500">Pokémon no encontrado</p>
      )}

      {pokemonFound && (

        <table className="w-full border text-center">

          <thead className="bg-slate-100">
            <tr>
              <th className="border p-2">Imagen</th>
              <th className="border p-2">Nombre</th>
              <th className="border p-2">Tipo</th>
              <th className="border p-2">ID</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="border p-2">
                <img
                  src={pokemonFound.pokemon_image}
                  className="mx-auto w-16"
                />
              </td>

              <td className="border p-2 uppercase">
                {pokemonFound.pokemon_name}
              </td>

              <td className="border p-2">
                {pokemonFound.pokemon_type}
              </td>

              <td className="border p-2">
                {pokemonFound.pokemon_id}
              </td>
            </tr>
          </tbody>

        </table>

      )}

    </div>
  );
}
