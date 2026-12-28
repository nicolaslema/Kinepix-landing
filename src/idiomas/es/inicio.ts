export const inicio = {
  presentacion: "Presentación",
  sinGpu: "Este navegador no tiene WebGL2. En tu web, acá se mostraría la imagen de respaldo.",
  progreso: "Progreso entre las cuatro formas",
  formas: ["Paisaje", "Título", "Máquina", "Mar"],
  titulo: "Píxeles que viajan",
  bajada: "Kinepix es una librería para la web con dos motores: una grilla 2D que reacciona al puntero y un campo WebGL2 donde los mismos píxeles pasan de una forma a otra.",
  playground: "Abrir el playground",
  comoFunciona: "Ver cómo funciona",
  motores: {
    titulo: "Dos motores, según lo que tengan que hacer los píxeles",
    filas: ["Dibuja con", "Sirve para", "Transiciones", "Paquetes"],
    grilla: {
      titulo: "Grilla: se quedan en su lugar",
      texto: "`PixelGrid` cambia el tamaño, el color y el desplazamiento de cada celda. Pasá el puntero por arriba.",
      datos: ["WebGL2 cuando conviene; si no, Canvas 2D", "Tarjetas, botones y fondos, varios por página", "Línea de tiempo, o atada al scroll", "kinepix y @kinepix/react"]
    },
    campo: {
      titulo: "Campo: cruzan de una forma a otra",
      texto: "`PixelField` mueve decenas de miles de píxeles en 3D entre textos, imágenes y sólidos. Hacé clic para mandar una onda.",
      datos: ["WebGL2, con una imagen de respaldo si falta", "Portadas y relatos con scroll, una escena principal", "El progreso lo decidís vos, en los dos sentidos", "@kinepix/gpu, sin depender de los otros"]
    }
  },
  viaje: {
    titulo: "El viaje de un píxel",
    texto: "Ninguno aparece ni desaparece: cada píxel conserva su número en todas las formas. Estas cuatro decisiones hacen que se vea como un movimiento y no como ruido.",
    pasos: [
      ["1. La forma se vuelve puntos", "Un texto, una imagen o una función se convierte en una lista de posiciones y colores. De un sólido sólo se guarda la superficie, porque lo de adentro no se ve.", "Corte de un sólido donde sólo se generan los vóxeles del borde"],
      ["2. Se ordenan para viajar en grupo", "Los puntos se ordenan por su posición horizontal más un poco de azar. Así los vecinos siguen siendo vecinos en la forma siguiente.", "Píxeles que cruzan en grupo de un rectángulo a un círculo"],
      ["3. Un resorte los lleva", "Cada píxel persigue su destino con un resorte y un freno. El puntero y las ondas son fuerzas que se suman a ésa.", "Grilla de píxeles que se aparta del puntero y vuelve con un resorte"],
      ["4. La placa de video hace la cuenta", "Las posiciones viven en dos buffers que se turnan. JavaScript manda unos pocos números por cuadro y nunca recorre los píxeles.", "Dos buffers que se turnan para leer y escribir"]
    ],
    wiki: "Leer la wiki completa"
  },
  codigo: {
    titulo: "De npm a tu página",
    texto: "Kinepix está en npm. Instalás el paquete que vas a usar y con unas pocas líneas ya tenés píxeles en pantalla.",
    nombre: "Código de ejemplo",
    pestanas: [
      ["Instalar", "Terminal", "Cada paquete trae lo que necesita. La grilla y el campo se pueden usar juntos o por separado."],
      ["React", "Tarjeta.tsx", "Con un preset alcanza para empezar: éste responde a cada clic con una onda. El contenido va adentro y sigue siendo HTML común."],
      ["Sin framework", "grilla.ts", "Una sola función. La grilla va detrás del contenido del elemento y se ocupa del tamaño, del puntero y de frenar fuera de la pantalla."],
      ["GPU", "campo.ts", "El progreso va de 0 a la última forma. Lo podés atar al scroll, a un control o a una animación."]
    ]
  },
  paquetes: {
    titulo: "Cinco paquetes: instalás sólo lo que usás",
    lista: {
      "kinepix": "La grilla con una sola función, sin framework. Incluye core y effects.",
      "@kinepix/core": "Bucle, tareas por fase, escena, dibujo y puntero. La base de la grilla.",
      "@kinepix/effects": "La grilla con sus influencias, máscaras, línea de tiempo y once efectos.",
      "@kinepix/react": "El componente PixelGrid y su hook, con las mismas opciones que kinepix.",
      "@kinepix/gpu": "El campo WebGL2, sin dependencias. Trae su propia entrada para React."
    },
    nota: (version: string) => `Peso del módulo ESM de cada paquete, sin sus dependencias, comprimido con gzip y sin minificar, versión ${version}.`
  }
};
