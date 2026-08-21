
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

//  imprime en consola
describirAnimal(perro);
describirAnimal(gato);
describirAnimal(vaca);


