const axios = require('axios');

// 🔴 PASO CRÍTICO: Pega tu llave dentro de las comillas de abajo
const MI_API_KEY = "pegalallave";

// Tu usuario y región (Hardcodeado para esta prueba)
const NOMBRE = "1Fujimm";
const TAG = "1312";
const REGION = "latam";

// El endpoint (la dirección web) para ver tus últimas partidas
const URL = `https://api.henrikdev.xyz/valorant/v3/matches/${REGION}/${NOMBRE}/${TAG}`;

async function obtenerDatos() {
    console.log(`📡 Conectando a Riot para espiar a ${NOMBRE}...`);

    try {
        const respuesta = await axios.get(URL, {
            headers: {
                // Aquí es donde presentamos tu "Pase VIP"
                'Authorization': MI_API_KEY
            }
        });

        const datos = respuesta.data;
        
        console.log("✅ ¡CONEXIÓN EXITOSA!");
        console.log("------------------------------------------------");
        // Mostramos solo un dato pequeño para no saturar la consola
        console.log(`🎮 Última partida jugada en: ${datos.data[0].metadata.map}`);
        console.log(`🔫 Modo de juego: ${datos.data[0].metadata.mode}`);
        console.log(`📅 Fecha: ${datos.data[0].metadata.game_start_patched}`);
        console.log("------------------------------------------------");

    } catch (error) {
        console.error("❌ ERROR DE SISTEMA:");
        if (error.response) {
            // El servidor respondió pero con error (401, 404, etc)
            console.error(`Código: ${error.response.status}`);
            console.error(`Mensaje: ${error.response.data.errors[0].message}`);
        } else {
            console.error(error.message);
        }
    }
}

// Ejecutamos la función
obtenerDatos();
