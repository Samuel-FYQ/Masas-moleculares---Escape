document.addEventListener("DOMContentLoaded", () => {

  const ejercicios = [
    { formula: "H₂O", masa: 18, elementos: { H: 1, O: 16 } },
    { formula: "CO₂", masa: 44, elementos: { C: 12, O: 16 } },
    { formula: "NH₃", masa: 17, elementos: { N: 14, H: 1 } },
    { formula: "CaCO₃", masa: 100, elementos: { Ca: 40, C: 12, O: 16 } },
    { formula: "H₂SO₄", masa: 98, elementos: { H: 1, S: 32, O: 16 } },
    { formula: "NaCl", masa: 58, elementos: { Na: 23, Cl: 35 } },
    { formula: "MgO", masa: 40, elementos: { Mg: 24, O: 16 } },
    { formula: "C₂H₆", masa: 30, elementos: { C: 12, H: 1 } }
  ];

  let nivel = 0;
  let cuenta = 5;   // Cuenta atrás que baja solo cuando fallan

  const nivelTxt = document.getElementById("nivel");
  const compuesto = document.getElementById("compuesto");
  const tabla = document.getElementById("tabla");
  const respuesta = document.getElementById("respuesta");
  const mensaje = document.getElementById("mensaje");
  const cuentaTxt = document.getElementById("cuenta");
  const final = document.getElementById("final");

  function cargar() {
    const ej = ejercicios[nivel];

    nivelTxt.textContent = `Ejercicio ${nivel + 1} de 8`;
    compuesto.textContent = ej.formula;

    tabla.innerHTML = "<strong>Masas atómicas:</strong><br>" +
      Object.entries(ej.elementos)
        .map(([el, m]) => `${el}: ${m}`)
        .join("<br>");

    respuesta.value = "";
    mensaje.textContent = "";
    cuentaTxt.textContent = `Cuenta atrás: ${cuenta}`;
  }

  cargar();

  document.getElementById("boton").addEventListener("click", () => {
    const ej = ejercicios[nivel];
    const valor = Number(respuesta.value);

    if (valor === ej.masa) {
      mensaje.textContent = "✔ Correcto";
      mensaje.className = "mensaje ok";

      nivel++;

      if (nivel < ejercicios.length) {
        setTimeout(cargar, 900);
      } else {
        final.innerHTML = `
          <h2>¡Prueba completada!</h2>
          <p>Has calculado correctamente todas las masas moleculares.</p>
          <p>El <strong>tercer dígito</strong> del candado real es:
            <span style="font-size: 2rem; color:#4ade80;">2</span>
          </p>
        `;
        final.classList.remove("oculto");
      }

    } else {
      mensaje.textContent = "✘ Incorrecto";
      mensaje.className = "mensaje error";

      // Resta 1 por fallo, sin bajar de 0
      if (cuenta > 0) cuenta--;

      cuentaTxt.textContent = `Cuenta atrás: ${cuenta}`;
    }
  });

});
