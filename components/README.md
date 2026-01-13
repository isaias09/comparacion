# Componentes Personalizados del Proyecto

Esta carpeta contiene componentes reutilizables creados específicamente para el proyecto de comparación de buenas vs malas prácticas web.

## Componentes Disponibles

### ComparisonCard
Tarjeta para mostrar comparaciones entre buenas y malas prácticas.

**Props:**
- `title`: Título de la práctica
- `description`: Descripción detallada
- `type`: "good" o "bad" para estilizar apropiadamente
- `examples`: Array de ejemplos de código

**Uso:**
```tsx
<ComparisonCard
  title="Contraste de Colores"
  description="Usar colores con contraste adecuado WCAG AA"
  type="good"
  examples={["Texto negro sobre blanco", "Contraste mínimo 4.5:1"]}
/>
```

### CodeExample
Componente con pestañas para comparar código malo vs bueno.

**Props:**
- `title`: Título del ejemplo
- `badCode`: Código del mal ejemplo
- `goodCode`: Código del buen ejemplo
- `explanation`: Explicación de las diferencias

**Uso:**
```tsx
<CodeExample
  title="Estructura HTML"
  badCode="<div><div>Contenido</div></div>"
  goodCode="<main><section>Contenido</section></main>"
  explanation="Usar HTML semántico mejora la accesibilidad"
/>
```

### FeatureGrid
Grid responsivo para mostrar características con iconos.

**Props:**
- `features`: Array de objetos {icon, title, description}
- `columns`: Número de columnas (2, 3, o 4)

**Uso:**
```tsx
<FeatureGrid
  features={[
    { icon: Rocket, title: "Rápido", description: "Optimizado para velocidad" }
  ]}
  columns={4}
/>
```

### PageHeader
Header de página con título, descripción y botón de regreso opcional.

**Props:**
- `title`: Título principal
- `description`: Descripción
- `showBackButton`: Mostrar botón volver (default: false)
- `backHref`: URL del botón volver (default: "/")

**Uso:**
```tsx
<PageHeader
  title="Ejemplo Bueno"
  description="Mejores prácticas en acción"
  showBackButton={true}
  backHref="/"
/>
```

### StatsSection
Sección para mostrar estadísticas en grid responsivo.

**Props:**
- `stats`: Array de objetos {value, label}
- `title`: Título opcional de la sección
- `description`: Descripción opcional

**Uso:**
```tsx
<StatsSection
  stats={[
    { value: "99.9%", label: "Uptime" },
    { value: "2M+", label: "Usuarios" }
  ]}
  title="Nuestros Números"
/>
```

## Principios de Diseño

Todos los componentes siguen estos principios:

1. **Accesibilidad**: ARIA labels, HTML semántico, navegación por teclado
2. **Responsive**: Mobile-first con breakpoints Tailwind
3. **Reutilizables**: Props tipadas con TypeScript
4. **Consistentes**: Usan sistema de diseño de shadcn/ui
5. **Documentados**: Props y uso claramente explicados
