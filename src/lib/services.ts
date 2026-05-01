export type Service = {
  id: string;
  name: string;
  benefit: string;
  description: string;
  duration: number; // minutos
  priceFrom: number;
};

export const SERVICES: Service[] = [
  {
    id: 'bano',
    name: 'Baño e higiene',
    benefit: 'Pelaje limpio, suave y sin olores',
    description: 'Baño con productos de calidad, secado profesional y revisión completa.',
    duration: 45,
    priceFrom: 25
  },
  {
    id: 'corte',
    name: 'Corte y peinado',
    benefit: 'Estilo cuidado, adaptado a tu perro',
    description: 'Corte personalizado según raza y preferencia, con acabado peinado.',
    duration: 60,
    priceFrom: 35
  },
  {
    id: 'completa',
    name: 'Sesión completa',
    benefit: 'Todo en uno: baño + corte + uñas + oídos',
    description: 'La opción más elegida. Sale perfecto, descansado y listo.',
    duration: 90,
    priceFrom: 45
  },
  {
    id: 'stripping',
    name: 'Stripping',
    benefit: 'Técnica especializada para pelo duro',
    description: 'Stripping manual respetando el manto. Ideal para terriers y similares.',
    duration: 90,
    priceFrom: 55
  },
  {
    id: 'deslanado',
    name: 'Deslanado intensivo',
    benefit: 'Adiós al subpelo y a la muda',
    description: 'Eliminamos el pelo muerto y reducimos drásticamente la caída en casa.',
    duration: 60,
    priceFrom: 40
  },
  {
    id: 'unas-oidos',
    name: 'Corte uñas + oídos',
    benefit: 'Higiene rápida y segura',
    description: 'Mantén uñas y oídos al día. Servicio express sin estrés.',
    duration: 20,
    priceFrom: 15
  }
];

export const getService = (id: string) => SERVICES.find((s) => s.id === id);
