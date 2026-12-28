import type { Capitulo } from "../rutas";

/** En los textos, `código`, **fuerte** y _énfasis_. */
export interface TextoCapitulo {
  titulo: string;
  bajada: string;
  demo?: string;
  hace: string[];
  porque: string[];
  tablaTitulo?: string;
  tabla?: [string, string][];
}

export const wiki = {
  ui: {
    grupos: ["Para empezar", "Motor de grilla", "Motor GPU", "En producción"],
    hace: "Qué hace",
    porque: "Por qué así",
    anterior: (n: string) => `Anterior: ${n}`,
    siguiente: (n: string) => `Siguiente: ${n}`,
    demoCampo: "Campo en funcionamiento",
    lanzar: "Lanzar onda",
    elegir: {
      pixeles: ["Los píxeles…", "se quedan en su lugar", "cambian de forma"],
      pagina: ["En la página hay…", "varios elementos", "uno principal"],
      consejos: {
        grillaVarios: "Usá la grilla: es liviana y soporta varias por página.",
        grillaUno: "Usá la grilla. Con un solo elemento podés subirle el detalle.",
        campoVarios: "Usá el campo, pero uno solo con varias formas: los navegadores limitan cuántos WebGL puede tener una página.",
        campoUno: "Usá el campo: es para esa escena principal. Prepará una imagen de respaldo."
      }
    },
    bucle: { velocidad: "Velocidad de la pantalla", calidad: "Calidad" },
    fases: [
      ["preUpdate", "Antes de simular. Acá conviene leer controles o preparar datos que la simulación va a usar."],
      ["update", "La fase por defecto para tus tareas de simulación. Reciben la duración fija del paso."],
      ["Escena: update", "El motor actualiza las entidades, como la grilla. No es una fase para registrar tareas: pasa entre update y postUpdate."],
      ["postUpdate", "La simulación de este paso ya terminó. Sirve para reaccionar al resultado."],
      ["preRender", "El canvas ya está limpio y todavía no hay nada dibujado. Es el lugar para un fondo propio."],
      ["render", "Dibujo que va por debajo de las entidades, con la cámara ya aplicada."],
      ["Escena: render", "Cada entidad se dibuja entre su estado anterior y el actual, según alpha."],
      ["postRender", "Todo está dibujado. Acá van los paneles y las mediciones que se muestran encima."]
    ],
    influencias: { activas: "Activas", lista: ["Puntero", "Ondas", "Textura", "Imán"] },
    mascaras: { transicion: "Transición", duracion: "Duración", textos: ["HOLA", "PIXEL"] },
    efectos: {
      cadena: "La cadena, en orden",
      lista: ["Disolver", "Barrido", "Onda expansiva", "Ciclo de paleta", "Ondulación", "Estela magnética", "Respiración de color", "Interferencia", "Caída", "Constelación", "Foco del puntero"]
    },
    formas: { voxeles: "Vóxeles", superficie: "Sólo la superficie", todos: "Todos", archivo: "esfera.ts" },
    fasesArchivo: "tareas.ts",
    orden: { titulo: "Orden de los puntos", kinepix: "Como lo hace Kinepix", azar: "Al azar" },
    progreso: "Progreso",
    fuerzas: { resorte: "Resorte", freno: "Freno", velocidad: "Velocidad de cada píxel", ver: "Ver", ocultar: "Ocultar", valores: "Valores del motor" },
    buffers: { velocidad: "Velocidad", lenta: "Lenta", rapida: "Rápida" },
    calidad: {
      velocidad: "Velocidad con 80 mil píxeles",
      causa: "Lo que frena es…",
      placa: "la placa de video",
      otra: "otra cosa",
      medir: "Medir de nuevo",
      midiendo: "Midiendo…",
      primera: (f: number) => `${f} cuadros por segundo. La primera medición no cuenta, porque incluye el armado de las formas.`,
      minimo: (f: number) => `${f} cuadros por segundo. Ya está en el escalón más bajo.`,
      baja: (f: number, n: number) => `${f} cuadros por segundo: medición baja número ${n}.`,
      bien: (f: number) => `${f} cuadros por segundo. Va bien, no toca nada.`,
      vuelve: (n: string) => `Bajar no ayudó: vuelve a ${n} y deja de intervenir.`,
      pasa: (n: string) => `Tres mediciones bajas seguidas: pasa a ${n} píxeles.`
    },
    accesibilidad: { movimiento: "Movimiento", completo: "Completo", reducido: "Reducido", siguiente: "Forma siguiente" }
  },
  capitulos: {
    elegir: {
      titulo: "¿Grilla o campo?",
      bajada: "Kinepix trae dos motores que se usan por separado. La diferencia está en si los píxeles se quedan en su lugar o viajan.",
      demo: "Grilla en funcionamiento",
      hace: ["La **grilla** divide el canvas en celdas fijas y les cambia el tamaño, el color y el desplazamiento.", "El **campo** tiene una cantidad fija de píxeles sueltos en 3D y los lleva de una forma a otra."],
      porque: ["Una grilla es liviana, funciona en cualquier navegador y puede haber varias en la misma página.", "Mover decenas de miles de puntos uno por uno en JavaScript no alcanza a tiempo. Por eso el campo hace la cuenta en la placa de video, con WebGL2."],
      tabla: [["Grilla", "kinepix o, si usás React, @kinepix/react"], ["Campo", "@kinepix/gpu, que incluye su entrada para React"]]
    },
    bucle: {
      titulo: "Un paso siempre dura lo mismo",
      bajada: "La simulación avanza en pasos iguales, sin importar cada cuánto dibuja la pantalla.",
      demo: "Relación entre los cuadros de la pantalla y los pasos de simulación",
      hace: ["Cada cuadro suma el tiempo que pasó en un acumulador. Mientras alcance para un paso entero, la simulación avanza un paso y lo descuenta.", "Lo que sobra se guarda para el cuadro siguiente. Esa fracción se llama _alpha_ y sirve para dibujar entre el estado anterior y el actual."],
      porque: ["Con pasos iguales, un efecto dura lo mismo en una pantalla de 60 Hz y en una de 144 Hz.", "Hay un tope de tres pasos por cuadro. Si el equipo se atrasa, el tiempo que sobra se descarta: tratar de recuperarlo lo atrasaría todavía más."],
      tablaTitulo: "Perfiles de calidad",
      tabla: [["low", "45 pasos por segundo"], ["medium", "60 pasos por segundo; es el que viene"], ["high", "75 pasos por segundo"]]
    },
    fases: {
      titulo: "Cada tarea en su turno",
      bajada: "Seis fases ordenan qué pasa antes y qué después dentro de un cuadro. Tocá una para ver para qué sirve.",
      hace: ["Registrás una tarea con un nombre, una fase y una prioridad. Dentro de la misma fase corren primero las de prioridad más baja.", "Las cuatro primeras casillas son simulación y se repiten en cada paso. Las cuatro últimas son dibujo y corren una vez por cuadro."],
      porque: ["Separar simulación y dibujo evita que una medición o un control se cuelen en la mitad de un cálculo.", "Si volvés a registrar una tarea con el mismo nombre, reemplaza a la anterior en lugar de duplicarse."]
    },
    celdas: {
      titulo: "Qué sabe cada celda",
      bajada: "Pasá el puntero sobre la grilla para leer los números que el motor guarda de esa celda en este momento.",
      demo: "Grilla ampliada para inspeccionar celdas",
      hace: ["`targetSize` es el tamaño al que la celda quiere llegar. `size` se acerca un poco en cada paso, y de ahí sale el movimiento suave.", "El desplazamiento y la opacidad guardan también su valor anterior, para dibujar a mitad de camino entre dos pasos."],
      porque: ["No hay un objeto por celda. Cada dato vive en su propia lista de números, una al lado de la otra en memoria, y recorrerlas es mucho más rápido.", "Tampoco se crea nada nuevo en cada cuadro, así que el navegador no tiene que frenar para limpiar memoria."],
      tablaTitulo: "Límite de celdas según el detalle",
      tabla: [["low", "120.000 celdas"], ["medium", "200.000 celdas"], ["high", "320.000 celdas"]]
    },
    influencias: {
      titulo: "Varias fuerzas, un solo tamaño",
      bajada: "En reposo, una celda mide cero. Todo lo que ves en la grilla es una influencia que la hace crecer.",
      demo: "Grilla con influencias que se pueden prender y apagar",
      hace: ["En cada paso, el tamaño buscado vuelve a cero y cada influencia activa aporta lo suyo: el puntero, las ondas, la textura y las máscaras.", "Cada una declara cómo se mezcla con las demás. Dos máscaras juntas, por ejemplo, se unen quedándose con el valor más alto."],
      porque: ["Como todas escriben en el mismo lugar, se combinan sin conocerse. Agregar una nueva no obliga a tocar las otras.", "Cada influencia recorre sólo el rectángulo que puede afectar, no la grilla entera."],
      tabla: [["hover", "Crecer cerca del puntero, o apartarse en modo reactive"], ["ripple", "Un anillo que se expande desde un punto"], ["noise", "Textura en movimiento: waves, perlin, cells o turbulence"], ["magnetic", "Atraer o empujar celdas hacia el puntero"]]
    },
    mascaras: {
      titulo: "Escribir con celdas",
      bajada: "Una máscara convierte un texto o una imagen en un peso para cada celda. La línea de tiempo pasa de una a otra.",
      demo: "Grilla que alterna entre las palabras HOLA y PIXEL",
      hace: ["El motor dibuja el texto o la imagen en un canvas oculto y lee cuánto cubre a cada celda. Ese valor, de 0 a 1, multiplica su tamaño.", "Cada paso de la línea de tiempo muestra una máscara durante un tiempo y después hace la transición a la siguiente."],
      porque: ["Los pesos se calculan una vez y se reutilizan mientras la máscara no cambie, porque leer píxeles de un canvas es lento.", "_dissolve_ usa una semilla fija: el orden parece azar, pero sale igual cada vez."],
      tabla: [["morph", "Interpola los pesos de las dos máscaras; es la que viene"], ["fade", "Baja la opacidad de una y sube la de la otra"], ["dissolve", "Cada celda cambia en un momento distinto"], ["travel", "Los píxeles encendidos vuelan de una máscara a la otra"], ["holdMs", "Cuánto se queda cada máscara: 2.500 ms"]]
    },
    efectos: {
      titulo: "Once efectos, siempre en el mismo orden",
      bajada: "Después de las influencias, cada celda pasa por esta cadena. Prendé varios y fijate cómo se suman.",
      demo: "Grilla con los efectos elegidos",
      hace: ["Cada efecto recibe la grilla como la dejó el anterior y puede cambiar tamaño, color, desplazamiento u opacidad.", "Si dos efectos tocan lo mismo, gana el que está más adelante en la cadena."],
      porque: ["Con un orden fijo, la misma configuración se ve siempre igual, sin importar cómo la escribiste.", "El foco del puntero es el último de los once porque oscurece lo que ya está listo. Los efectos propios, hechos con `defineEffect`, corren después."]
    },
    formas: {
      titulo: "Sólo la superficie",
      bajada: "Antes de moverse, cada forma se convierte en una lista de puntos. Éste es el corte de un sólido hueco.",
      demo: "Corte de un sólido con los vóxeles que se generan",
      hace: ["Una función contesta, para cada lugar del espacio, de qué color es el sólido o si está vacío. El motor se queda con los vóxeles que tienen algún vecino vacío.", "El resultado siempre tiene la cantidad exacta de puntos. Si faltan, los que sobran esperan fuera de la vista o se usan como estrellas."],
      porque: ["Los vóxeles de adentro no se ven, y gastarlos ahí le saca detalle a la superficie.", "Armar una forma lleva tiempo de procesador. Por eso se hace en turnos de 6 ms: la página sigue respondiendo y las formas viejas se siguen moviendo mientras tanto."]
    },
    orden: {
      titulo: "Los vecinos viajan juntos",
      bajada: "El píxel número 500 es el mismo en todas las formas. Lo que decide si el cambio se ve bien es quién es el 500 en cada una.",
      demo: "Recorridos de los píxeles entre dos formas",
      hace: ["Los puntos de cada forma se ordenan por su posición horizontal, con un corrimiento al azar de hasta un cuarto de unidad para cada lado.", "Así, el que estaba a la izquierda sigue a la izquierda, y las líneas de recorrido casi no se cruzan."],
      porque: ["Sin ordenar, cada píxel cruza toda la pantalla y el cambio se ve como ruido. Probá la opción _Al azar_.", "El toque de azar rompe la fila perfecta. Si no estuviera, se vería una cortina que barre de lado a lado."]
    },
    progreso: {
      titulo: "No salen todos a la vez",
      bajada: "Vos manejás un solo número, el progreso. Cada píxel lo interpreta con un poco de demora según su semilla.",
      demo: "Curvas de avance de cinco píxeles con semillas distintas",
      hace: ["La semilla demora la salida hasta 0,45 del recorrido. Desde ahí, cada píxel tarda 0,55 en llegar, con arranque y frenada suaves.", "Cerca de cada número entero la forma se queda quieta, desde 0,88 hasta 1,12 por ejemplo, para que haya tiempo de verla."],
      porque: ["Como el avance depende sólo del progreso, funciona igual para adelante y para atrás. Por eso se puede atar al scroll.", "La semilla mezcla el orden del píxel con azar: los vecinos salen cerca, pero no en fila."]
    },
    fuerzas: {
      titulo: "Un resorte y un freno",
      bajada: "Los píxeles no saltan a su destino: lo persiguen. Mové el puntero, hacé clic y cambiá los valores.",
      demo: "Píxeles que reaccionan al puntero y vuelven a su lugar",
      hace: ["El resorte tira hacia el destino con más fuerza cuanto más lejos está el píxel. El freno le saca velocidad todo el tiempo.", "El puntero empuja hacia afuera y hacia la cámara. Un clic lanza un anillo que hace lo mismo a medida que avanza."],
      porque: ["Sumar fuerzas evita coordinar animaciones: si tocás el puntero en medio de una transición, las dos cosas conviven.", "Cada paso dura como máximo 33 ms. Si la página se traba, el resorte no sale disparado al volver."],
      tablaTitulo: "Valores del motor",
      tabla: [["Resorte", "70"], ["Freno", "9,5"], ["Puntero", "26 hacia los lados y 22 hacia la cámara"], ["Ondas", "Hasta 4 a la vez, durante 1,6 segundos"]]
    },
    buffers: {
      titulo: "Leer de uno, escribir en el otro",
      bajada: "La posición y la velocidad de cada píxel viven en la memoria de la placa de video. Nunca vuelven a JavaScript mientras se anima.",
      demo: "Dos buffers que alternan lectura y escritura",
      hace: ["Un _vertex shader_ lee el estado del buffer A, calcula un paso y lo escribe en el B. En el cuadro siguiente es al revés. La técnica se llama _transform feedback_.", "Después, una sola orden de dibujo pinta todos los puntos."],
      porque: ["No se puede leer y escribir el mismo buffer a la vez; con dos, cada paso parte de un estado completo.", "JavaScript sólo manda el progreso, el tiempo, el puntero y poco más. Su costo es casi el mismo con 10 mil píxeles que con 200 mil."],
      tabla: [["Estado por píxel", "6 números: posición y velocidad en 3D"], ["Memoria con 80 mil", "1,92 MB por buffer"], ["Órdenes por cuadro", "Una para simular y una para dibujar"]]
    },
    calidad: {
      titulo: "Bajar una vez, no oscilar",
      bajada: "Si la velocidad se mantiene baja, el campo usa menos píxeles. Elegí a cuánto corre el equipo y mirá qué decide el motor.",
      hace: ["Mide los cuadros por segundo cada 700 ms. Con tres mediciones seguidas por debajo de 45, baja un escalón: 60 %, 35 % y 20 % de la cantidad pedida.", "Nunca usa menos de 10 mil píxeles."],
      porque: ["Sólo baja. Si también subiera, un equipo justo pasaría de un nivel al otro sin parar.", "Si bajar no mejora al menos un 10 %, el problema es otro: una pantalla de 30 Hz o una página muy cargada. Entonces devuelve el escalón y deja de intervenir."],
      tabla: [["adaptive", "Activado; pasá false para fijar la cantidad"], ["onQualityChange", "Te avisa la cantidad nueva"], ["getStats()", "Cantidad, cuadros por segundo y tiempo de JavaScript"]]
    },
    accesibilidad: {
      titulo: "Para todas las personas y equipos",
      bajada: "Si alguien pidió menos movimiento en su sistema, el campo muestra cada forma terminada y quieta.",
      demo: "Campo con y sin movimiento reducido",
      hace: ["Con movimiento reducido no hay giro, oleaje, pulsos ni reacción al puntero. Cada cambio de progreso muestra directamente la forma más cercana.", "La grilla apaga la respiración, las ondas, el imán, la vibración y la inclinación."],
      porque: ["Una animación grande puede marear. Seguir la preferencia del sistema es lo que viene por defecto, no algo que haya que recordar.", "Los lectores de pantalla leen el texto que dibuja la grilla. El campo es decorativo y queda oculto, salvo que le pongas `aria-label`."],
      tabla: [["Sin WebGL2", "createPixelField lanza un error; en React se muestra fallback"], ["Fuera de la vista", "Los dos motores se pausan solos"], ["Contexto perdido", "El campo se recupera sin que hagas nada"]]
    }
  } as Record<Capitulo, TextoCapitulo>
};
