# Pacific Waters O.P. S.A.S. — Sitio Web Corporativo

Sitio web corporativo y de cotizaciones para **Pacific Waters O.P. S.A.S.** (*Operaciones del Pacífico*), empresa colombiana especializada en **soluciones integrales relacionadas con el agua cruda y potable** desde Buenaventura, Valle del Cauca, hacia mercados nacionales e internacionales.

> **Eslogan de apoyo:** *“El agua nos conecta con el mundo.”*

---

## Estructura del Proyecto

```text
Pacific Waters Web site/
├── index.html                        # Portada centrada en soluciones integrales en agua
├── servicios.html                    # Portafolio hídrico (8 líneas + bloque de infraestructura y componentes)
├── nosotros.html                     # Quiénes somos, Misión, Visión 2031, 10 Valores, Respaldo y Oficial de Cumplimiento
├── contacto.html                     # Formulario de cotización orientado a necesidades de agua
├── confirmacion.html                 # Confirmación de envío de solicitud
├── servicio-agua.html                # 01 · Suministro de agua a motonaves (Actividad principal)
├── servicio-agua-potable.html        # 02 · Comercialización de agua potable
├── servicio-agua-cruda.html          # 03 · Comercialización de agua cruda
├── servicio-tratamiento.html         # 04 · Tratamiento y transformación
├── servicio-envasado.html            # 05 · Envasado y comercialización
├── servicio-infraestructura.html     # 06 · Infraestructura y logística hídrica
├── servicio-exportacion.html         # 07 · Exportación
├── servicio-gestion-hidrica.html     # 08 · Gestión sostenible del recurso hídrico
├── css/
│   └── styles.css                    # Sistema de diseño, paleta corporativa y reglas responsive
├── js/
│   └── main.js                       # Carrusel hero, menú móvil, preselección de servicios y canal WhatsApp
└── assets/
    ├── decor/                        # Olas y recursos gráficos
    ├── icons/                        # Iconografía vectorial consistente para el universo del agua
    ├── img/                          # Fotografías optimizadas de agua, tratamiento, envasado e infraestructura
    └── logos/                        # Logotipo e isotipo originales intactos (blanco, navy y móvil)
```

---

## Configuración rápida de datos pendientes de confirmación

1. **Número oficial de WhatsApp:** editar la constante `WHATSAPP_OFFICIAL_NUMBER` en la línea 5 de `js/main.js` (ej. `'573001234567'`). Todos los botones con `data-whatsapp-link` y el botón flotante se activarán automáticamente.
2. **Oficial de Cumplimiento / Compliance Officer:** completar nombre y canales oficiales en la sección `#cumplimiento` de `nosotros.html`.
3. **Teléfono y correo comercial:** actualizar en `contacto.html` y en el bloque de footer de las páginas.
