const URL = "https://mpab3475e4567ee98b2d.free.beeceptor.com/data";

async function consumirYDecodificar() {
    try {
        // 1. Consumir los datos desde el endpoint pUblico
        const response = await fetch(URL);
        const data = await response.json();

        // Buscamos el objeto que contenga el campo hexData
        const registro = data.find(obj => obj.hexData);

        if (!registro) {
            console.log("No se encontró ningún objeto con 'hexData'");
            return;
        }

        console.log(`Dispositivo: ${registro.device}`);
        console.log(`Fecha ISO: ${registro.timestamp}`);
        console.log(`Datos Hexadecimales crudos: ${registro.hexData}\n`);

        // 2. Convertir el string hexadecimal a un Buffer de bytes reales
        const buffer = Buffer.from(registro.hexData, 'hex');

        // 3. Interpretar los bloques de 4 bytes (32 bits) en formato Little-Endian (LE)
        // Cada float32 consume exactamente 4 bytes:
        const temperatura = buffer.readFloatLE(0); 
        const humedad     = buffer.readFloatLE(4); 
        const presion     = buffer.readFloatLE(8); 

        // 4. Mostrar los resultados en la consola con el formato solicitado
        console.log("=== RESULTADOS DECODFICADOS ===");
        console.log(`Temperatura: ${temperatura.toFixed(2)} °C`);
        console.log(`Humedad: ${humedad.toFixed(1)} %`);
        console.log(`Presión: ${presion.toFixed(1)} hPa`);

    } catch (error) {
        console.error("Error en el proceso:", error.message);
    }
}

consumirYDecodificar();
