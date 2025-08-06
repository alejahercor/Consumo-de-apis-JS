document.addEventListener('DOMContentLoaded', () => {
  const btnBuscar = document.getElementById('buscar');
  const input = document.getElementById('pokemon');
  const resultado = document.getElementById('resultado');

  btnBuscar.addEventListener('click', async () => {
    const nombrePokemon = input.value.trim().toLowerCase();

    if (!nombrePokemon) {
      resultado.innerHTML = '<p class="error">⚠️ Ingresa un nombre o número</p>';
      return;
    }

    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombrePokemon}`);
      if (!response.ok) throw new Error('❌ Pokémon no encontrado');

      const data = await response.json();

      const statsHTML = data.stats.map(stat => `
        <div class="stat">
          <strong>${stat.stat.name.toUpperCase()}:</strong> ${stat.base_stat}
          <div class="progress-bar">
            <div class="fill" style="width: ${Math.min(stat.base_stat, 100)}%;"></div>
          </div>
        </div>
      `).join('');

      resultado.innerHTML = `
        <div class="pokemon-card">
          <h2>${data.name.toUpperCase()}</h2>
          <img src="${data.sprites.other['official-artwork'].front_default}" alt="${data.name}" />
          <p><strong>Tipo:</strong> ${data.types.map(t => t.type.name).join(', ')}</p>
          <p><strong>Altura:</strong> ${(data.height / 10).toFixed(1)} m</p>
          <p><strong>Peso:</strong> ${(data.weight / 10).toFixed(1)} kg</p>
          <p><strong>Experiencia Base:</strong> ${data.base_experience}</p>
          <h3>Estadísticas base:</h3>
          ${statsHTML}
        </div>
      `;
    } catch (error) {
      resultado.innerHTML = `<p class="error">${error.message}</p>`;
    }
  });
});
