// Todo el contenido de la página vive aquí: cambie textos sin tocar los componentes.

export const sitio = {
	nombre: 'Josías Tacám',
	nombreCompleto: 'Josías Misael Tacám Ajpacajá',
	lugar: 'Guatemala',
	titulo: 'Josías Tacám · Su aliado para hacer crecer su negocio con software a la medida',
	descripcion:
		'Aliado estratégico para hacer crecer su negocio en Guatemala: entiendo sus metas y construyo la tecnología a la medida que lo lleva ahí (sistemas, sitios web, tiendas en línea, apps e integraciones), y seguimos midiendo y mejorando juntos.',
	credencial: 'Ingeniero colegiado activo · CIG 24011',
	experiencia: 'Más de 5 años de experiencia',
	correo: 'josiasmisaelsb@gmail.com',
	telefono: '+502 4572 9085',
	whatsapp: 'https://wa.me/50245729085?text=' + encodeURIComponent('Hola Josías, vi su página y quiero hablar de un proyecto.'),
	github: 'https://github.com/JosiasMisael',
	linkedin: 'https://www.linkedin.com/in/josías-tacám-00b00a116/'
};

export const menu = [
	{ href: '#aliado', texto: 'Cómo lo acompaño' },
	{ href: '#calculadora', texto: 'Su ahorro' },
	{ href: '#servicios', texto: 'Servicios' },
	{ href: '#escaparate', texto: 'Ejemplos' },
	{ href: '#arme', texto: 'Arme su solución' },
	{ href: '#preguntas', texto: 'Preguntas' }
];

// Terminal de la portada: una puesta en marcha real, contada en lenguaje de negocio.
export const terminal = [
	{ pre: '$', texto: 'plan --crecimiento su-negocio', nota: '', ok: false },
	{ pre: '[ok]', texto: 'diagnóstico de su operación', nota: 'listo', ok: true },
	{ pre: '[ok]', texto: 'tienda en línea y WhatsApp', nota: 'conectados', ok: true },
	{ pre: '[ok]', texto: 'facturación FEL automática', nota: '', ok: true },
	{ pre: '[ok]', texto: 'panel de ventas al día', nota: '', ok: true },
	{ pre: '[ok]', texto: 'seguridad y respaldos diarios', nota: '', ok: true },
	{ pre: '→', texto: 'siguiente meta: nueva sucursal', nota: '', ok: false }
];
