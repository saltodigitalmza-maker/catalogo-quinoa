/* CONFIGURACIÓN DEL CATÁLOGO — Quinoa Almacén Natural (demo)
   Precios, stock, alias y pedidos son de ejemplo. */
window.CONFIG = {
  SUPABASE_URL: "",
  SUPABASE_ANON_KEY: "",
  // WhatsApp público del negocio (está en su Instagram). Se cambia en Ajustes.
  WHATSAPP: "5492615705706",
  DOMINIO_USUARIO: "quinoa-almacen.com",
  // Demo de planes: el selector Esencial / Pro / Max. En el sitio real: false.
  DEMO_PLANES: true,
  PLAN: "esencial",
  API_COBROS: "",
  DEMO_PREMIO: "1 chocolate 70% de regalo",
  TURNSTILE_SITE_KEY: "",
  INSTAGRAM: "quinoa.almacen.natural",
  NOMBRE: "Quinoa Almacén Natural",
  EMOJI: "🌿",
  COMPARTIR: "Catálogo de Quinoa Almacén Natural 🌿 Suplementos, dulces, fermentos y más. Pedí por WhatsApp:",
  OFERTAS_TITULO: "Ofertas",
  DEMO_AJUSTES: {
 "direccion": "Jorge A. Calle 558, Ciudad, Mendoza",
 "texto_envio": "Envío totalmente gratis a Las Heras, Mendoza. Coordinamos día y horario por WhatsApp.",
 "ubicacion": null,
 "envio": {
  "activo": false,
  "tramos": [],
  "fuera": "coordinar",
  "gratis_desde": null
 },
 "alias_pago": "ALIAS.DE.EJEMPLO",
 "titular_pago": "Quinoa Almacén Natural"
},
  DEMO_PORTADAS: [
 {
  "movil": "img/portada-ofertas-celular.jpg",
  "escritorio": "img/portada-ofertas-computadora.jpg"
 },
 {
  "movil": "img/portada-envios-celular.jpg",
  "escritorio": "img/portada-envios-computadora.jpg"
 }
],
  CATEGORIAS: [
 {
  "nombre": "Boxes para regalar",
  "detalle": "Combos listos para regalar o regalarte"
 },
 {
  "nombre": "Suplementos",
  "detalle": "Proteínas, colágeno y minerales"
 },
 {
  "nombre": "Harinas y repostería",
  "detalle": "Harina de avena sin gluten y cacao puro"
 },
 {
  "nombre": "Dulces y chocolates",
  "detalle": "Opciones con menos azúcar y clásicos artesanales"
 },
 {
  "nombre": "Fermentos y conservas",
  "detalle": "Fermentados naturales y frascos hechos en Mendoza"
 },
 {
  "nombre": "Aceites y salsas",
  "detalle": "Para darle sabor a la comida de todos los días"
 },
 {
  "nombre": "Aromas y cuidado natural",
  "detalle": "Sahumerios, aceites esenciales y cuidado personal"
 }
],
  TEST: {
 "titulo": "¿No sabés qué llevar?",
 "subtitulo": "Encontrá tu producto ideal en 3 pasos",
 "etiquetaResultado": "Tu producto ideal",
 "nombresPasos": [
  "Qué buscás",
  "Qué preferís",
  "Momento"
 ],
 "etiquetas": [
  {
   "id": "suplemento",
   "grupo": "Qué busca",
   "nombre": "Suplemento",
   "razon": "Es un suplemento práctico para sumar a tu rutina"
  },
  {
   "id": "dulce",
   "grupo": "Qué busca",
   "nombre": "Dulce",
   "razon": "Te saca las ganas de algo dulce"
  },
  {
   "id": "cocina",
   "grupo": "Qué busca",
   "nombre": "Para cocinar",
   "razon": "Te sirve para cocinar más rico y natural"
  },
  {
   "id": "calma",
   "grupo": "Qué busca",
   "nombre": "Aromas y bienestar",
   "razon": "Es ideal para crear un momento de calma en casa"
  },
  {
   "id": "sin_azucar",
   "grupo": "Qué prefiere",
   "nombre": "Sin azúcar agregada",
   "razon": "No tiene azúcar agregada"
  },
  {
   "id": "vegano",
   "grupo": "Qué prefiere",
   "nombre": "Vegano",
   "razon": "Es de origen vegetal"
  },
  {
   "id": "mendoza",
   "grupo": "Qué prefiere",
   "nombre": "Hecho en Mendoza",
   "razon": "Está hecho en Mendoza"
  },
  {
   "id": "clasico",
   "grupo": "Qué prefiere",
   "nombre": "Clásico",
   "razon": "Es un clásico que le gusta a todos"
  },
  {
   "id": "desayuno",
   "grupo": "Momento",
   "nombre": "Desayuno o merienda",
   "razon": "Va perfecto en el desayuno o la merienda"
  },
  {
   "id": "comidas",
   "grupo": "Momento",
   "nombre": "Almuerzo o cena",
   "razon": "Acompaña muy bien almuerzos y cenas"
  },
  {
   "id": "entreno",
   "grupo": "Momento",
   "nombre": "Entrenamiento",
   "razon": "Acompaña tus días de entrenamiento"
  },
  {
   "id": "relax",
   "grupo": "Momento",
   "nombre": "Relajarse o regalar",
   "razon": "Es lindo para relajarte o para regalar"
  }
 ],
 "pasos": [
  {
   "pregunta": "¿Qué estás buscando?",
   "peso": 4,
   "opciones": [
    {
     "texto": "Un suplemento para mi rutina",
     "etiquetas": [
      "suplemento"
     ]
    },
    {
     "texto": "Algo dulce, pero más cuidado",
     "etiquetas": [
      "dulce"
     ]
    },
    {
     "texto": "Cocinar más rico y natural",
     "etiquetas": [
      "cocina"
     ]
    },
    {
     "texto": "Un momento de calma en casa",
     "etiquetas": [
      "calma"
     ]
    }
   ]
  },
  {
   "pregunta": "¿Qué preferís?",
   "peso": 2,
   "opciones": [
    {
     "texto": "Sin azúcar agregada",
     "etiquetas": [
      "sin_azucar"
     ]
    },
    {
     "texto": "Que sea vegano",
     "etiquetas": [
      "vegano"
     ]
    },
    {
     "texto": "Que esté hecho en Mendoza",
     "etiquetas": [
      "mendoza"
     ]
    },
    {
     "texto": "Un clásico que no falla",
     "etiquetas": [
      "clasico"
     ]
    }
   ]
  },
  {
   "pregunta": "¿Para qué momento es?",
   "peso": 1,
   "opciones": [
    {
     "texto": "Desayuno o merienda",
     "etiquetas": [
      "desayuno"
     ]
    },
    {
     "texto": "Almuerzo o cena",
     "etiquetas": [
      "comidas"
     ]
    },
    {
     "texto": "Antes o después de entrenar",
     "etiquetas": [
      "entreno"
     ]
    },
    {
     "texto": "Para relajarme o regalar",
     "etiquetas": [
      "relax"
     ]
    }
   ]
  }
 ]
},
  DEMO_PRODUCTOS: [
 {
  "id": "qn-box",
  "perfil": [],
  "estrella": true,
  "oferta": true,
  "titulo": "Box Desayuno Quinoa: Empezá el día natural",
  "categoria": "Boxes para regalar",
  "descripcion": "¿Querés comer más natural y no sabés por dónde empezar? Llevate un desayuno completo, listo para regalar o para darte el gusto.\n\n• Harina de avena: sin gluten, para panqueques y waffles.\n• Dulce de leche 0%: sin azúcares añadidos, bien cremoso.\n• Dulce de alcayota: artesanal mendocino, sin conservantes.\n• Cacao amargo: alcalino, se disuelve fácil en la leche.\n• Los 4 productos van juntos en una bolsa lista para regalar.\n• Si te gusta uno en especial, también se consigue por separado.",
  "precio": 27400,
  "descuento_tipo": "monto",
  "descuento_valor": 3500,
  "imagenes": [
   "img/productos/box.jpg",
   "img/productos/box-2.jpg"
  ],
  "activo": true,
  "destacado": false,
  "orden": 0,
  "pedidos": 6,
  "popularidad": 6
 },
 {
  "id": "qn-proteina",
  "perfil": [
   "suplemento",
   "vegano",
   "sin_azucar",
   "entreno"
  ],
  "estrella": false,
  "oferta": true,
  "titulo": "Proteína de arveja Granger Vegan 1 lb",
  "categoria": "Suplementos",
  "descripcion": "Aislado de proteína de arveja, 100 % vegetal, sabor vainilla. Una forma práctica de sumar proteína a licuados, panqueques o avena.\n\n• 24 g de proteína por porción.\n• 0 g de azúcar agregada.\n• El envase lleva el logo sin gluten.\n• Contenido: 1 lb (455 g).",
  "precio": 34900,
  "descuento_tipo": "porcentaje",
  "descuento_valor": 20,
  "imagenes": [
   "img/productos/proteina.jpg"
  ],
  "activo": true,
  "destacado": true,
  "orden": 1,
  "pedidos": 14,
  "popularidad": 14
 },
 {
  "id": "qn-magnesio",
  "perfil": [
   "suplemento",
   "vegano",
   "relax"
  ],
  "estrella": false,
  "oferta": true,
  "titulo": "Magnesio bisglicinato Natier 50 cápsulas",
  "categoria": "Suplementos",
  "descripcion": "Suplemento dietario de magnesio en forma de bisglicinato, en cápsulas fáciles de tomar.\n\n• Forma bisglicinato.\n• Apto vegano.\n• Frasco de 50 cápsulas.\n• Suplementa dietas insuficientes. Consultá a tu médico o farmacéutico antes de usarlo.",
  "precio": 15900,
  "descuento_tipo": "porcentaje",
  "descuento_valor": 15,
  "imagenes": [
   "img/productos/magnesio.jpg"
  ],
  "activo": true,
  "destacado": true,
  "orden": 2,
  "pedidos": 11,
  "popularidad": 11
 },
 {
  "id": "qn-peptidos",
  "perfil": [
   "suplemento",
   "entreno"
  ],
  "estrella": false,
  "oferta": true,
  "titulo": "Péptidos de colágeno Natier 250 g",
  "categoria": "Suplementos",
  "descripcion": "Colágeno hidrolizado en polvo de origen marino. Se mezcla con agua, jugo o tu infusión de todos los días.\n\n• Colágeno hidrolizado tipo I, II y III.\n• Origen marino.\n• Polvo para disolver. Contenido: 250 g.\n• Contiene derivados de pescado. Consultá a tu médico antes de usarlo.",
  "precio": 28900,
  "descuento_tipo": "porcentaje",
  "descuento_valor": 10,
  "imagenes": [
   "img/productos/peptidos.jpg"
  ],
  "activo": true,
  "destacado": true,
  "orden": 3,
  "pedidos": 9,
  "popularidad": 9
 },
 {
  "id": "qn-harina",
  "perfil": [
   "cocina",
   "desayuno",
   "vegano",
   "sin_azucar"
  ],
  "estrella": false,
  "oferta": false,
  "titulo": "Harina de avena sin gluten Dicomere",
  "categoria": "Harinas y repostería",
  "descripcion": "Harina de avena integral certificada sin gluten. Ideal para panqueques, budines, galletitas y para espesar salsas.\n\n• Avena integral, molida fina.\n• Certificada sin gluten: lleva el logo en el envase.\n• Fuente de fibra.\n• También tenemos avena instantánea y avena gruesa.",
  "precio": 5400,
  "descuento_tipo": "ninguno",
  "descuento_valor": 0,
  "imagenes": [
   "img/productos/harina.jpg"
  ],
  "activo": true,
  "destacado": true,
  "orden": 4,
  "pedidos": 12,
  "popularidad": 12
 },
 {
  "id": "qn-cacaonat",
  "perfil": [
   "cocina",
   "desayuno",
   "vegano",
   "sin_azucar"
  ],
  "estrella": false,
  "oferta": false,
  "titulo": "Cacao amargo natural 250 g",
  "categoria": "Harinas y repostería",
  "descripcion": "Cacao puro, sin alcalinizar: el menos procesado, de color más claro y sabor intenso.\n\n• Sabor intenso y un poco más ácido.\n• Menos procesado que el alcalino.\n• Sin azúcar agregada.\n• Va muy bien en batidos, granola y preparaciones en crudo.",
  "precio": 8900,
  "descuento_tipo": "ninguno",
  "descuento_valor": 0,
  "imagenes": [
   "img/productos/cacaonat.jpg"
  ],
  "activo": true,
  "destacado": false,
  "orden": 5,
  "pedidos": 5,
  "popularidad": 5
 },
 {
  "id": "qn-cacaoalc",
  "perfil": [
   "cocina",
   "desayuno",
   "vegano",
   "sin_azucar"
  ],
  "estrella": false,
  "oferta": true,
  "titulo": "Cacao amargo alcalino 250 g",
  "categoria": "Harinas y repostería",
  "descripcion": "Cacao tratado para reducir la acidez: sabor más suave, color más oscuro y se disuelve mejor.\n\n• Sabor suave y color intenso.\n• Se disuelve fácil en leche o bebidas vegetales.\n• Sin azúcar agregada.\n• Ideal para repostería y chocolatadas.",
  "precio": 6900,
  "descuento_tipo": "porcentaje",
  "descuento_valor": 10,
  "imagenes": [
   "img/productos/cacaoalc.jpg"
  ],
  "activo": true,
  "destacado": false,
  "orden": 6,
  "pedidos": 7,
  "popularidad": 7
 },
 {
  "id": "qn-dulceleche",
  "perfil": [
   "dulce",
   "desayuno",
   "sin_azucar"
  ],
  "estrella": false,
  "oferta": true,
  "titulo": "Dulce de leche Regidiet 0% azúcares añadidos",
  "categoria": "Dulces y chocolates",
  "descripcion": "El dulce de leche de siempre, en versión sin azúcares añadidos. Cremoso, para untar o rellenar.\n\n• 0 % azúcares añadidos.\n• Textura cremosa.\n• Para tostadas, panqueques y postres.\n• Frasco de vidrio.",
  "precio": 7900,
  "descuento_tipo": "porcentaje",
  "descuento_valor": 15,
  "imagenes": [
   "img/productos/dulceleche.jpg"
  ],
  "activo": true,
  "destacado": true,
  "orden": 7,
  "pedidos": 16,
  "popularidad": 16
 },
 {
  "id": "qn-chocolate",
  "perfil": [
   "dulce",
   "sin_azucar",
   "relax"
  ],
  "estrella": false,
  "oferta": true,
  "titulo": "Chocolate Colonial 70% cacao con stevia",
  "categoria": "Dulces y chocolates",
  "descripcion": "Tableta de chocolate amargo con 70 % de cacao, endulzada con stevia.\n\n• 70 % cacao.\n• Sin azúcar agregada.\n• Sabor intenso, para cortar en cuadraditos.",
  "precio": 6800,
  "descuento_tipo": "porcentaje",
  "descuento_valor": 10,
  "imagenes": [
   "img/productos/chocolate.jpg"
  ],
  "activo": true,
  "destacado": true,
  "orden": 8,
  "pedidos": 13,
  "popularidad": 13
 },
 {
  "id": "qn-alcayota",
  "perfil": [
   "dulce",
   "desayuno",
   "mendoza",
   "clasico"
  ],
  "estrella": false,
  "oferta": false,
  "titulo": "Dulce de alcayota Recetas de Entonces 350 g",
  "categoria": "Dulces y chocolates",
  "descripcion": "Un clásico de Cuyo, elaborado por mujeres de Fray Luis Beltrán, Mendoza.\n\n• Elaboración artesanal mendocina.\n• Sin conservantes.\n• Riquísimo con quesillo y nueces.\n• Contenido: 350 g.",
  "precio": 7200,
  "descuento_tipo": "ninguno",
  "descuento_valor": 0,
  "imagenes": [
   "img/productos/alcayota.jpg"
  ],
  "activo": true,
  "destacado": false,
  "orden": 9,
  "pedidos": 4,
  "popularidad": 4
 },
 {
  "id": "qn-budin",
  "perfil": [
   "dulce",
   "desayuno",
   "relax",
   "clasico"
  ],
  "estrella": false,
  "oferta": false,
  "titulo": "Budín de limón y arándanos",
  "categoria": "Dulces y chocolates",
  "descripcion": "Budín húmedo con glasé de limón y arándanos. Para el mate, el té o para llevar de regalo.\n\n• Sabor cítrico y suave.\n• Glaseado de limón.\n• Listo para cortar y servir.",
  "precio": 8500,
  "descuento_tipo": "ninguno",
  "descuento_valor": 0,
  "imagenes": [
   "img/productos/budin.jpg"
  ],
  "activo": true,
  "destacado": false,
  "orden": 10,
  "pedidos": 3,
  "popularidad": 3
 },
 {
  "id": "qn-chucrut",
  "perfil": [
   "cocina",
   "comidas",
   "vegano",
   "mendoza"
  ],
  "estrella": false,
  "oferta": false,
  "titulo": "Chucrut clásico Alcaraz 310 g",
  "categoria": "Fermentos y conservas",
  "descripcion": "Repollo fermentado de manera natural y agroecológica. Suma acidez y textura a cualquier plato.\n\n• Fermento natural agroecológico.\n• Sin conservantes.\n• Para hamburguesas, ensaladas y tostados.\n• Contenido: 310 g. Conservar en frío una vez abierto.",
  "precio": 7400,
  "descuento_tipo": "ninguno",
  "descuento_valor": 0,
  "imagenes": [
   "img/productos/chucrut.jpg"
  ],
  "activo": true,
  "destacado": false,
  "orden": 11,
  "pedidos": 5,
  "popularidad": 5
 },
 {
  "id": "qn-coleslaw",
  "perfil": [
   "cocina",
   "comidas",
   "mendoza"
  ],
  "estrella": false,
  "oferta": false,
  "titulo": "Ensalada coleslaw fermentada Alcaraz 310 g",
  "categoria": "Fermentos y conservas",
  "descripcion": "Repollo y zanahoria fermentados, con un toque especiado. Lista para acompañar.\n\n• Fermento natural agroecológico.\n• Sin conservantes.\n• Ideal con carnes, wraps y sándwiches.\n• Contenido: 310 g. Conservar en frío una vez abierto.",
  "precio": 7400,
  "descuento_tipo": "ninguno",
  "descuento_valor": 0,
  "imagenes": [
   "img/productos/coleslaw.jpg"
  ],
  "activo": true,
  "destacado": false,
  "orden": 12,
  "pedidos": 2,
  "popularidad": 2
 },
 {
  "id": "qn-pepinos",
  "perfil": [
   "cocina",
   "comidas",
   "mendoza",
   "sin_azucar"
  ],
  "estrella": false,
  "oferta": true,
  "titulo": "Pepinos Cucumis endulzados con stevia",
  "categoria": "Fermentos y conservas",
  "descripcion": "Pepinos en conserva agridulces, hechos en Mendoza y endulzados con stevia.\n\n• Elaborados en Mendoza.\n• Endulzados con stevia.\n• Crocantes, para picadas y sándwiches.\n• También hay versión picante y relish.",
  "precio": 8200,
  "descuento_tipo": "monto",
  "descuento_valor": 900,
  "imagenes": [
   "img/productos/pepinos.jpg"
  ],
  "activo": true,
  "destacado": true,
  "orden": 13,
  "pedidos": 10,
  "popularidad": 10
 },
 {
  "id": "qn-oliva",
  "perfil": [
   "cocina",
   "comidas",
   "vegano",
   "clasico"
  ],
  "estrella": false,
  "oferta": false,
  "titulo": "Aceite de oliva virgen extra Monteolivo",
  "categoria": "Aceites y salsas",
  "descripcion": "Aceite de oliva virgen extra, para usar en crudo y darle vida a tus ensaladas.\n\n• Virgen extra.\n• Para ensaladas, panes y verduras asadas.\n• Guardalo lejos de la luz y el calor.",
  "precio": 12900,
  "descuento_tipo": "ninguno",
  "descuento_valor": 0,
  "imagenes": [
   "img/productos/oliva.jpg"
  ],
  "activo": true,
  "destacado": true,
  "orden": 14,
  "pedidos": 8,
  "popularidad": 8
 },
 {
  "id": "qn-teriyaki",
  "perfil": [
   "cocina",
   "comidas",
   "vegano"
  ],
  "estrella": false,
  "oferta": false,
  "titulo": "Salsa teriyaki Hashi 150 g",
  "categoria": "Aceites y salsas",
  "descripcion": "Salsa teriyaki de sabor dulce y salado, para saltear, marinar o glasear.\n\n• Para wok, arroz y verduras.\n• También como dip.\n• Contenido: 150 g.",
  "precio": 6900,
  "descuento_tipo": "ninguno",
  "descuento_valor": 0,
  "imagenes": [
   "img/productos/teriyaki.jpg"
  ],
  "activo": true,
  "destacado": false,
  "orden": 15,
  "pedidos": 4,
  "popularidad": 4
 },
 {
  "id": "qn-jalapeno",
  "perfil": [
   "cocina",
   "comidas"
  ],
  "estrella": false,
  "oferta": false,
  "titulo": "Salsa jalapeño ahumado Recetas de Entonces",
  "categoria": "Aceites y salsas",
  "descripcion": "Salsa picante de jalapeños ahumados, con sabor profundo y picor justo.\n\n• Sin conservantes.\n• Para tacos, hamburguesas y carnes.\n• Picante medio.",
  "precio": 6500,
  "descuento_tipo": "ninguno",
  "descuento_valor": 0,
  "imagenes": [
   "img/productos/jalapeno.jpg"
  ],
  "activo": true,
  "destacado": false,
  "orden": 16,
  "pedidos": 3,
  "popularidad": 3
 },
 {
  "id": "qn-palosanto",
  "perfil": [
   "calma",
   "relax",
   "clasico"
  ],
  "estrella": false,
  "oferta": false,
  "titulo": "Sahumerio de palo santo Sagrada Madre",
  "categoria": "Aromas y cuidado natural",
  "descripcion": "Sahumerio artesanal hecho en madera de palo santo, de aroma cálido y dulce.\n\n• Hecho 100 % en madera de palo santo.\n• Para ambientar tu casa o tu espacio de meditación.\n• Usalo siempre sobre un portasahumerio, en un lugar ventilado.",
  "precio": 4200,
  "descuento_tipo": "ninguno",
  "descuento_valor": 0,
  "imagenes": [
   "img/productos/palosanto.jpg"
  ],
  "activo": true,
  "destacado": false,
  "orden": 17,
  "pedidos": 6,
  "popularidad": 6
 },
 {
  "id": "qn-incienso",
  "perfil": [
   "calma",
   "relax"
  ],
  "estrella": false,
  "oferta": false,
  "titulo": "Sahumerio de incienso natural Sagrada Madre",
  "categoria": "Aromas y cuidado natural",
  "descripcion": "Varillas gruesas de incienso natural, de larga duración.\n\n• 8 varillas gruesas.\n• Origen: África.\n• Sahumerio artesanal.\n• Usalo siempre sobre un portasahumerio, en un lugar ventilado.",
  "precio": 4200,
  "descuento_tipo": "ninguno",
  "descuento_valor": 0,
  "imagenes": [
   "img/productos/incienso.jpg"
  ],
  "activo": true,
  "destacado": false,
  "orden": 18,
  "pedidos": 4,
  "popularidad": 4
 },
 {
  "id": "qn-cipres",
  "perfil": [
   "calma",
   "relax",
   "vegano"
  ],
  "estrella": false,
  "oferta": false,
  "titulo": "Aceite esencial de ciprés De Raíz 10 ml",
  "categoria": "Aromas y cuidado natural",
  "descripcion": "Aceite esencial puro de ciprés, de aroma fresco y amaderado, para usar en difusor.\n\n• 100 % puro.\n• Uso aromático en difusor.\n• También en romero y geranio.\n• No ingerir ni aplicar puro sobre la piel. Frasco de 10 ml.",
  "precio": 7800,
  "descuento_tipo": "ninguno",
  "descuento_valor": 0,
  "imagenes": [
   "img/productos/cipres.jpg"
  ],
  "activo": true,
  "destacado": false,
  "orden": 19,
  "pedidos": 5,
  "popularidad": 5
 },
 {
  "id": "qn-alumbre",
  "perfil": [
   "calma",
   "vegano"
  ],
  "estrella": false,
  "oferta": true,
  "titulo": "Piedra de alumbre: desodorante natural",
  "categoria": "Aromas y cuidado natural",
  "descripcion": "Piedra mineral que se usa como desodorante: se humedece y se pasa sobre la piel limpia.\n\n• Sin perfume.\n• Dura muchos meses.\n• Se moja, se pasa y se deja secar.\n• No usar sobre piel irritada o lastimada.",
  "precio": 5200,
  "descuento_tipo": "porcentaje",
  "descuento_valor": 10,
  "imagenes": [
   "img/productos/alumbre.jpg"
  ],
  "activo": true,
  "destacado": false,
  "orden": 20,
  "pedidos": 7,
  "popularidad": 7
 }
]
};
