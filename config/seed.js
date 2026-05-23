// config/seed.js — CHRONOS Store (Relojes de Lujo)
require('dotenv').config(); // Quitar el { path: './.env' }
const { createClient } = require('@supabase/supabase-js');
const bcrypt = require('bcryptjs');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

// Imágenes desde Unsplash (sin necesidad de subir archivos)
const relojes = [
  {
    nombre: 'Perpetuelle Noir',
    marca: 'Chronos', categoria: 'complicacion', badge: 'destacado',
    precio: 285000, precio_antes: null,
    imagen_principal: 'https://images.unsplash.com/photo-1523170335258-f87a2f127499?w=700&q=80',
    descripcion: 'Un maestro en complicaciones perpetuas. El Perpetuelle Noir encarna cinco siglos de tradición relojera en una caja de 40mm de acero inoxidable pulido. Su movimiento de manufactura con reserva de 72 horas es una obra maestra de ingeniería de precisión.',
    stock: 12, activo: true, vendidos: 5,
    especificaciones: {
      referencia: 'Ref. CH-001-BLK',
      movimiento: 'Automático Manufacture Cal. 3120, 72h reserva',
      caja: 'Acero inoxidable 316L pulido',
      diametro: '40mm',
      cristal: 'Zafiro antirreflejo',
      resistencia_agua: '50m / 5 ATM',
      correa: 'Cuero de cocodrilo negro',
      garantia: '5 años internacionales',
      origen: 'Suiza',
    }
  },
  {
    nombre: 'Royale Blanc',
    marca: 'Chronos', categoria: 'clasico', badge: 'oferta',
    precio: 195000, precio_antes: 220000,
    imagen_principal: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=700&q=80',
    descripcion: 'La quintaesencia de la elegancia masculina. Una esfera blanca lacada de doce capas con índices en oro blanco 18k y manecillas dauphine. Cada detalle habla de perfección artesanal suiza.',
    stock: 8, activo: true, vendidos: 12,
    especificaciones: {
      referencia: 'Ref. CH-002-WHT',
      movimiento: 'Automático Cal. 2824-2, 38h reserva',
      caja: 'Oro blanco 18k',
      diametro: '38mm',
      cristal: 'Zafiro doble cara',
      resistencia_agua: '30m / 3 ATM',
      correa: 'Cuero de aligátor marrón',
      garantia: '5 años internacionales',
      origen: 'Ginebra, Suiza',
      colores: ['Esfera blanca', 'Esfera champagne']
    }
  },
  {
    nombre: 'Marine Chronographe',
    marca: 'Chronos', categoria: 'deportivo', badge: 'nuevo',
    precio: 320000, precio_antes: null,
    imagen_principal: 'https://images.unsplash.com/photo-1585123334904-845d60e97b29?w=700&q=80',
    descripcion: 'Diseñado para conquistar los océanos. El Marine Chronographe combina robustez extrema con elegancia deportiva. Resistente a 300m, con bisel de cerámica negra y cronógrafo de alta precisión.',
    stock: 5, activo: true, vendidos: 8,
    especificaciones: {
      referencia: 'Ref. CH-003-MRN',
      movimiento: 'Automático Cal. 4130, Cronógrafo vertical, 68h reserva',
      caja: 'Titanio grado 5',
      diametro: '42mm',
      cristal: 'Zafiro con tratamiento antirreflejo',
      resistencia_agua: '300m / 30 ATM',
      correa: 'Caucho con hebilla de titanio',
      complicaciones: 'Cronógrafo, Fecha, Bisel giratorio unidireccional',
      garantia: '5 años internacionales',
      origen: 'La Chaux-de-Fonds, Suiza',
    }
  },
  {
    nombre: 'Tourbillon Céleste',
    marca: 'Chronos', categoria: 'limitado', badge: 'limitado',
    precio: 1850000, precio_antes: null,
    imagen_principal: 'https://images.unsplash.com/photo-1509941943102-10c232535736?w=700&q=80',
    descripcion: 'La cima de la relojería moderna. Tourbillon volante suspendido a las 6, visible a través del puente en forma de estrella. Limitado a 50 unidades numeradas en todo el mundo. Incluye estuche de madera de nogal y certificado de autenticidad.',
    stock: 3, activo: true, vendidos: 2,
    especificaciones: {
      referencia: 'Ref. CH-004-TRB',
      movimiento: 'Manual manufacture, Tourbillon volante, 120h reserva',
      caja: 'Platino 950',
      diametro: '41mm',
      cristal: 'Zafiro especial doble cara',
      resistencia_agua: '30m / 3 ATM',
      correa: 'Cuero de hornback cocodrilo azul noche',
      complicaciones: 'Tourbillon volante, Reserva de marcha, Segundos muertos',
      reserva_marcha: '120 horas',
      garantia: '10 años internacionales',
      origen: 'Ginebra, Suiza',
    }
  },
  {
    nombre: 'Heritage Automatique',
    marca: 'Patek', categoria: 'clasico', badge: 'oferta',
    precio: 145000, precio_antes: 165000,
    imagen_principal: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=700&q=80',
    descripcion: 'Un puente entre pasado y presente. El Heritage Automatique rinde homenaje a los grandes relojes de bolsillo del siglo XIX con su diseño de guilloche solar y proporciones perfectamente equilibradas.',
    stock: 15, activo: true, vendidos: 20,
    especificaciones: {
      referencia: 'Ref. HRT-005',
      movimiento: 'Automático Cal. 6498, 46h reserva',
      caja: 'Acero inoxidable con PVD oro rosa',
      diametro: '40mm',
      cristal: 'Zafiro',
      resistencia_agua: '30m / 3 ATM',
      correa: 'Cuero de becerro italiano marrón tostado',
      garantia: '5 años internacionales',
      origen: 'Ginebra, Suiza',
      colores: ['Esfera azul sunray', 'Esfera plateada']
    }
  },
  {
    nombre: 'Sportif GMT',
    marca: 'Vacheron', categoria: 'deportivo', badge: 'destacado',
    precio: 225000, precio_antes: null,
    imagen_principal: 'https://images.unsplash.com/photo-1532667449560-72a95c8d381b?w=700&q=80',
    descripcion: 'El compañero perfecto para el viajero global. El Sportif GMT muestra dos husos horarios simultáneamente con su icónica aguja GMT. Construido en acero Oystersteel de máxima dureza.',
    stock: 20, activo: true, vendidos: 35,
    especificaciones: {
      referencia: 'Ref. GMT-006',
      movimiento: 'Automático Cal. 3186 GMT, 48h reserva',
      caja: 'Acero Oystersteel',
      diametro: '40mm',
      cristal: 'Zafiro con recubrimiento antirreflejo',
      resistencia_agua: '100m / 10 ATM',
      correa: 'Bracelet Oyster de acero',
      complicaciones: 'GMT (segunda zona horaria), Fecha',
      garantia: '5 años internacionales',
      origen: 'Ginebra, Suiza',
      colores: ['Esfera negra', 'Esfera azul', 'Esfera verde']
    }
  },
  {
    nombre: 'Moonphase Royal',
    marca: 'Audemars', categoria: 'complicacion', badge: 'nuevo',
    precio: 480000, precio_antes: null,
    imagen_principal: 'https://images.unsplash.com/photo-1548171915-f9ef67bba5de?w=700&q=80',
    descripcion: 'La poesía del cosmos capturada en la muñeca. El Moonphase Royal presenta una fase lunar de precisión astronómica que solo necesita corrección cada 122 años, rodeada de un disco estrellado pintado a mano.',
    stock: 6, activo: true, vendidos: 4,
    especificaciones: {
      referencia: 'Ref. MNP-007',
      movimiento: 'Automático Cal. 2385, Fase lunar, 40h reserva',
      caja: 'Oro amarillo 18k',
      diametro: '39mm',
      cristal: 'Zafiro antirreflejo',
      resistencia_agua: '20m / 2 ATM',
      correa: 'Cuero de aligátor azul medianoche',
      complicaciones: 'Fase lunar, Fecha, Horas y minutos',
      garantia: '5 años internacionales',
      origen: 'Le Brassus, Suiza',
    }
  },
  {
    nombre: 'Pilot Chronograph IWC',
    marca: 'IWC', categoria: 'deportivo', badge: 'destacado',
    precio: 195000, precio_antes: 210000,
    imagen_principal: 'https://images.unsplash.com/photo-1607962837359-5e7e89f86776?w=700&q=80',
    descripcion: 'Inspirado en los instrumentos de navegación aérea de la Segunda Guerra Mundial. El Pilot Chronograph combina legibilidad extrema con funcionalidad total. La esfera negra con números arábigos grandes garantiza una lectura instantánea.',
    stock: 18, activo: true, vendidos: 28,
    especificaciones: {
      referencia: 'Ref. IWC-008-PLT',
      movimiento: 'Automático Cal. 69380, Cronógrafo, 46h reserva',
      caja: 'Acero inoxidable, acabado satinado',
      diametro: '41mm',
      cristal: 'Zafiro con recubrimiento antirreflejo',
      resistencia_agua: '60m / 6 ATM',
      correa: 'Cuero de becerro marrón vintage',
      complicaciones: 'Cronógrafo, Fecha',
      garantia: '5 años internacionales',
      origen: 'Schaffhausen, Suiza',
      colores: ['Esfera negra']
    }
  },
  {
    nombre: 'Vintage 1963',
    marca: 'Jaeger', categoria: 'vintage', badge: 'limitado',
    precio: 350000, precio_antes: null,
    imagen_principal: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=700&q=80',
    descripcion: 'Reedición fiel del mítico reloj de 1963. El Vintage 1963 recaptura la esencia de una era dorada con su calibre de carga manual, esfera de plata envejecida y numeración romana. Solo 100 unidades disponibles.',
    stock: 7, activo: true, vendidos: 3,
    especificaciones: {
      referencia: 'Ref. VTG-1963',
      movimiento: 'Manual Cal. JLC 478, 42h reserva',
      caja: 'Plata esterlina 925',
      diametro: '36mm',
      cristal: 'Hesalit (cristal acrílico original)',
      resistencia_agua: 'No resistente',
      correa: 'Cuero de hornback cocodrilo marrón oscuro',
      garantia: '3 años internacionales',
      origen: 'Le Sentier, Suiza',
    }
  },
  {
    nombre: 'Aquamaster 600',
    marca: 'Chronos', categoria: 'deportivo', badge: 'nuevo',
    precio: 160000, precio_antes: null,
    imagen_principal: 'https://images.unsplash.com/photo-1523170335258-f87a2f127499?w=700&q=80',
    descripcion: 'El rey de las profundidades. El Aquamaster 600 está certificado para buceo profesional hasta 600 metros. Con válvula helio y bisel de cerámica, es el elegido por los buzos más exigentes del mundo.',
    stock: 10, activo: true, vendidos: 9,
    especificaciones: {
      referencia: 'Ref. AQM-600',
      movimiento: 'Automático Cal. 3235, 70h reserva',
      caja: 'Titanio grado 2 con recubrimiento DLC',
      diametro: '44mm',
      cristal: 'Zafiro 6mm de espesor',
      resistencia_agua: '600m / 60 ATM',
      correa: 'Caucho negro con sistema de liberación rápida',
      complicaciones: 'Bisel giratorio unidireccional, Válvula helio, Fecha',
      garantia: '5 años internacionales',
      origen: 'La Chaux-de-Fonds, Suiza',
    }
  },
];

const seed = async () => {
  console.log('\n🌱 Poblando Supabase con relojes de lujo CHRONOS...\n');

  // Limpiar datos anteriores
  await supabase.from('order_items').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  await supabase.from('orders').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  await supabase.from('products').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  await supabase.from('users').delete().in('email', ['admin@chronos.com', 'cliente@test.com']);

  // Insertar relojes
  const { error: prodError } = await supabase.from('products').insert(relojes);
  if (prodError) { console.error('❌ Error productos:', prodError.message); process.exit(1); }
  console.log(`✅ ${relojes.length} relojes de lujo insertados`);

  // Crear usuarios de prueba
  const hash1 = await bcrypt.hash('Admin1234!', 12);
  const hash2 = await bcrypt.hash('Cliente1234!', 12);

  await supabase.from('users').insert([
    { nombre:'Admin', apellido:'CHRONOS', email:'admin@chronos.com', password:hash1, rol:'admin' },
    { nombre:'Carlos', apellido:'Méndez', email:'cliente@test.com', password:hash2, rol:'usuario' },
  ]);

  console.log('✅ Usuarios de prueba creados');
  console.log('\n╔══════════════════════════════════════════╗');
  console.log('║  🎉 CHRONOS Store listo en Supabase!    ║');
  console.log('║                                          ║');
  console.log('║  Admin:   admin@chronos.com             ║');
  console.log('║  Pass:    Admin1234!                     ║');
  console.log('║                                          ║');
  console.log('║  Cliente: cliente@test.com              ║');
  console.log('║  Pass:    Cliente1234!                   ║');
  console.log('╚══════════════════════════════════════════╝\n');
  process.exit(0);
};

seed();
