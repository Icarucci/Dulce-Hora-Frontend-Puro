let wifiVisible = false; // estado inicial

// Datos de la WiFi definidos directamente en el frontend
const wifiData = {
  ssid: "Dulcehora",
  password: "Medialuna1"
  // Si querés cambiarlo, solo editás acá.
};

function toggleWifi() {
  const wifiBox = document.getElementById("wifiBox");
  const wifiBtn = document.getElementById("wifiBtn");

  // Si actualmente está visible → ocultar
  if (wifiVisible) {
    wifiBox.style.display = "none";
    wifiBtn.textContent = "Mostrar WiFi del día";
    wifiVisible = false;
    return;
  }

  // Mostrar datos sin fetch
  document.getElementById("wifiTexto").innerText =
    `📶 WiFi: ${wifiData.ssid}\n🔑 Contraseña: ${wifiData.password}`;

  wifiBox.style.display = "block";
  wifiBtn.textContent = "Ocultar WiFi";
  wifiVisible = true;
}