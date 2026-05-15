# React Native — Semana 03 React Navigation 7

Aplicación móvil desarrollada con **React Native + Expo** implementando navegación con **React Navigation 7**, manejo de pantallas y contexto global para favoritos.

---

# 🚀 Tecnologías utilizadas

* React Native
* Expo
* TypeScript
* React Navigation 7
* Context API

---

# 📁 Estructura del proyecto

```bash
React-Native-3171599-santiago-rivera/
│
├── App.tsx
├── app.json
├── index.ts
├── .gitignore
│
├── src/
│   ├── navigation/
│   │   └── RootNavigator.tsx
│   │
│   ├── screens/
│   │   ├── HomeScreen.tsx
│   │   ├── DetailsScreen.tsx
│   │   └── FavoritesScreen.tsx
│   │
│   ├── components/
│   │   └── CardItem.tsx
│   │
│   ├── context/
│   │   └── FavoritesContext.tsx
│   │
│   └── types/
│       └── navigation.ts
│
└── assets/
```

---

# 📱 Funcionalidades

✅ Navegación entre pantallas
✅ Stack Navigation
✅ Manejo de favoritos con Context API
✅ Componentes reutilizables
✅ Arquitectura organizada por carpetas
✅ Uso de TypeScript

---

# ⚙️ Instalación

## 1. Clonar repositorio

```bash
git clone https://github.com/rivera-santiago/React-Native-3171599-santiago-rivera.git
```

---

## 2. Entrar al proyecto

```bash
cd React-Native-3171599-santiago-rivera
```

---

## 3. Instalar dependencias

```bash
npm install
```

o

```bash
pnpm install
```

---

## 4. Ejecutar proyecto

```bash
npx expo start
```

---

# 🧭 Navegación implementada

El proyecto utiliza:

```tsx
NavigationContainer
```

para manejar toda la navegación principal de la aplicación.

Archivo principal:

```tsx
App.tsx
```

```tsx
<FavoritesProvider>
  <NavigationContainer>
    <RootNavigator />
  </NavigationContainer>
</FavoritesProvider>
```



---

# 🌟 Context API

Se implementó un contexto global llamado:

```bash
FavoritesContext
```

para gestionar elementos favoritos dentro de la aplicación.

---

# 📦 Configuración Expo

Archivo:

```bash
app.json
```

Configuraciones principales:

* Expo SDK
* Iconos
* Splash Screen
* Configuración Android
* Configuración iOS



---

# 🛡️ Archivos ignorados

El proyecto usa `.gitignore` para excluir:

* node_modules
* android
* ios
* archivos temporales
* variables de entorno


---

# 📌 Estado del proyecto

✅ Finalizado
✅ Funcional
✅ Navegación implementada
✅ Estructura organizada
✅ Listo para entrega académica
