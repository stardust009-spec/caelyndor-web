export type CurrentBook = {
  title: string;
  status: string;
  summary: string;
  /** Porcentaje real. Si no hay una cifra comprobada, se omite y no se dibuja la barra. */
  progress?: number;
  lastUpdate: string;
  nextMilestone: string;
  /** Nota del autor; si falta, la sección no se muestra. */
  authorNotes?: string;
  stages: {
    name: string;
    state: string;
    progress?: number;
  }[];
};

export const currentBook: CurrentBook = {
  title: "Sizigia: La Compasión también es Violencia",
  status: "Pulido cerrado",
  summary:
    "El primer libro de la saga troncal terminó su pulido en ambas partes. Glaciem, Noctalypse y la primera gran herida de Caelyndor se preparan para llegar al papel.",
  lastUpdate: "El 29 de diciembre de 2026 se cerró el pulido de la Parte 1 y la Parte 2.",
  nextMilestone: "Maquetación e impresión.",
  stages: [
    { name: "Escritura", state: "Completa", progress: 100 },
    { name: "Edición", state: "Pulido cerrado en ambas partes", progress: 100 },
    { name: "Portada", state: "Disponible" },
    { name: "Maquetación", state: "En preparación" },
    { name: "Impresión", state: "Pendiente" }
  ]
};
