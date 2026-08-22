
// 1. Interfaz Animal
interface Animal {
  nombre: string;
  gritar(): string;
}

// 2. Clases perro,gato,vaca

class Perro implements Animal {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  gritar(): string {
    return "¡Guau guau!";
  }
}

class Gato implements Animal {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  gritar(): string {
    return "¡Miau miau!";
  }
}

class Vaca implements Animal {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  gritar(): string {
    return "¡Muuu muuu!";
  }
}

// 3. Función “describirAnimal”
function describirAnimal(animal: Animal): void {
  console.log(`El animal ${animal.nombre} hace ${animal.gritar()}`);
}

// 4. Constantes 
const perro: Perro = new Perro("Simona");
const gato: Gato = new Gato("Vito");
const vaca: Vaca = new Vaca("Catalina");

//  5. Ejecutar el metodo "describirAnimal"
describirAnimal(perro);
describirAnimal(gato);
describirAnimal(vaca);

// 6. Enum DiasSemana
enum DiasSemana {
  Lunes,
  Martes,
  Miercoles,
  Jueves,
  Viernes,
  Sabado,
  Domingo
}

// 7. Variable que puede ser number | string
let valor: number | string = "Messi";
valor = 10;

// 8. Clase genérica que implementa la interfaz Fila<T>
interface Fila<T> {
  agregar(elemento: T): void;
  remover(): T | undefined;
}

class FilaGenerica<T> implements Fila<T> {
  private elementos: T[] = [];

  agregar(elemento: T): void {
    this.elementos.push(elemento);
  }

  remover(): T | undefined {
    return this.elementos.shift();
  }
}

// 9. Filas tipadas
const filaNumeros: FilaGenerica<number> = new FilaGenerica<number>();
const filaStrings: FilaGenerica<string> = new FilaGenerica<string>();
const filaAnimales: FilaGenerica<Animal> = new FilaGenerica<Animal>();

// 10. Agregar elementos y luego remover uno de cada fila
filaAnimales.agregar(perro);
filaAnimales.agregar(vaca);
filaAnimales.agregar(gato);

filaNumeros.agregar(10);
filaNumeros.agregar(20);
filaNumeros.agregar(30);

filaStrings.agregar("TypeScript");
filaStrings.agregar("JavaScript");
filaStrings.agregar("Node.js");

// Remover un elemento de cada fila
filaAnimales.remover();
filaNumeros.remover();
filaStrings.remover();

