// 1. Crear la interfaz Animal
interface Animal {
    nombre: string;
    gritar(): string;
}

// 2. Crear las clases Perro, Gato y Vaca

class Perro implements Animal {
    nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    gritar(): string {
        return "Guau";
    }
}

class Gato implements Animal {
    nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    gritar(): string {
        return "Miau";
    }
}

class Vaca implements Animal {
    nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    gritar(): string {
        return "Muuu";
    }
}

// 3. Función describirAnimal
function describirAnimal(animal: Animal): void {
    console.log(`El animal ${animal.nombre} hace ${animal.gritar()}`);
}

// 4. Crear las constantes perro, vaca y gato

const perro = new Perro("Firulais");
const vaca = new Vaca("Lola");
const gato = new Gato("Michi");

// 5. Ejecutar describirAnimal para cada animal

describirAnimal(perro);
describirAnimal(vaca);
describirAnimal(gato);

// 6. Crear el Enum DiasSemana

enum DiasSemana {
    Lunes,
    Martes,
    Miercoles,
    Jueves,
    Viernes,
    Sabado,
    Domingo
}

// 7. Variable que puede contener número o string

let messi: number | string = "Messi";

messi = 10;


// 8. Crear la interfaz genérica Fila<T>

interface Fila<T> {
    agregar(elemento: T): void;
    remover(): T | undefined;
}

// Clase genérica que implementa Fila<T>
class FilaGenerica<T> implements Fila<T> {
    private elementos: T[] = [];

    agregar(elemento: T): void {
        this.elementos.push(elemento);
    }

    remover(): T | undefined {
        return this.elementos.shift();
    }
}

// 9. Crear una fila para números, una para strings y una para animales

const filaNumeros = new FilaGenerica<number>();
const filaStrings = new FilaGenerica<string>();
const filaAnimales = new FilaGenerica<Animal>();

// 10. Agregar elementos a cada fila

// Fila de números
filaNumeros.agregar(10);
filaNumeros.agregar(20);
filaNumeros.agregar(30);

// Fila de strings
filaStrings.agregar("Hola");
filaStrings.agregar("Mundo");
filaStrings.agregar("TypeScript");

// Fila de animales
filaAnimales.agregar(perro);
filaAnimales.agregar(vaca);
filaAnimales.agregar(gato);

// Remover un elemento de cada fila
filaNumeros.remover();
filaStrings.remover();
filaAnimales.remover();