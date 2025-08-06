document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("buscar");
  const resultado = document.getElementById("resultado");

  const API_KEY = '0e7112b66a5e70b8ba6cae0ca8a3a816';

  btn.addEventListener("click", async () => {
    const ciudad = document.getElementById("ciudad").value.trim();
    if (!ciudad) {
      resultado.innerHTML = '<p>Por favor ingresa una ciudad</p>';
      return;
    }

    try {
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${API_KEY}&units=metric&lang=es`);
      const data = await res.json();

      if (data.cod === 200) {
        const formatoHora = timestamp => {
          const fecha = new Date(timestamp * 1000);
          return fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
        };

        resultado.innerHTML = `
          <div class="tarjeta-resultado">
            <h2>📍 ${data.name}, ${data.sys.country}</h2>
            <p>🌡️ <strong>Temperatura:</strong> ${data.main.temp}°C</p>
            <p>🤒 <strong>Sensación:</strong> ${data.main.feels_like}°C</p>
            <p>🔽 <strong>Mín:</strong> ${data.main.temp_min}°C | 🔼 <strong>Máx:</strong> ${data.main.temp_max}°C</p>
            <p>💧 <strong>Humedad:</strong> ${data.main.humidity}%</p>
            <p>💨 <strong>Viento:</strong> ${data.wind.speed} m/s</p>
            <p>☁️ <strong>Cielo:</strong> ${data.weather[0].description}</p>
            <p>🌅 <strong>Salida del sol:</strong> ${formatoHora(data.sys.sunrise)}</p>
            <p>🌇 <strong>Puesta del sol:</strong> ${formatoHora(data.sys.sunset)}</p>
          </div>
        `;
      } else {
        resultado.innerHTML = `<p>❌ Ciudad no encontrada</p>`;
      }
    } catch (error) {
      resultado.innerHTML = `<p>⚠️ Error al consultar el clima</p>`;
      console.error(error);
    }
  });
});
