// =========================================================================
// 1. SELECTOR DINÁMICO: Dibuja las preguntas de los 4 métodos automáticamente
// =========================================================================
function cambiarMetodo() {
    const metodoSeleccionado = document.getElementById('metodo').value;
    const contenedor = document.getElementById('campos-dinamicos');
    
    document.getElementById('panel-resultado').classList.add('hidden');

    // --- FORMULARIO REBA ---
    if (metodoSeleccionado === 'reba') {
        contenedor.innerHTML = `
            <div class="grupo-formulario">
                <h3>REBA - Grupo A (Tronco, Cuello, Piernas)</h3>
                <label for="tronco">Posición del Tronco:</label>
                <select id="tronco">
                    <option value="1">Erguido / Recto (1)</option>
                    <option value="2">Flexión o Extensión 0° a 20° (2)</option>
                    <option value="3">Flexión 20° a 60° / Extensión >20° (3)</option>
                    <option value="4">Flexión mayor a 60° (4)</option>
                </select>
                <label for="tronco_mod">Modificador de Tronco:</label>
                <select id="tronco_mod"><option value="0">Normal (0)</option><option value="1">Torsión o inclinación lateral (+1)</option></select>
                
                <label for="cuello">Posición del Cuello:</label>
                <select id="cuello"><option value="1">Flexión 0° a 20° (1)</option><option value="2">Flexión >20° o Extensión (2)</option></select>
                <label for="cuello_mod">Modificador de Cuello:</label>
                <select id="cuello_mod"><option value="0">Normal (0)</option><option value="1">Torsión o inclinación lateral (+1)</option></select>
                
                <label for="piernas">Soporte en Piernas:</label>
                <select id="piernas"><option value="1">Bilateral firme o sentado (1)</option><option value="2">Unilateral o inestable (2)</option></select>
                <label for="piernas_mod">Flexión de Rodillas:</label>
                <select id="piernas_mod"><option value="0">Sin flexión (0)</option><option value="1">Flexión 30° a 60° (+1)</option><option value="2">Flexión >60° (+2)</option></select>
                
                <label for="carga">Carga o Fuerza Aplicada:</label>
                <select id="carga"><option value="0">< 5 kg (0)</option><option value="1">5 a 10 kg (1)</option><option value="2">> 10 kg (2)</option></select>
                <label for="carga_mod">Tipo de Fuerza:</label>
                <select id="carga_mod"><option value="0">Suave / Estática (0)</option><option value="1">Brusca o rápida (+1)</option></select>
            </div>
            <div class="grupo-formulario">
                <h3>REBA - Grupo B (Brazos, Antebrazos, Muñecas)</h3>
                <label for="brazo">Posición del Brazo:</label>
                <select id="brazo">
                    <option value="1">Flexión/Extensión 0° a 20° (1)</option>
                    <option value="2">Extensión >20° o Flexión 20° a 45° (2)</option>
                    <option value="3">Flexión 45° a 90° (3)</option>
                    <option value="4">Flexión mayor a 90° (4)</option>
                </select>
                <label for="brazo_mod">Modificadores de Brazo:</label>
                <select id="brazo_mod"><option value="0">Normal (0)</option><option value="1">Hombro elevado o rotado (+1)</option><option value="-1">Punto de apoyo (-1)</option></select>
                
                <label for="antebrazo">Posición del Antebrazo:</label>
                <select id="antebrazo"><option value="1">Flexión entre 60° y 100° (1)</option><option value="2">Flexión <60° o >100° (2)</option></select>
                
                <label for="muneca">Posición de la Muñeca:</label>
                <select id="muneca"><option value="1">Neutras o flexión/extensión 0° a 15° (1)</option><option value="2">Flexión o extensión >15° (2)</option></select>
                <label for="muneca_mod">Modificador de Muñeca:</label>
                <select id="muneca_mod"><option value="0">Normal (0)</option><option value="1">Desviación radial/cubital o torsión (+1)</option></select>
                
                <label for="agarre">Calidad del Agarre:</label>
                <select id="agarre"><option value="0">Bueno (0)</option><option value="1">Regular (1)</option><option value="2">Malo (2)</option><option value="3">Inaceptable (3)</option></select>
            </div>
            <div class="grupo-formulario">
                <h3>Factores de Actividad</h3>
                <label for="actividad">Tipo de Actividad:</label>
                <select id="actividad"><option value="0">Intermitente (0)</option><option value="1">Estática o Repetitiva (+1)</option><option value="2">Cambios bruscos (+2)</option></select>
            </div>`;
    } 
    // --- FORMULARIO RULA ---
    else if (metodoSeleccionado === 'rula') {
        contenedor.innerHTML = `
            <div class="grupo-formulario">
                <h3>RULA - Grupo A (Extremidades Superiores)</h3>
                <label for="rula_brazo">Posición del Brazo:</label>
                <select id="rula_brazo"><option value="1">Flexión 0° a 20° (1)</option><option value="2">Extensión o Flexión 20°-45° (2)</option><option value="3">Flexión 45°-90° (3)</option><option value="4">Flexión >90° (4)</option></select>
                <label for="rula_brazo_mod">Modificador Brazo:</label>
                <select id="rula_brazo_mod"><option value="0">Normal (0)</option><option value="1">Hombro elevado/abducido (+1)</option></select>
                <label for="rula_antebrazo">Posición Antebrazo:</label>
                <select id="rula_antebrazo"><option value="1">Flexión 60°-100° (1)</option><option value="2">Fuera de rango (2)</option></select>
                <label for="rula_muneca">Posición Muñeca:</label>
                <select id="rula_muneca"><option value="1">Neutra (1)</option><option value="2">Flexión/Extensión suave (2)</option><option value="3">Flexión/Extensión extrema (3)</option></select>
                <label for="rula_muneca_mod">Desviación Muñeca:</label>
                <select id="rula_muneca_mod"><option value="0">No (0)</option><option value="1">Sí (+1)</option></select>
                <label for="rula_giro_muneca">Giro Muñeca:</label>
                <select id="rula_giro_muneca"><option value="1">Medio (1)</option><option value="2">Extremo (2)</option></select>
            </div>
            <div class="grupo-formulario">
                <h3>RULA - Grupo B (Cuello, Tronco, Piernas)</h3>
                <label for="rula_cuello">Posición Cuello:</label>
                <select id="rula_cuello"><option value="1">Flexión 0°-10° (1)</option><option value="2">Flexión 10°-20° (2)</option><option value="3">Flexión >20° (3)</option><option value="4">Extensión (4)</option></select>
                <label for="rula_cuello_mod">Modificador Cuello:</label>
                <select id="rula_cuello_mod"><option value="0">No (0)</option><option value="1">Torsión/Inclinación (+1)</option></select>
                <label for="rula_tronco">Posición Tronco:</label>
                <select id="rula_tronco"><option value="1">Erguido sentado (1)</option><option value="2">Flexión 0°-20° (2)</option><option value="3">Flexión 20°-60° (3)</option><option value="4">Flexión >60° (4)</option></select>
                <label for="rula_tronco_mod">Modificador Tronco:</label>
                <select id="rula_tronco_mod"><option value="0">No (0)</option><option value="1">Torsión/Inclinación (+1)</option></select>
                <label for="rula_piernas">Soporte Piernas:</label>
                <select id="rula_piernas"><option value="1">Bien apoyado / simétrico (1)</option><option value="2">Inestable / asimétrico (2)</option></select>
            </div>
            <div class="grupo-formulario">
                <h3>Factores de Control</h3>
                <label for="rula_musculo">Uso de Músculo:</label>
                <select id="rula_musculo"><option value="0">Ocasional (0)</option><option value="1">Estático o Repetitivo (+1)</option></select>
                <label for="rula_carga">Carga / Fuerza:</label>
                <select id="rula_carga"><option value="0"><2kg intermitente (0)</option><option value="1">2-10kg intermitente (1)</option><option value="2">2-10kg estática (+2)</option><option value="3">>10kg / brusco (+3)</option></select>
            </div>`;
    } 
    // --- FORMULARIO ROSA ---
    else if (metodoSeleccionado === 'rosa') {
        contenedor.innerHTML = `
            <div class="grupo-formulario">
                <h3>ROSA - Elementos del Puesto de Oficina</h3>
                <label for="rosa_silla">Silla (Altura y Profundidad):</label>
                <select id="rosa_silla"><option value="1">Adecuada / Rodillas 90° (1)</option><option value="2">Muy alta / muy baja / sin espacio (2)</option></select>
                <label for="rosa_respaldo">Respaldo (Soporte Lumbar):</label>
                <select id="rosa_respaldo"><option value="1">Adecuado con reclinación 95°-110° (1)</option><option value="2">Sin soporte lumbar o ángulo incorrecto (2)</option></select>
                <label for="rosa_pantalla">Pantalla de Visualización:</label>
                <select id="rosa_pantalla"><option value="1">A nivel de ojos y distancia correcta (1)</option><option value="2">Muy baja/alta o cuello girado (2)</option></select>
                <label for="rosa_perifericos">Ratón y Teclado:</label>
                <select id="rosa_perifericos"><option value="1">Alineados con hombros y muñecas rectas (1)</option><option value="2">Alejados / Desviación de muñeca (2)</option></select>
                <label for="rosa_duracion">Duración del Trabajo Diario:</label>
                <select id="rosa_duracion"><option value="0">Entre 1 y 4 horas (0)</option><option value="1">Más de 4 horas continuas (+1)</option><option value="-1">Menos de 1 hora diario (-1)</option></select>
            </div>`;
    } 
    // --- FORMULARIO OCRA ---
    else if (metodoSeleccionado === 'ocra') {
        contenedor.innerHTML = `
            <div class="grupo-formulario">
                <h3>OCRA Checklist - Factores de Riesgo</h3>
                <label for="ocra_recuperacion">Períodos de Recuperación / Descanso:</label>
                <select id="ocra_recuperacion"><option value="0">Ideal (10 min de descanso por cada hora) (0)</option><option value="3">Pausas insuficientes o mal distribuidas (3)</option><option value="10">Sin descansos / todo el turno continuo (10)</option></select>
                <label for="ocra_frecuencia">Frecuencia de Acciones por Minuto:</label>
                <select id="ocra_frecuencia"><option value="0">< 30 acciones/min (0)</option><option value="3">41 a 50 acciones/min (3)</option><option value="6">51 a 60 acciones/min (6)</option><option value="10">> 80 acciones/min (10)</option></select>
                <label for="ocra_fuerza">Fuerza Necesaria (Escala de Borg):</label>
                <select id="ocra_fuerza"><option value="0">Nulo o Ligero (0)</option><option value="2">Moderado (2)</option><option value="4">Intenso (4)</option><option value="8">Muy intenso / Extremo (8)</option></select>
                <label for="ocra_postura">Posturas Forzadas en Miembros Superiores:</label>
                <select id="ocra_postura"><option value="0">Posturas neutras (0)</option><option value="3">Postura incómoda < 50% del tiempo (3)</option><option value="8">Postura extrema > 50% del tiempo (8)</option></select>
                <label for="ocra_duracion">Multiplicador por Duración del Turno:</label>
                <select id="ocra_duracion"><option value="1.0">Turno normal de 7 a 8 horas (1.0)</option><option value="1.2">Turno extendido > 8 horas (1.2)</option><option value="0.7">Turno corto < 4 horas (0.7)</option></select>
            </div>`;
    }
}

// =========================================================================
// 2. MOTOR MATEMÁTICO DE CÁLCULO GENERAL
// =========================================================================
function calcularResultado() {
    const metodo = document.getElementById('metodo').value;
    let puntajeFinal = 0;

    if (metodo === 'reba') {
        const tronco = parseInt(document.getElementById('tronco').value) + parseInt(document.getElementById('tronco_mod').value);
        const cuello = parseInt(document.getElementById('cuello').value) + parseInt(document.getElementById('cuello_mod').value);
        const piernas = parseInt(document.getElementById('piernas').value) + parseInt(document.getElementById('piernas_mod').value);
        const carga = parseInt(document.getElementById('carga').value) + parseInt(document.getElementById('carga_mod').value);
        const brazo = parseInt(document.getElementById('brazo').value) + parseInt(document.getElementById('brazo_mod').value);
        const antebrazo = parseInt(document.getElementById('antebrazo').value);
        const muneca = parseInt(document.getElementById('muneca').value) + parseInt(document.getElementById('muneca_mod').value);
        const agarre = parseInt(document.getElementById('agarre').value);
        const actividad = parseInt(document.getElementById('actividad').value);
        
        puntajeFinal = tronco + cuello + piernas + carga + brazo + antebrazo + muneca + agarre + actividad;
        if (puntajeFinal > 15) puntajeFinal = 15;
        mostrarResultadosEstructurados(puntajeFinal, 'reba', 15);
    } 
    else if (metodo === 'rula') {
        const brazo = parseInt(document.getElementById('rula_brazo').value) + parseInt(document.getElementById('rula_brazo_mod').value);
        const antebrazo = parseInt(document.getElementById('rula_antebrazo').value);
        const muneca = parseInt(document.getElementById('rula_muneca').value) + parseInt(document.getElementById('rula_muneca_mod').value);
        const giro = parseInt(document.getElementById('rula_giro_muneca').value);
        const cuello = parseInt(document.getElementById('rula_cuello').value) + parseInt(document.getElementById('rula_cuello_mod').value);
        const tronco = parseInt(document.getElementById('rula_tronco').value) + parseInt(document.getElementById('rula_tronco_mod').value);
        const piernas = parseInt(document.getElementById('rula_piernas').value);
        const musculo = parseInt(document.getElementById('rula_musculo').value);
        const carga = parseInt(document.getElementById('rula_carga').value);

        puntajeFinal = Math.round(((brazo+antebrazo+muneca+giro) + (cuello+tronco+piernas)) / 2) + musculo + carga;
        if (puntajeFinal > 7) puntajeFinal = 7;
        if (puntajeFinal < 1) puntajeFinal = 1;
        mostrarResultadosEstructurados(puntajeFinal, 'rula', 7);
    } 
    else if (metodo === 'rosa') {
        const silla = parseInt(document.getElementById('rosa_silla').value);
        const respaldo = parseInt(document.getElementById('rosa_respaldo').value);
        const pantalla = parseInt(document.getElementById('rosa_pantalla').value);
        const perifericos = parseInt(document.getElementById('rosa_perifericos').value);
        const duracion = parseInt(document.getElementById('rosa_duracion').value);

        puntajeFinal = Math.round((silla + respaldo + pantalla + perifericos) / 2) + duracion;
        if (puntajeFinal > 10) puntajeFinal = 10;
        if (puntajeFinal < 1) puntajeFinal = 1;
        mostrarResultadosEstructurados(puntajeFinal, 'rosa', 10);
    } 
    else if (metodo === 'ocra') {
        const rec = parseInt(document.getElementById('ocra_recuperacion').value);
        const fre = parseInt(document.getElementById('ocra_frecuencia').value);
        const fue = parseInt(document.getElementById('ocra_fuerza').value);
        const pos = parseInt(document.getElementById('ocra_postura').value);
        const dur = parseFloat(document.getElementById('ocra_duracion').value);

        puntajeFinal = Math.round((rec + fre + fue + pos) * dur);
        mostrarResultadosEstructurados(puntajeFinal, 'ocra', 40);
    }
}

// =========================================================================
// 3. GENERADOR DE TABLAS Y GRÁFICOS DINÁMICOS EN PANTALLA
// =========================================================================
function mostrarResultadosEstructurados(puntaje, metodo, maximoMetodo) {
    const panel = document.getElementById('panel-resultado');
    panel.classList.remove('hidden');

    let riesgoTexto = "";
    let colorFondo = "";
    let colorTexto = "";
    let porcentajeGrafico = (puntaje / maximoMetodo) * 100;
    if (porcentajeGrafico > 100) porcentajeGrafico = 100;

    // Clasificación de Riesgos Unificada por Colores
    if ((metodo==='reba' && puntaje<=3) || (metodo==='rula' && puntaje<=2) || (metodo==='rosa' && puntaje<=3) || (metodo==='ocra' && puntaje<=11)) {
        riesgoTexto = "Bajo / Aceptable (No requiere intervención inmediata)";
        colorFondo = "#2e7d32"; // Verde
        colorTexto = "#e8f5e9";
    } else if ((metodo==='reba' && puntaje<=7) || (metodo==='rula' && puntaje<=4) || (metodo==='rosa' && puntaje<=5) || (metodo==='ocra' && puntaje<=22)) {
        riesgoTexto = "Medio (Estudiar y planificar mejoras a mediano plazo)";
        colorFondo = "#f57f17"; // Amarillo / Naranja
        colorTexto = "#fffde7";
    } else {
        riesgoTexto = "Alto / Crítico (Intervención urgente y rediseño de tareas)";
        colorFondo = "#c62828"; // Rojo
        colorTexto = "#ffebee";
    }

    // Inyectamos la Tabla y el Gráfico dinámico mediante HTML
    panel.innerHTML = `
        <h2 style="color: #1e3a1e; margin-bottom: 20px;">Reporte Ejecutivo Automatizado</h2>
        
        <table style="width:100%; border-collapse: collapse; margin-bottom: 25px; text-align: left; font-size: 14px;">
            <tr style="background-color: #f3f4f6;">
                <th style="padding: 10px; border: 1px solid #ddd;">Parámetro</th>
                <th style="padding: 10px; border: 1px solid #ddd;">Valor Resultante</th>
            </tr>
            <tr>
                <td style="padding: 10px; border: 1px solid #ddd; font-weight:bold;">Método Aplicado:</td>
                <td style="padding: 10px; border: 1px solid #ddd; text-transform: uppercase;">${metodo}</td>
            </tr>
            <tr>
                <td style="padding: 10px; border: 1px solid #ddd; font-weight:bold;">Puntuación Final:</td>
                <td style="padding: 10px; border: 1px solid #ddd; font-weight:bold; font-size: 16px;">${puntaje} pts (Máx: ${maximoMetodo})</td>
            </tr>
            <tr style="background-color: ${colorFondo}; color: ${colorTexto};">
                <td style="padding: 10px; border: 1px solid #ddd; font-weight:bold;">Diagnóstico de Riesgo:</td>
                <td style="padding: 10px; border: 1px solid #ddd; font-weight:bold;">${riesgoTexto}</td>
            </tr>
        </table>

        <h4 style="text-align: left; margin: 10px 0 5px 0; color: #374151;">Gráfico del Porcentaje de Exposición al Riesgo:</h4>
        <div style="width: 100%; background-color: #e5737333; border-radius: 20px; padding: 3px; border: 1px solid #ccc; box-sizing: border-box;">
            <div style="width: ${porcentajeGrafico}%; background: linear-gradient(90deg, #81c784, ${colorFondo}); height: 25px; border-radius: 20px; transition: width 0.5s ease-in-out; display: flex; align-items: center; justify-content: flex-end; padding-right: 10px; box-sizing: border-box;">
                <span style="color: white; font-weight: bold; font-size: 12px;">${Math.round(porcentajeGrafico)}%</span>
            </div>
        </div>
    `;
}

window.onload = function() {
    cambiarMetodo();
};