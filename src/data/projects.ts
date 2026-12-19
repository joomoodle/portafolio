export type ProjectCategory = 'Fintech' | 'Mobile' | 'Arquitectura' | 'Automatización' | 'Emprendimiento'

export interface Project {
  id: string
  title: string
  client?: string
  /** How the project came to be when it is not client work: own venture, collaboration… */
  relation?: string
  category: ProjectCategory
  summary: string
  highlights: string[]
  responsibilities: string[]
  components?: { title: string; items: string[] }[]
  stack: string[]
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 'onboarding-midinerito',
    title: 'Onboarding digital para crédito',
    client: 'MiDinerito',
    category: 'Fintech',
    summary:
      'Plataforma de onboarding financiero con backend, app móvil y panel administrativo para digitalizar el registro, la validación de identidad, las ofertas de crédito y la formalización de operaciones.',
    highlights: [
      'Validación biométrica y reconocimiento facial con Veridas',
      'Firma digital de documentos con WeTrust',
      'OCR para extracción y validación documental',
      'Flujos automatizados por WhatsApp y notificaciones push',
    ],
    responsibilities: [
      'Diseño y desarrollo del backend y de las APIs RESTful de la plataforma',
      'App móvil para Android e iOS con React Native',
      'Panel administrativo en React para usuarios, solicitudes y ofertas de crédito',
      'Flujos de registro, evaluación y control de estados de cada solicitud',
      'Comunicación y procesamiento en tiempo real y procesos asíncronos',
      'Comparación de rostros e identidad contra documentos oficiales',
      'Contenerización con Docker, pipelines de GitLab CI/CD y despliegue en la nube',
      'Diagnóstico de incidencias productivas y optimización de OCR y biometría',
    ],
    components: [
      { title: 'App móvil', items: ['React Native', 'Android', 'iOS', 'Face ID', 'Push'] },
      { title: 'Backend', items: ['.NET / C#', 'ASP.NET Core', 'Microservicios', 'Tiempo real'] },
      { title: 'Panel', items: ['React', 'Solicitudes', 'Ofertas de crédito', 'Seguimiento'] },
      { title: 'Integraciones', items: ['Veridas', 'WeTrust', 'OCR', 'WhatsApp', 'Firebase'] },
      { title: 'Infraestructura', items: ['AWS', 'Google Cloud', 'Docker', 'GitLab CI/CD', 'Nginx'] },
    ],
    stack: ['ASP.NET Core', 'React Native', 'React', 'Veridas', 'WeTrust', 'Docker', 'AWS', 'Google Cloud'],
    featured: true,
  },
  {
    id: 'contratos-wetrust',
    title: 'Gestor de contratos con firma WeTrust',
    client: 'MiDinerito',
    category: 'Fintech',
    summary:
      'Herramienta para que el propio cliente arme sus contratos: elige el convenio, coloca sus datos donde los quiere sobre el PDF y la plantilla queda lista para enviarse a firma con WeTrust, sin pedirle cambios a desarrollo.',
    highlights: [
      'Editor visual: campos que se arrastran y acomodan sobre el PDF',
      'Catálogo de datos por convenio: solicitante, oferta, cuenta y valores calculados',
      'Recuadros de firma con el formato que exige WeTrust',
      'Ensamble de varios documentos en un solo contrato',
    ],
    responsibilities: [
      'Diseño de la herramienta y del contrato de API con el backend',
      'Render de PDFs en el navegador con pdf.js y posicionamiento por coordenadas',
      'Campos arrastrables con conversión entre coordenadas de pantalla y de página',
      'Plantillas por convenio con campos de solicitante, oferta, cuenta, aceptación y calculados (CAT, interés, montos)',
      'Layout de firmas WeTrust: firmantes, página, posición y tamaño de cada recuadro',
      'División y ensamble de documentos con offsets de página calculados en el cliente',
      'Sesión con expiración y reautenticación sin perder el trabajo abierto',
    ],
    components: [
      { title: 'Editor', items: ['React', 'pdf.js', 'Drag & drop', 'Coordenadas por página'] },
      { title: 'Plantillas', items: ['Convenios', 'Catálogo de campos', 'Campos calculados'] },
      { title: 'Firma', items: ['WeTrust', 'Firmantes', 'Recuadros de firma', 'Documentos ensamblados'] },
    ],
    stack: ['React', 'Vite', 'pdf.js', 'react-draggable', 'Axios', 'WeTrust', 'APIs REST'],
    featured: true,
  },
  {
    id: 'cobranza',
    title: 'Recuperación de cartera con WhatsApp y pagos en línea',
    client: 'MiDinerito',
    category: 'Fintech',
    summary:
      'Microservicio de cobranza para cartera vencida: campañas segmentadas por WhatsApp, referencias de pago con OpenPay y Multipagos, chat en vivo con el cliente y un panel donde los agentes gestionan cada caso hasta que paga.',
    highlights: [
      'Campañas de WhatsApp con plantillas de Meta vía 360dialog',
      'Referencias de pago por crédito: tiendas, SPEI y Multipagos BBVA',
      'Pagos confirmados por webhook y constancia automática',
      'Chat en tiempo real y asignación de agentes',
    ],
    responsibilities: [
      'Extracción del módulo de cobranza del monolito de originación a un microservicio con base de datos propia',
      'API en .NET 9 por capas (Core, Data, Services, Api) con JWT compartido con la plataforma de créditos',
      'Sincronización de cartera desde el core financiero y el DataLake: deudores, afiliados y quebrantos',
      'Generación de referencias por crédito o agrupadas con OpenPay (Paynet y SPEI) y Multipagos',
      'Webhooks de pago, comprobantes que sube el cliente y constancia interna del cobro',
      'Motor de campañas: segmentación por días de atraso y saldo, simulación, aprobación y embudo',
      'WhatsApp con 360dialog y Meta: plantillas con preview, varios números, semáforo de calidad y calentamiento',
      'Chat entrante con avisos en vivo al agente por SignalR y correo de regularización con Amazon SES para quien no tiene WhatsApp',
      'Firma de convenios por el cliente con selfie y firma con el dedo',
      'Panel de agentes en Next.js: KPIs de cartera, clientes por rango de atraso, campañas y plantillas',
    ],
    components: [
      { title: 'Backend', items: ['.NET 9', 'ASP.NET Core', 'EF Core', 'MySQL', 'SignalR'] },
      { title: 'Panel de agentes', items: ['Next.js', 'TanStack Query', 'Tailwind', 'Recharts'] },
      { title: 'Pagos', items: ['OpenPay', 'Paynet', 'SPEI', 'Multipagos BBVA', 'Webhooks'] },
      { title: 'Mensajería', items: ['WhatsApp', '360dialog', 'Meta Cloud API', 'Amazon SES'] },
      { title: 'Datos', items: ['Core financiero', 'DataLake', 'Amazon S3', 'CSV'] },
    ],
    stack: ['.NET 9', 'C#', 'Next.js', 'SignalR', 'MySQL', 'OpenPay', 'Multipagos', '360dialog', 'AWS'],
    featured: true,
  },
  {
    id: 'adelantos-nomina',
    title: 'Plataforma de adelantos de nómina',
    category: 'Fintech',
    summary:
      'Plataforma financiera para la originación y gestión de adelantos de nómina, con microservicios, app móvil y validación documental.',
    highlights: [
      'Microservicios con lógica de negocio financiera',
      'App móvil con autenticación, biometría y Face ID',
      'Procesamiento de documentos con OCR',
    ],
    responsibilities: [
      'Desarrollo de APIs, servicios backend y lógica de negocio',
      'Desarrollo y mantenimiento de microservicios',
      'Integración con servicios externos y financieros',
      'App móvil con React Native, autenticación y biometría',
      'Procesamiento y validación de documentos con OCR',
      'Configuración de ambientes, pipelines CI/CD y despliegues',
      'Soporte productivo y optimización de procesos',
    ],
    stack: ['.NET', 'C#', 'Entity Framework Core', 'SQL Server', 'MySQL', 'React Native', 'AWS', 'Google Cloud', 'GitLab CI/CD'],
    featured: true,
  },
  {
    id: 'microservicios',
    title: 'Plataforma de microservicios',
    category: 'Arquitectura',
    summary:
      'Arquitectura de servicios independientes para distintos procesos empresariales, con API Gateway, procesamiento asíncrono y despliegue en Google Cloud Run.',
    highlights: [
      'API Gateway con Ocelot',
      'Servicios contenerizados en Google Cloud Run',
      'Despliegues automatizados con GitLab CI/CD',
    ],
    responsibilities: [
      'Diseño y desarrollo de microservicios y APIs RESTful',
      'Comunicación entre servicios y procesamiento asíncrono',
      'Implementación del API Gateway con Ocelot',
      'Contenerización con Docker y configuración de ambientes',
      'Automatización de despliegues con GitLab CI/CD',
      'Diagnóstico de infraestructura y soporte de servicios productivos',
    ],
    stack: ['.NET Core', 'C#', 'Entity Framework Core', 'SQL Server', 'Docker', 'Ocelot', 'Cloud Run', 'GitLab CI/CD'],
    featured: true,
  },
  {
    id: 'puertamar',
    title: 'Pedidos y wallet para un resort',
    client: 'Puertamar',
    relation: 'Colaboración',
    category: 'Mobile',
    summary:
      'Plataforma con la que los residentes de un resort piden comida desde su teléfono, la cocina recibe los pedidos en vivo y la administración controla cuentas, personal y saldos.',
    highlights: [
      'App para iOS y Android con menú, pedidos, familia e invitados',
      'Consola de cocina en tablets con pedidos en tiempo real',
      'Panel administrativo para cuentas, personal, runners y saldos',
      'Despliegue automático del panel y la consola al publicar',
    ],
    responsibilities: [
      'Desarrollo de la app en React Native: menú, búsqueda, favoritos, perfil y sub-usuarios',
      'Consola de cocina con login por PIN, tablero de pedidos y aviso sonoro de pedidos nuevos',
      'Panel en React para usuarios, administradores, personal y verificación de identidad',
      'Integración de las tres apps con el API del proyecto',
      'Builds para App Store y Google Play y compatibilidad con versiones nuevas de iOS',
      'Manejo de la hora del resort independiente del dispositivo',
    ],
    components: [
      { title: 'App de residentes', items: ['React Native', 'iOS', 'Android', 'Wallet'] },
      { title: 'Consola de cocina', items: ['React', 'Tablets', 'Pedidos en vivo'] },
      { title: 'Panel', items: ['React', 'Cuentas', 'Personal', 'Saldos'] },
    ],
    stack: ['React Native', 'React', 'TypeScript', 'Vite', 'Swift', 'Kotlin', 'GitHub Actions'],
    featured: false,
  },
  {
    id: 'escuadra',
    title: 'Escuadra: punto de venta para ferreterías',
    relation: 'Emprendimiento propio · experimento',
    category: 'Emprendimiento',
    summary:
      'Producto propio para ferreterías y materiales de construcción: inventario, punto de venta, caja, crédito y gastos. Se instala en una sola PC, sin nube ni costo mensual, y los celulares del almacén entran por WiFi.',
    highlights: [
      'Venta fraccionada: medio kilo de clavo, un metro de tubo',
      'Compra en una presentación y venta en otra',
      'Venta, inventario y caja en una sola transacción',
      'Tickets de 80 mm y reportes exportables a Excel',
    ],
    responsibilities: [
      'Producto completo, de la especificación funcional al instalador',
      'Backend en Node.js y Express con SQLite: un solo archivo que se respalda como un Excel',
      'Cliente web en React para mostrador, celulares y tabletas en la red local',
      'Catálogos de miles de claves y lector de código de barras',
      'Entregas pendientes, salidas de mercancía, devoluciones parciales y venta fuera de catálogo',
      'Corte de caja, crédito a clientes y control de gastos',
      'Respaldos en línea, verificación de integridad e instaladores para Windows, macOS y Linux',
    ],
    stack: ['Node.js', 'Express', 'SQLite', 'React', 'React Router', 'Zod', 'ExcelJS'],
    featured: false,
  },
  {
    id: 'apps-mobile',
    title: 'Aplicaciones móviles Android e iOS',
    category: 'Mobile',
    summary:
      'Desarrollo y mantenimiento de apps multiplataforma con React Native, desde la configuración nativa hasta la publicación en tiendas.',
    highlights: [
      'Autenticación, biometría y Face ID',
      'Firebase y notificaciones push',
      'Builds para desarrollo, QA y producción',
    ],
    responsibilities: [
      'Desarrollo de apps para Android e iOS integradas con APIs RESTful',
      'Configuración de proyectos nativos en Android Studio y Xcode',
      'Integración con servicios nativos, permisos y dependencias',
      'Generación de builds y diagnóstico de errores de compilación',
      'Preparación para publicación y atención de incidencias en Google Play y App Store',
    ],
    stack: ['React Native', 'TypeScript', 'Android SDK', 'iOS SDK', 'Firebase', 'Gradle', 'Xcode'],
    featured: false,
  },
  {
    id: 'whatsapp-crm',
    title: 'WhatsApp bot integrado a CRM',
    category: 'Automatización',
    summary:
      'Automatización de conversaciones y procesos de atención mediante WhatsApp, conectada al CRM y a los servicios backend.',
    highlights: [
      'Conversaciones automatizadas de atención',
      'Integración directa con el CRM',
    ],
    responsibilities: [
      'Construcción del bot y procesamiento de mensajes',
      'Diseño de flujos de comunicación',
      'Integración con CRM, APIs y servicios backend',
    ],
    stack: ['Node.js', 'JavaScript', 'WhatsApp', 'CRM', 'APIs'],
    featured: false,
  },
]
