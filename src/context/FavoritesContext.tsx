import React, {
  createContext,
  useState,
} from 'react';

type Ruta = {
  id: string;
  nombre: string;
  conductor: string;
  favorito: boolean;
};

type FavoritesContextType = {
  rutas: Ruta[];

  toggleFavorito: (
    id: string
  ) => void;
};

export const FavoritesContext =
  createContext<FavoritesContextType>(
    {} as FavoritesContextType
  );

const rutasIniciales: Ruta[] = [
  {
    id: '1',
    nombre: 'Ruta Norte',
    conductor: 'Carlos Gómez',
    favorito: false,
  },

  {
    id: '2',
    nombre: 'Ruta Centro',
    conductor: 'Laura Díaz',
    favorito: false,
  },

  {
    id: '3',
    nombre: 'Ruta Sur',
    conductor: 'Miguel Torres',
    favorito: false,
  },
];

export default function FavoritesProvider({
  children,
}: any) {
  const [rutas, setRutas] =
    useState(rutasIniciales);

  const toggleFavorito = (
    id: string
  ) => {
    const nuevasRutas =
      rutas.map((ruta) => {
        if (ruta.id === id) {
          return {
            ...ruta,
            favorito:
              !ruta.favorito,
          };
        }

        return ruta;
      });

    setRutas(nuevasRutas);
  };

  return (
    <FavoritesContext.Provider
      value={{
        rutas,
        toggleFavorito,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}