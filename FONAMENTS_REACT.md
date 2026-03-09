# Fonaments de React

## Què és React
React és una llibreria de JavaScript per construir interfícies d'usuari basades en components reutilitzables.

Idees clau:
- UI declarativa: descrius com ha de ser la vista segons l'estat.
- Components: peces petites i reutilitzables.
- Virtual DOM: actualitzacions eficients de la interfície.

## Component funcional
Un component és una funció que retorna JSX.

```jsx
function Saluda() {
  return <h1>Hola React</h1>;
}
```

## JSX
JSX és una sintaxi que sembla HTML però és JavaScript.

Regles importants:
- Sempre retorna un únic element arrel.
- Usa `className` en comptes de `class`.
- Pots incrustar expressions amb `{}`.

```jsx
const nom = "Maria";
return <p>Hola, {nom}</p>;
```

## Props
Les props són dades que un component pare passa als components fills.

```jsx
function Missatge(props) {
  return <p>{props.text}</p>;
}

<Missatge text="Benvinguda!" />
```

## Estat (`useState`)
L'estat és informació interna del component que pot canviar amb el temps.

```jsx
import { useState } from "react";

function Comptador() {
  const [comptador, setComptador] = useState(0);

  return (
    <button onClick={() => setComptador(comptador + 1)}>
      Clics: {comptador}
    </button>
  );
}
```

## Esdeveniments
Els esdeveniments en React es defineixen en camelCase.

- `onClick`
- `onChange`
- `onSubmit`

```jsx
<button onClick={gestionaClick}>Prem-me</button>
```

## Renderitzat condicional
Pots mostrar contingut segons condicions.

```jsx
{estaLoginat ? <p>Hola!</p> : <p>Inicia sessió</p>}
```

## Llistes i `key`
Per renderitzar llistes, usa `.map()` i una `key` única.

```jsx
{usuaris.map((u) => (
  <li key={u.id}>{u.nom}</li>
))}
```

## `useEffect`
Serveix per gestionar efectes secundaris: crides API, timers, subscripcions.

```jsx
import { useEffect, useState } from "react";

function Usuari() {
  const [nom, setNom] = useState("");

  useEffect(() => {
    setNom("Anna");
  }, []);

  return <p>{nom}</p>;
}
```

## Flux de dades
React segueix un flux unidireccional:
- Pare -> fill mitjançant props.
- Els canvis d'estat provoquen un nou render.

## Bones pràctiques bàsiques
- Components petits i amb una sola responsabilitat.
- Noms clars per components i funcions.
- Evita modificar estat directament; usa sempre el setter.
- Separa la lògica de la presentació quan el component creix.

## Estructura típica d'un projecte
- `src/index.jsx`: punt d'entrada.
- `src/App.jsx`: component principal.
- `src/components/`: components reutilitzables.
- `src/style.css` o CSS modules per estils.

## Resum ràpid
Per dominar React al principi, centra't en:
1. Components + JSX
2. Props
3. Estat amb `useState`
4. Efectes amb `useEffect`
5. Llistes, condicions i esdeveniments

Quan això estigui controlat, el següent pas natural és React Router i gestió d'estat global (Context o Redux).