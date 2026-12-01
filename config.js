/* Fuente central de precios y opciones. Ajustar aquí cuando DulceLab confirme cambios. */
window.DULCELAB_CONFIG = {
  promotion: { enabled: true, maxCustomers: 30, note: 'Promoción válida para los primeros 30 clientes con compra pagada y verificada.' },
  colors: [
    {name:'Rojo',hex:'#c62832'},{name:'Verde',hex:'#28764b'},{name:'Blanco',hex:'#fffaf0',border:'#d7cbb8'},
    {name:'Negro',hex:'#242424'},{name:'Rosado',hex:'#e76f8a'},{name:'Rosa pastel',hex:'#f3b8c8'},
    {name:'Celeste',hex:'#8ec8df'},{name:'Amarillo',hex:'#f3ce4e'},{name:'Naranja',hex:'#ed8a35'},{name:'Morado',hex:'#8053a6'}
  ],
  products: [
    {id:'gingerbread',name:'Gingerbread Lab',tag:'CONSTRUYE Y DECORA',desc:'Arma tu propia casita de jengibre con piezas horneadas, glaseados y decoraciones comestibles.',price:44.90,image:'gingerbread-reference.gif',imageLabel:'Imagen de referencia recibida',type:'gingerbread',variants:[{id:'mini',name:'Casita Dulce Mini',price:44.90},{id:'large',name:'Casita Dulce Grande',price:69.90}],contents:['Piezas horneadas para construir una casa','4 mangas pasteleras con glaseado','Grajeas, gomitas y mini malvaviscos','Decoraciones comestibles e instructivo','Acceso al Pasaporte DulceLab']},
    {id:'cookie',name:'Cookie Lab',tag:'HORNEA NO, DECORA SÍ',desc:'Galletas navideñas previamente horneadas para personalizar con glaseados y toppings.',price:26.90,imageLabel:'Fotografía oficial pendiente',type:'cookie',contents:['Galletas previamente horneadas','Mangas con glaseados seleccionados','Toppings separados en bolsitas','Instrucciones y Pasaporte DulceLab'],flavors:['Coco','Maracuyá','Chicha','Menta']},
    {id:'choco',name:'Choco Lab',tag:'PREPARA Y DISFRUTA',desc:'Ingredientes secos porcionados para preparar una chocolatada en casa.',price:18.90,imageLabel:'Fotografía oficial pendiente',type:'choco',variants:[{id:'classic',name:'Choco Clásico',price:18.90},{id:'orange',name:'Choco Naranja',price:20.90}],contents:['Ingredientes secos separados y porcionados','Instrucciones de preparación','Acceso al Pasaporte DulceLab']},
    {id:'cupcake',name:'Cupcake Lab',tag:'DECORA A TU MANERA',desc:'Cupcakes previamente horneados, listos para decorar con mangas de glaseado y toppings.',price:27.90,imageLabel:'Fotografía oficial pendiente',type:'cupcake',contents:['Cupcakes sin decorar','Mangas de glaseado según colores elegidos','Toppings y decoraciones comestibles','Instructivo y Pasaporte DulceLab']},
    {id:'brownie',name:'Brownie Lab',tag:'UN LIENZO DE CHOCOLATE',desc:'Brownies horneados y cortados, listos para crear combinaciones con chocolate, crema y toppings.',price:26.90,imageLabel:'Fotografía oficial pendiente',type:'brownie',contents:['Brownies previamente horneados','Chocolate derretido en recipiente individual','Exactamente 2 mangas con crema','Galleta triturada, coco y decoraciones','Instructivo y Pasaporte DulceLab']}
  ],
  extras:{cookieAdditional:6.50,cookieChocolate:4.00,cupcakeAdditional:7.50,brownieAdditional:7.00,chocoMilk:2.50},
  orderEndpoint:'' // Añadir URL del servicio privado de pedidos al desplegar.
};
