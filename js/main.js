// App de clima - usa 7Timer! (civillight, sin API key) y un CSV local de ciudades
// Contrato rápido:
// - Input: ciudad desde <input list> o geolocalización
// - Output: render de resumen de hoy y 7 días de pronóstico
// - Errores: muestra mensajes en #status

(function () {
	const csvPath = 'city_coordinates.csv';
	const cityInput = document.getElementById('cityInput');
	const citiesList = document.getElementById('cities');
	const searchBtn = document.getElementById('searchBtn');
	const geoBtn = document.getElementById('geoBtn');
	const statusEl = document.getElementById('status');
	const currentContent = document.getElementById('currentContent');
	const forecastGrid = document.getElementById('forecastGrid');

	let cities = [];

	// Utilidades
	const setStatus = (msg, type = 'info') => {
		statusEl.textContent = msg || '';
		statusEl.className = `status ${type}`;
	};

	const parseCSV = (text) => {
		// Sencillo parser CSV (sin comillas escapadas complejas)
		const lines = text.trim().split(/\r?\n/);
		const headers = lines.shift().split(',');
		return lines.map((line) => {
			const parts = line.split(',');
			const obj = {};
			headers.forEach((h, i) => (obj[h.trim()] = (parts[i] || '').trim()));
			return obj;
		});
	};

	const populateDatalist = (data) => {
		citiesList.innerHTML = '';
		const frag = document.createDocumentFragment();
		data.forEach((row) => {
			const opt = document.createElement('option');
			opt.value = `${row.city}, ${row.country}`;
			opt.dataset.lat = row.latitude;
			opt.dataset.lon = row.longitude;
			frag.appendChild(opt);
		});
		citiesList.appendChild(frag);
	};

	const findCity = (query) => {
		if (!query) return null;
		// Normalizar para comparar por 'Ciudad, País'
		const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
		const q = norm(query);
		return cities.find((c) => {
			const label = `${c.city}, ${c.country}`;
			return norm(label) === q;
		}) || null;
	};

		const weatherCodeToText = (w) => {
			// Mapeo simple 7Timer! civillight "weather" -> texto (subset más común)
			const map = {
				clear: 'Despejado',
				pcloudy: 'Parcialmente nublado',
				mcloudy: 'Mayormente nublado',
				cloudy: 'Nublado',
				humid: 'Húmedo',
				lightrain: 'Lluvia ligera',
				oshower: 'Chubascos ocasionales',
				ishower: 'Chubascos aislados',
				lightsnow: 'Nieve ligera',
				rain: 'Lluvia',
				snow: 'Nieve',
				rainsnow: 'Aguanieve',
				ts: 'Tormenta',
				tsrain: 'Tormenta con lluvia'
			};
			return map[w] || w;
		};

			const weatherCodeToIcon = (w) => {
				// Mapea código a nombre de archivo en images/
				const map = {
					clear: 'clear.png',
					pcloudy: 'pcloudy.png',
					mcloudy: 'mcloudy.png',
					cloudy: 'cloudy.png',
					humid: 'humid.png',
					lightrain: 'lightrain.png',
					oshower: 'oshower.png',
					ishower: 'ishower.png',
					lightsnow: 'lightsnow.png',
					rain: 'rain.png',
					snow: 'snow.png',
					rainsnow: 'rainsnow.png',
					ts: 'tstorm.png',
					tsrain: 'tsrain.png',
					fog: 'fog.png',
					windy: 'windy.png'
				};
				return map[w] || 'clear.png';
			};

			const windCodeToText = (code) => {
				// 7Timer! 10m wind speed categories (1..8)
				const map = {
					1: 'Calma (<0.3 m/s)',
					2: 'Ligero (0.3–3.4 m/s)',
					3: 'Moderado (3.4–8.0 m/s)',
					4: 'Fresco (8.0–10.8 m/s)',
					5: 'Fuerte (10.8–17.2 m/s)',
					6: 'Temporal (17.2–24.5 m/s)',
					7: 'Tormenta (24.5–32.6 m/s)',
					8: 'Huracán (>32.6 m/s)'
				};
				return map[code] || String(code);
			};

		const fetchWeather = async (lat, lon) => {
			// 7Timer! machine-readable API via civillight JSON
			const url = new URL('http://www.7timer.info/bin/civillight.php');
			url.searchParams.set('lon', lon);
			url.searchParams.set('lat', lat);
			url.searchParams.set('ac', '0');
			url.searchParams.set('unit', 'metric');
			url.searchParams.set('output', 'json');
			url.searchParams.set('tzshift', '0');
			const res = await fetch(url);
			if (!res.ok) throw new Error(`Error API (${res.status})`);
			return res.json();
		};

		const renderCurrent = (json, placeLabel) => {
			const series = json?.dataseries;
			if (!Array.isArray(series) || series.length === 0) {
				currentContent.innerHTML = '<p class="muted">Sin datos para hoy.</p>';
				return;
			}
			const today = series[0];
			const dateStr = String(today.date);
			const yyyy = dateStr.slice(0, 4);
			const mm = dateStr.slice(4, 6);
			const dd = dateStr.slice(6, 8);
			const d = new Date(`${yyyy}-${mm}-${dd}T12:00:00`);
			const cond = weatherCodeToText(today.weather);
			const tmax = today?.temp2m?.max;
			const tmin = today?.temp2m?.min;
			const wind = today?.wind10m_max;
				currentContent.innerHTML = `
					<div class="current-row">
						<div>
							<h3>${placeLabel}</h3>
							<p class="muted">${d.toLocaleDateString()}</p>
							<div class="cond">
								<img src="images/${weatherCodeToIcon(today.weather)}" alt="${cond}" class="icon-img" width="48" height="48" style="vertical-align:middle; margin-right:.5em;" />
								${cond}
							</div>
						</div>
						<div class="temp">${typeof tmax === 'number' ? tmax + '°C' : '--'}</div>
					</div>
					<div class="current-extra">
						<span>Máx: ${typeof tmax === 'number' ? tmax + '°C' : '--'}</span>
						<span>Mín: ${typeof tmin === 'number' ? tmin + '°C' : '--'}</span>
						<span>Viento (max): ${typeof wind === 'number' ? windCodeToText(wind) : '--'}</span>
					</div>
				`;
		};

		const renderForecast = (json) => {
			const series = json?.dataseries;
			if (!Array.isArray(series) || series.length === 0) {
				forecastGrid.innerHTML = '';
				return;
			}
			const items = [];
			// Mostrar 7 días: si hay 7+ usar 7, si no los disponibles
			const n = Math.min(series.length, 7);
			for (let i = 0; i < n; i++) {
				const day = series[i];
				const dateStr = String(day.date);
				const yyyy = dateStr.slice(0, 4);
				const mm = dateStr.slice(4, 6);
				const dd = dateStr.slice(6, 8);
				const date = new Date(`${yyyy}-${mm}-${dd}T12:00:00`);
				const tmax = day?.temp2m?.max;
				const tmin = day?.temp2m?.min;
						items.push(`
							<div class="day">
								<div class="date">${date.toLocaleDateString(undefined, { weekday: 'short', day: '2-digit', month: 'short' })}</div>
								<div class="icon">
									<img src="images/${weatherCodeToIcon(day.weather)}" alt="${weatherCodeToText(day.weather)}" class="icon-img" width="36" height="36" style="vertical-align:middle; margin-right:.3em;" />
									${weatherCodeToText(day.weather)}
								</div>
								<div class="range"><span class="max">${typeof tmax === 'number' ? tmax + '°C' : '--'}</span> / <span class="min">${typeof tmin === 'number' ? tmin + '°C' : '--'}</span></div>
							</div>
						`);
			}
			forecastGrid.innerHTML = items.join('');
		};

	const searchByCityInput = async () => {
		const query = cityInput.value.trim();
		const match = findCity(query);
		if (!match) {
			setStatus('Ciudad no encontrada. Selecciona una opción de la lista.', 'warn');
			return;
		}
		await fetchAndRender(match.latitude, match.longitude, `${match.city}, ${match.country}`);
	};

	const fetchAndRender = async (lat, lon, label) => {
		try {
			setStatus('Cargando datos del clima...');
			const data = await fetchWeather(lat, lon);
			renderCurrent(data, label);
			renderForecast(data);
			setStatus('');
		} catch (e) {
			console.error(e);
			setStatus('No se pudo obtener el clima. Reintenta más tarde.', 'error');
		}
	};

	const useGeolocation = () => {
		if (!('geolocation' in navigator)) {
			setStatus('La geolocalización no está soportada en este navegador.', 'warn');
			return;
		}
		setStatus('Obteniendo tu ubicación...');
		navigator.geolocation.getCurrentPosition(
			(pos) => {
				const { latitude, longitude } = pos.coords;
				fetchAndRender(latitude, longitude, 'Mi ubicación');
			},
			(err) => {
				console.error(err);
				setStatus('No se pudo obtener tu ubicación.', 'error');
			},
			{ enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
		);
	};

	// Inicialización
	const init = async () => {
		try {
			setStatus('Cargando ciudades...');
			const res = await fetch(csvPath);
			if (!res.ok) throw new Error('No se pudo cargar el listado de ciudades');
			const csvText = await res.text();
			cities = parseCSV(csvText);
			populateDatalist(cities);
			setStatus('');
		} catch (e) {
			console.error(e);
			setStatus('No se pudo cargar la lista de ciudades.', 'error');
		}

		searchBtn?.addEventListener('click', searchByCityInput);
		cityInput?.addEventListener('keydown', (e) => {
			if (e.key === 'Enter') searchByCityInput();
		});
		geoBtn?.addEventListener('click', useGeolocation);
	};

	document.addEventListener('DOMContentLoaded', init);
})();
