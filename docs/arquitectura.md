# Arquitectura

Un sitio estático. Astro construye todas las páginas a partir de ficheros YAML y solo lo que cambia con la persona (el pedido, las preferencias y el Club) se activa en el navegador con Preact.

## Módulos

Las dependencias van en un solo sentido. ESLint falla si el dominio importa algo de fuera o si un store importa la interfaz.

```mermaid
flowchart TD
  pages["pages y layouts"] --> components
  pages --> lib
  components --> stores
  components --> domain
  components --> lib
  components --> config
  lib --> content[("content (YAML)")]
  lib --> config
  lib --> domain
  stores --> domain
  pages --> config
  pages --> domain
```

| Módulo       | Sabe de                                                                  |
| ------------ | ------------------------------------------------------------------------ |
| `domain`     | Precios, carrito, Club, domicilio, el mensaje y por dónde se envía       |
| `stores`     | Qué se guarda en `localStorage` y cómo se lee si es viejo o está dañado  |
| `lib`        | Leer el catálogo, datos estructurados (schema.org) y enlaces de contacto |
| `config`     | Contacto y domicilio                                                     |
| `components` | Una carpeta por tema: `site`, `coffee`, `cart`, `order` y `club`         |

## Modelo de datos

```mermaid
erDiagram
  COFFEE ||--|{ PRICE : "cuesta"
  COFFEE ||--|| BAG : "se dibuja con"
  CART_LINE }o--|| COFFEE : "id"
  CART_LINE }o--|| PRICE : "size"
  SUBSCRIPTION }o--|| PLAN : "descuento"
  SUBSCRIPTION }o--|| COFFEE : "café"
  COFFEE {
    string id "nombre del fichero"
    string name
    boolean soldOut
    boolean limited
    string roast "y proceso, finca… si se saben"
  }
  PRICE {
    int size "250 o 500 gramos"
    int pesos
  }
  BAG {
    string motif
    string paper
    string ink
    string accent
  }
  CART_LINE {
    string id
    int size
    string grind
    int quantity "de 1 a 99"
  }
  PLAN {
    string id
    int discount "%"
    boolean limitedEditions
  }
  SUBSCRIPTION {
    int grams
    string grind
    string frequency
  }
```

- **El carrito guarda referencias, no precios.** El nombre y el precio salen del catálogo al pintar, así que un pedido de hace un mes se cobra al precio de hoy. Lo que ya no se vende se avisa y no se suma.
- **El Club no tiene precios propios.** Una entrega cuesta lo que sus bolsas en la tienda, usando las más grandes posibles, menos el descuento del plan.
- **El nombre y la dirección no se guardan.** Viven en la página hasta que la persona envía el mensaje.

## Cómo sale un pedido

```mermaid
sequenceDiagram
  actor P as Persona
  participant W as Página del pedido
  participant D as domain
  P->>W: ¡Lo quiero ya!
  W->>D: customerErrors
  D-->>W: qué falta, si falta algo
  W->>D: orderMessage
  W->>D: messageUrl(canal)
  alt hay WhatsApp o correo
    W->>P: lo abre con el mensaje escrito
  else no hay canal
    W->>P: copiar o compartir
  end
  P->>W: Ya lo envié, vaciar mi pedido
```

El canal sale de `src/config/business.ts`: WhatsApp si hay número, si no el correo, y si no ninguno. El carrito solo se vacía cuando la persona dice que lo envió, porque la web no puede saberlo.
