# DULCELAB NAVIDAD — prototipo de tienda

## Qué incluye
- Portada responsive con identidad visual DulceLab y recursos de referencia entregados.
- Visualizador 3D procedural de la caja Gingerbread: rotación con mouse/táctil, giro automático y apertura/cierre de tapa. Es un modelo demostrativo construido con geometría; no es todavía un modelo GLB fotorealista validado por producción.
- Catálogo de exactamente cinco líneas gastronómicas.
- Configuradores de producto con reglas y precios centralizados en `config.js`.
- Carrito persistente en `localStorage`, con líneas separadas y cálculo de totales.
- Formulario de checkout con validación de campos. Sin backend conectado, informa que el pedido no se ha registrado y conserva el carrito.
- Estructura visual para promoción de primeros 30 clientes y Pasaporte DulceLab.

## Cómo probar
1. Descomprime el ZIP.
2. Abre `index.html` en un navegador moderno. Para máxima compatibilidad con módulos externos, sirve la carpeta con un servidor estático local (por ejemplo `python -m http.server 8000`) y abre `http://localhost:8000`.
3. El visualizador 3D necesita conexión a internet para cargar Three.js desde CDN.

## Pendiente antes de publicar
1. **Fotografías oficiales:** solo se recibió una referencia de Gingerbread, el logotipo y una imagen gráfica navideña. Las fotografías oficiales de Cookie, Choco, Cupcake, Brownie y las variantes Mini/Grande deben incorporarse cuando se entreguen. El sitio marca los huecos como pendientes y no inventa fotos.
2. **Modelo 3D final:** el visor actual es geometría procedural interactiva. Para fidelidad comercial debe reemplazarse o perfeccionarse con un GLB/GLTF de producción, materiales transparentes realistas, texturas y medidas aprobadas. El GIF se conserva solo como referencia, no como sustituto del 3D.
3. **Backend de pedidos:** `config.js` deja `orderEndpoint` vacío intencionalmente. Hace falta desplegar y probar el servicio privado que valida precios en servidor, registra Google Sheets, evita duplicados y devuelve un ID real.
4. **Google Sheets / Apps Script:** completar el `Code.gs` de plantilla, configurar IDs, permisos y correos del comprador/vendedor. No publicar credenciales ni correo privado en el frontend.
5. **Pagos:** no hay pasarela configurada; los pedidos deben permanecer pendientes de verificación hasta conectar un proveedor/proceso real.
6. **Promoción:** el bloque comunica la regla de primeros 30 clientes, pero la asignación y el contador real solo deben activarse en backend tras verificar pagos y clientes únicos.
7. **Datos comerciales:** completar WhatsApp, redes, dirección del stand, tarifa/zonas de delivery, fecha de entrega y políticas aprobadas.
8. **Revisión de precios:** los importes son los propuestos en el documento recibido y deben ser confirmados antes de vender.

## Configuración
- Editar productos, precios, opciones, paleta y endpoint en `config.js`.
- No poner secretos, contraseñas, IDs privados ni correo interno en archivos públicos.
- El checkout solo vacía el carrito después de recibir `success: true` del endpoint.

## Estado de implementación
Prototipo frontend interactivo. No está publicado ni conectado a servicios externos. No se han realizado pedidos, cobros, correos ni registros reales.
