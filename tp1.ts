// 1- Interfaz Animal

interface Animal {
  nombre: string;
  gritar(): string;
}

// 2- Clases Perro, Gato y Vaca

class Perro implements Animal {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  gritar(): string {
    return "¡Guau!";
  }
}

class Gato implements Animal {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  gritar(): string {
    return "¡Miau!";
  }
}

class Vaca implements Animal {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  gritar(): string {
    return "¡Muuu!";
  }
}

// 3- Función describirAnimal
function describirAnimal(animal: Animal): void {
  console.log(`El animal ${animal.nombre} hace ${animal.gritar()}`);
}

// 4- Crear constantes con sus tipos
const perro: Perro = new Perro("BamBi");
const gato: Gato = new Gato("Nala");
const vaca: Vaca = new Vaca("Juana");

// 5- Ejecucion método describirAnimal
describirAnimal(perro);
describirAnimal(gato);
describirAnimal(vaca);

// 6- Enum DiasSemana
enum DiasSemana {
  Lunes,
  Martes,
  Miercoles,
  Jueves,
  Viernes,
  Sabado,
  Domingo,
}

// 7- Variable de tipo Union (string | number)
let carta: string | number;
carta = "Ancho de bastos";
carta = 1;

// 8- Clase Genérica que implementa Fila<T>
interface Fila<T> {
  agregar(elemento: T): void;
  remover(): T | undefined;
}

class MiFila<T> implements Fila<T> {
  private elementos: T[] = [];

  agregar(elemento: T): void {
    this.elementos.push(elemento);
  }

  remover(): T | undefined {
    return this.elementos.shift();
  }
}

// 9- Instancias de las filas con tipos declarados

const filaNumeros: Fila<number> = new MiFila<number>();
const filaStrings: Fila<string> = new MiFila<string>();
const filaAnimales: Fila<Animal> = new MiFila<Animal>();

// 10- Agregar y remover elementos en cada fila

// Fila de animales
filaAnimales.agregar(perro);
filaAnimales.agregar(gato);
filaAnimales.agregar(vaca);

// Fila de números
filaNumeros.agregar(105);
filaNumeros.agregar(22);
filaNumeros.agregar(365);

// Fila de strings
filaStrings.agregar("Ayer");
filaStrings.agregar("Hoy");
filaStrings.agregar("siempre");

// Remover un elemento de cada fila
filaAnimales.remover();
filaNumeros.remover();
filaStrings.remover();
