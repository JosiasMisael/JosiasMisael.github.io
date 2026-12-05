import { existsSync } from 'node:fs';
import { join } from 'node:path';

// Su foto: guarde el archivo en public/ como josias.jpg (o .jpeg, .png, .webp).
// Mientras no exista, la página se arma sin ella y sin huecos.
const opciones = ['josias.webp', 'josias.jpg', 'josias.jpeg', 'josias.png'];
const archivo = opciones.find((n) => existsSync(join(process.cwd(), 'public', n)));

export const foto = archivo ? `/${archivo}` : null;
