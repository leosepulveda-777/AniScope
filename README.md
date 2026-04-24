# AniScope

**Estudiante:** [Nombre completo]  
**Fecha:** 22 de abril de 2026

## Decisiones arquitectónicas

Se siguió una arquitectura modular separando core, design y modules para que cada capa tenga una responsabilidad clara. El core centraliza la configuración de Axios y TanStack Query para que todos los módulos la consuman de forma consistente. Los módulos encapsulan su propia lógica de negocio, servicios y hooks, lo que facilita agregar nuevos módulos sin tocar el resto del código.

## Cómo correr el proyecto

```bash
npm install
npm run dev
```

## Decisiones técnicas relevantes

- `useDebounce` vive en `core/hooks` porque es un hook genérico reutilizable por cualquier módulo, no es exclusivo del módulo anime.
- La validación Zod ocurre en los servicios y no en los hooks o componentes, porque el service es el único punto que conoce la forma de la respuesta de la API.
- `useFavorites` escribe en localStorage dentro de un `useEffect` para evitar efectos secundarios durante el render y para que React controle cuándo ocurre la escritura.
- `staleTime` de 5 minutos en el QueryClient porque la data de Jikan no cambia con mucha frecuencia y así se reduce la cantidad de requests respetando el rate limit de 3 req/s.
- `keepPreviousData` en `useAnimeList` para que la paginación no muestre pantalla en blanco mientras carga la siguiente página.
