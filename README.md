# Cafetería

Landing page estática de una cafetería ficticia, hecha con HTML, CSS y JavaScript.
Actualmente está implementado el hero; las demás secciones son marcadores vacíos.

## Cómo abrir la página

Abrí `index.html` en un navegador. No hace falta instalar dependencias ni iniciar un servidor para verla.
El botón del hero lleva a la sección de contacto, que todavía está vacía.

## Requisitos

- Un navegador web moderno para ver la página.
- Node.js 24 o superior y npm para instalar las dependencias y correr los tests.

## Instalación

Desde la raíz del proyecto, instalá las dependencias de desarrollo:

```sh
npm install
```

La página no tiene dependencias de producción.

## Cómo correr los tests

Desde la raíz del proyecto:

```sh
npm test
```

Para mantener Vitest en modo observación:

```sh
npm run test:watch
```

El test de humo carga el HTML y comprueba las secciones y el único `h1`.

## Estructura del proyecto

- `index.html`: estructura de la página.
- `css/styles.css`: estilos y variables del hero.
- `js/form-validation.js`: archivo vacío reservado para la validación del formulario.
- `tests/smoke.test.js`: test de humo.
- `vitest.config.js`: configuración de Vitest con jsdom.
- `package.json` y `package-lock.json`: scripts y dependencias de desarrollo.

## Decisiones de diseño

El hero usa una paleta cálida: crema `#f7f1e8`, café `#3b251c`,
terracota `#a64b2a`, arena `#ead8c5` y blanco `#fff`.
Los títulos usan Georgia y el texto Arial, con fuentes genéricas de respaldo.
El diseño es mobile first y utiliza un breakpoint en 768 px.

## Licencia

El proyecto no tiene una licencia especificada.
