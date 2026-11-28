/* ==========================================================================
   BASE DE CONTENIDO TEXTUAL POR OPCIÓN DE MENÚ - BANCO HORIZONTE
   ========================================================================== */

const BANK_PRODUCTS = {
  "ahorro-clasico": {
    category: "Cuentas",
    title: "Cuenta de Ahorro Clásica",
    lead: "La cuenta ideal para administrar tus ingresos diarios con liquidez inmediata, acceso a toda nuestra red de cajeros automáticos y banca digital 24/7.",
    highlights: [
      { label: "Monto de Apertura", value: "RD$ 500" },
      { label: "Moneda", value: "Pesos (DOP)" },
      { label: "Tarjeta Débito", value: "Mastercard Contactless" }
    ],
    benefits: [
      "Consultas, pagos de servicios y transferencias ilimitadas en TuBanco en Línea.",
      "Retiros en efectivo sin costo en más de 450 cajeros automáticos Banco Horizonte.",
      "Notificaciones instantáneas vía correo y app móvil por cada consumo.",
      "Acceso a pagos móviles sin contacto y transferencias al instante."
    ],
    requirements: [
      "Cédula de Identidad y Electoral dominicana vigente (o pasaporte para extranjeros residentes).",
      "Depósito inicial mínimo de RD$ 500.00.",
      "Completar formulario de perfil financiero (Debida Diligencia KYC)."
    ]
  },
  "ahorro-dolares": {
    category: "Cuentas",
    title: "Cuenta de Ahorro en Dólares (USD)",
    lead: "Resguarda tus ahorros en divisa estadounidense y realiza compras internacionales o viajes al exterior sin cargos por conversión de moneda.",
    highlights: [
      { label: "Monto de Apertura", value: "US$ 100" },
      { label: "Moneda", value: "Dólares (USD)" },
      { label: "Transferencias", value: "SWIFT Internacional" }
    ],
    benefits: [
      "Recepción directa de remesas y transferencias internacionales vía código SWIFT.",
      "Tarjeta de débito internacional vinculada directamente a tu balance en dólares.",
      "Compra y venta de divisas desde TuBanco en Línea con tasa preferencial."
    ],
    requirements: [
      "Cédula de Identidad y Electoral vigente.",
      "Depósito inicial mínimo de US$ 100.00.",
      "Declaración de origen de fondos conforme a la normativa vigente."
    ]
  },
  "ahorro-meta": {
    category: "Cuentas",
    title: "Ahorro Meta Programado",
    lead: "Alcanza tus objetivos financieros programando débitos automáticos semanales, quincenales o mensuales con una tasa de interés superior.",
    highlights: [
      { label: "Tasa Anual", value: "Hasta 4.75%" },
      { label: "Plazo Flexible", value: "3 a 36 meses" },
      { label: "Aporte Mínimo", value: "RD$ 1,000 / mes" }
    ],
    benefits: [
      "Capitalización mensual de intereses directamente en tu meta.",
      "Posibilidad de crear hasta 5 metas simultáneas (inicial vivienda, vacaciones, fondo de emergencia).",
      "Débito automático programado desde tu cuenta principal sin comisiones."
    ],
    requirements: [
      "Poseer una Cuenta de Ahorro o Corriente activa en Banco Horizonte.",
      "Definir el monto objetivo y la frecuencia de ahorro desde TuBanco en Línea."
    ]
  },
  "cuenta-corriente": {
    category: "Cuentas",
    title: "Cuenta Corriente Horizonte",
    lead: "Diseñada para profesionales independientes y personas con alto flujo transaccional que requieren emisión de cheques y conciliación detallada.",
    highlights: [
      { label: "Apertura", value: "RD$ 5,000" },
      { label: "Chequera", value: "Personalizada" },
      { label: "Línea Sobregiro", value: "Preaprobada" }
    ],
    benefits: [
      "Emisión de chequeras personalizadas y pagos electrónicos vía cámara de compensación ACH.",
      "Estados de cuenta digitales detallados descargables en PDF y Excel.",
      "Posibilidad de asociar línea de sobregiro autorizada."
    ],
    requirements: [
      "Cédula de Identidad vigente.",
      "Constancia de ingresos o actividad comercial.",
      "Depósito inicial de RD$ 5,000.00."
    ]
  },
  "cuenta-nomina": {
    category: "Cuentas",
    title: "Cuenta Nómina Cero Costo",
    lead: "Recibe tu salario puntual y disfruta de exoneraciones exclusivas en comisiones bancarias y tasas preferenciales en préstamos.",
    highlights: [
      { label: "Mantenimiento", value: "RD$ 0.00" },
      { label: "Transferencias LBTR", value: "Gratis (3/mes)" },
      { label: "Adelanto Salario", value: "Disponible" }
    ],
    benefits: [
      "Cero cargos por mantenimiento mensual ni saldo mínimo requerido.",
      "Acceso a adelanto de nómina inmediato desde la aplicación móvil.",
      "Descuento de 1.00% en la tasa de préstamos personales y de vehículos."
    ],
    requirements: [
      "Carta de trabajo o afiliación de tu empresa al convenio de nómina Banco Horizonte.",
      "Cédula de Identidad y Electoral vigente."
    ]
  },
  "tc-clasica": {
    category: "Tarjetas",
    title: "Visa Horizonte Clásica",
    lead: "Tu puerta de entrada al crédito formal con aceptación mundial, doble límite en pesos y dólares y control total desde tu celular.",
    highlights: [
      { label: "Límite Inicial", value: "Desde RD$ 15,000" },
      { label: "Moneda", value: "Dual (RD$ / US$)" },
      { label: "Puntos", value: "1 pt / RD$100" }
    ],
    benefits: [
      "Doble saldo independiente en pesos dominicanos y dólares estadounidenses.",
      "Cuotas Horizonte: difiere compras mayores a RD$ 5,000 hasta en 24 meses.",
      "Tarjetas adicionales sin costo de emisión para familiares directos."
    ],
    requirements: [
      "Ser mayor de 18 años con cédula dominicana.",
      "Ingresos mínimos comprobables de RD$ 18,000 mensuales.",
      "Antigüedad laboral mínima de 6 meses."
    ]
  },
  "tc-gold": {
    category: "Tarjetas",
    title: "Mastercard Gold Horizonte",
    lead: "Maximiza tus consumos cotidianos en supermercados, farmacias y estaciones de combustible con acumulación acelerada de Puntos Horizonte.",
    highlights: [
      { label: "Acumulación", value: "1.5 pts / RD$100" },
      { label: "Emisión", value: "Gratis 1er año" },
      { label: "Seguros", value: "Protección Compras" }
    ],
    benefits: [
      "1.5 Puntos Horizonte por cada RD$ 100 consumidos en supermercados y farmacias.",
      "Seguro de protección de compras y garantía extendida Mastercard.",
      "Canje instantáneo de puntos desde TuBanco en Línea."
    ],
    requirements: [
      "Ingresos mínimos comprobables de RD$ 40,000 mensuales.",
      "Buen historial crediticio en los burós de información."
    ]
  },
  "tc-infinite": {
    category: "Tarjetas",
    title: "Visa Infinite Black",
    lead: "Experiencias exclusivas, asistencia concierge global y privilegios de viaje diseñados para nuestros clientes de alto perfil.",
    highlights: [
      { label: "Salas VIP", value: "Priority Pass" },
      { label: "Acumulación", value: "2.5 pts / RD$100" },
      { label: "Asistencia", value: "Concierge 24/7" }
    ],
    benefits: [
      "Membresía Priority Pass con accesos incluidos a más de 1,300 salas VIP en aeropuertos.",
      "Seguro médico internacional de emergencia en viajes y cobertura por demora de equipaje.",
      "Atención preferencial en todos nuestros centros de negocios."
    ],
    requirements: [
      "Ingresos mínimos comprobables de RD$ 180,000 mensuales.",
      "Evaluación crediticia de perfil preferente."
    ]
  },
  "td-contactless": {
    category: "Tarjetas",
    title: "Débito Mastercard Contactless",
    lead: "Paga en segundos acercando tu tarjeta a cualquier terminal POS sin contacto en República Dominicana y el mundo.",
    highlights: [
      { label: "Tecnología", value: "Chip EMV + NFC" },
      { label: "Uso", value: "Nacional e Int." },
      { label: "Seguridad", value: "Bloqueo en App" }
    ],
    benefits: [
      "Pagos rápidos sin contacto para consumos menores sin necesidad de digitar PIN.",
      "Encendido y apagado temporal desde la app móvil en caso de extravío.",
      "Compras seguras en comercios electrónicos con código dinámico."
    ],
    requirements: [
      "Poseer una Cuenta de Ahorro o Corriente en Banco Horizonte."
    ]
  },
  "td-virtual": {
    category: "Tarjetas",
    title: "Tarjeta Virtual Multimoneda",
    lead: "Protege los datos de tu plástico físico generando una tarjeta exclusivamente digital para suscripciones y plataformas en línea.",
    highlights: [
      { label: "Emisión", value: "Inmediata en App" },
      { label: "CVV", value: "Dinámico" },
      { label: "Costo", value: "RD$ 0.00" }
    ],
    benefits: [
      "Activación instantánea desde TuBanco en Línea sin esperar entrega física.",
      "Límite de gasto diario configurable por el usuario.",
      "Ideal para plataformas de streaming, compras internacionales y servicios digitales."
    ],
    requirements: [
      "Ser cliente activo con acceso a TuBanco en Línea."
    ]
  },
  "prestamo-personal": {
    category: "Préstamos",
    title: "Préstamo Personal Horizonte",
    lead: "Materializa tus proyectos, consolida deudas o cubre imprevistos con desembolso rápido y cuotas fijas adaptadas a tu presupuesto.",
    highlights: [
      { label: "Monto Máximo", value: "RD$ 3,500,000" },
      { label: "Plazo", value: "Hasta 60 meses" },
      { label: "Respuesta", value: "En 24 horas" }
    ],
    benefits: [
      "Sin penalidad por abonos extraordinarios al capital después del primer año.",
      "Seguro de vida deudor incluido en la cuota mensual.",
      "Desembolso directo a tu cuenta Banco Horizonte."
    ],
    requirements: [
      "Cédula de Identidad y Electoral vigente.",
      "Carta laboral y últimos 3 estados de cuenta bancarios.",
      "Edad comprendida entre 21 y 68 años."
    ]
  },
  "prestamo-vehiculo": {
    category: "Préstamos",
    title: "Préstamo de Vehículos Nuevos y Usados",
    lead: "Financia el automóvil o SUV que deseas con tasas competitivas del mercado, aprobación ágil y respaldo en los principales dealers del país.",
    highlights: [
      { label: "Financiamiento", value: "Hasta 90%" },
      { label: "Tasa Fija", value: "Desde 11.95%" },
      { label: "Plazo", value: "Hasta 60 meses" }
    ],
    benefits: [
      "Aplica para vehículos nuevos de concesionario y usados con hasta 7 años de fabricación.",
      "Tasación rápida y gestión directa del traspaso de matrícula.",
      "Tarifa corporativa preferencial en Seguro Full Vehículo."
    ],
    requirements: [
      "Cotización o factura proforma del concesionario o vendedor.",
      "Matrícula del vehículo (en caso de unidad usada).",
      "Evidencia de ingresos y cédula vigente."
    ]
  },
  "prestamo-hipotecario": {
    category: "Préstamos",
    title: "Préstamo Hipotecario Hogar",
    lead: "Da el paso hacia tu vivienda propia con acompañamiento integral en tasación, estudio legal y plazos cómodos de hasta 20 años.",
    highlights: [
      { label: "Financiamiento", value: "Hasta 80%" },
      { label: "Plazo Máximo", value: "20 años" },
      { label: "Tasa Inicial", value: "Desde 10.90%" }
    ],
    benefits: [
      "Opciones de tasa fija por 1, 3 o 5 años para proteger tu presupuesto familiar.",
      "Financiamiento disponible para compra de vivienda, solar urbanizado o remodelación.",
      "Posibilidad de aplicar al Bono Vivienda en proyectos calificados."
    ],
    requirements: [
      "Copia del Certificado de Título del inmueble y plano catastral.",
      "Contrato de opción de compra o promesa de venta.",
      "Estados financieros o certificación de ingresos familiares."
    ]
  },
  "prestamo-educativo": {
    category: "Préstamos",
    title: "Crédito Educativo Grado y Postgrado",
    lead: "Invierte en tu formación profesional, maestrías o certificaciones técnicas con cuotas reducidas mientras completas tus estudios.",
    highlights: [
      { label: "Cobertura", value: "Hasta 100% matrícula" },
      { label: "Período Gracia", value: "Durante estudios" },
      { label: "Tasa Preferencial", value: "9.95% anual" }
    ],
    benefits: [
      "Durante el período académico solo pagas intereses; el capital inicia al graduarte.",
      "Válido para universidades nacionales e instituciones internacionales.",
      "Incluye financiamiento de equipos tecnológicos requeridos para la carrera."
    ],
    requirements: [
      "Carta de admisión o pensum con presupuesto de la institución académica.",
      "Garante solidario (en caso de estudiantes sin ingresos propios)."
    ]
  },
  "certificado-financiero": {
    category: "Inversiones",
    title: "Certificado Financiero en Pesos",
    lead: "Haz que tu capital trabaje por ti con una inversión segura, rentabilidad garantizada y abono mensual de intereses.",
    highlights: [
      { label: "Inversión Mínima", value: "RD$ 10,000" },
      { label: "Tasa Anual", value: "Hasta 9.25%" },
      { label: "Plazos", value: "30 a 720 días" }
    ],
    benefits: [
      "Apertura 100% digital desde TuBanco en Línea en menos de 2 minutos.",
      "Posibilidad de usarlo como garantía líquida para líneas de crédito.",
      "Pago de intereses mensuales acreditados automáticamente a tu cuenta."
    ],
    requirements: [
      "Poseer una cuenta de ahorros o corriente en Banco Horizonte.",
      "Monto mínimo de RD$ 10,000.00 disponibles."
    ]
  },
  "certificado-usd": {
    category: "Inversiones",
    title: "Certificado de Depósito en Dólares",
    lead: "Diversifica tu portafolio manteniendo tu patrimonio en dólares estadounidenses con rendimientos estables y atractivos.",
    highlights: [
      { label: "Inversión Mínima", value: "US$ 1,000" },
      { label: "Tasa Anual", value: "Hasta 4.85%" },
      { label: "Plazos", value: "90, 180 y 360 días" }
    ],
    benefits: [
      "Rendimiento competitivo en moneda dura con respaldo institucional sólido.",
      "Renovación automática al vencimiento o transferencia a cuenta en dólares."
    ],
    requirements: [
      "Cuenta de Ahorro en Dólares activa en Banco Horizonte.",
      "Monto mínimo de US$ 1,000.00."
    ]
  },
  "puesto-bolsa": {
    category: "Inversiones",
    title: "Horizonte Puesto de Bolsa",
    lead: "Accede al mercado de valores de la República Dominicana con asesoría de corredores certificados y portafolios estructurados.",
    highlights: [
      { label: "Instrumentos", value: "Bonos Soberanos y Corp." },
      { label: "Regulación", value: "SIMV RD" },
      { label: "Asesoría", value: "Personalizada" }
    ],
    benefits: [
      "Acceso a emisiones del Ministerio de Hacienda, Banco Central y fideicomisos de oferta pública.",
      "Operaciones de Mutuos y Sell Buy Back con liquidez programada."
    ],
    requirements: [
      "Apertura de cuenta de corretaje y perfilamiento de inversionista."
    ]
  },
  "seguro-vehiculo": {
    category: "Seguros",
    title: "Seguro Full Vehículos de Motor",
    lead: "Conduce con total tranquilidad respaldado por las principales aseguradoras del país, asistencia vial 24/7 y gestión rápida de siniestros.",
    highlights: [
      { label: "Cobertura", value: "Daños Propios y Terceros" },
      { label: "Asistencia Vial", value: "24/7 Nacional" },
      { label: "Pago", value: "12 cuotas sin interés" }
    ],
    benefits: [
      "Servicio de grúa, paso de corriente, cerrajería y cambio de neumático en todo el país.",
      "Auto rentado incluido hasta por 10 días en caso de colisión.",
      "Renovación automática con débito a tu cuenta o tarjeta Horizonte."
    ],
    requirements: [
      "Copia de la matrícula del vehículo y cédula del propietario.",
      "Inspección digital del vehículo."
    ]
  },
  "seguro-vida": {
    category: "Seguros",
    title: "Seguro de Vida y Protección Familiar",
    lead: "Garantiza el bienestar económico de tus seres queridos ante cualquier eventualidad con sumas aseguradas flexibles.",
    highlights: [
      { label: "Suma Asegurada", value: "Hasta RD$ 10,000,000" },
      { label: "Cobertura", value: "Mundial 24/7" },
      { label: "Adicional", value: "Enfermedades Graves" }
    ],
    benefits: [
      "Indemnización rápida a los beneficiarios designados.",
      "Anticipo de capital ante diagnóstico de enfermedades críticas.",
      "Primas mensuales accesibles con débito automático."
    ],
    requirements: [
      "Cédula de identidad y formulario simplificado de declaración de salud."
    ]
  },
  "seguro-fraude": {
    category: "Seguros",
    title: "Protección Tarjetas y Fraude Digital",
    lead: "Blindaje financiero ante transacciones no autorizadas, clonación de tarjetas, phishing o robo en cajeros automáticos.",
    highlights: [
      { label: "Cobertura", value: "Hasta RD$ 500,000" },
      { label: "Costo Mensual", value: "Desde RD$ 195" },
      { label: "Respuesta", value: "Reembolso ágil" }
    ],
    benefits: [
      "Cubre todas tus tarjetas de crédito y débito de Banco Horizonte bajo una sola póliza.",
      "Incluye cobertura por robo de efectivo retirado en cajeros automáticos dentro de las primeras 4 horas."
    ],
    requirements: [
      "Ser titular de al menos una tarjeta de débito o crédito Banco Horizonte."
    ]
  }
};

const INSTITUTIONAL_VIEWS = {
  "sucursales": {
    category: "Canales de Atención",
    title: "Red de Sucursales y Cajeros Automáticos",
    lead: "Contamos con 68 sucursales y más de 450 cajeros automáticos estratégicamente ubicados en Santo Domingo, Santiago, Zona Este y toda la geografía nacional.",
    highlights: [
      { label: "Sucursales", value: "68 Oficinas" },
      { label: "Cajeros ATM", value: "+450 Equipos" },
      { label: "Horario Extendido", value: "Plazas Comerciales" }
    ],
    benefits: [
      "Oficina Principal Torre Horizonte: Av. Winston Churchill esq. Gustavo Mejía Ricart, Santo Domingo (Lunes a Viernes 8:30 AM - 4:30 PM).",
      "Sucursal Ágora Mall y Galería 360: Horario extendido Lunes a Viernes hasta las 7:00 PM y Sábados de 9:00 AM a 2:00 PM.",
      "Sucursal Santiago Centro: Av. Juan Pablo Duarte, Santiago de los Caballeros.",
      "Subagentes Bancarios Horizonte en farmacias y supermercados aliados."
    ],
    requirements: [
      "Agenda tu turno digital desde TuBanco en Línea para atención prioritaria sin filas."
    ]
  },
  "contacto": {
    category: "Servicio al Cliente",
    title: "Atención al Cliente y Centro de Contacto 24/7",
    lead: "Estamos disponibles las 24 horas del día, los 365 días del año para asistirte en consultas, bloqueos preventivos y solicitudes.",
    highlights: [
      { label: "Teléfono Directo", value: "809-555-0190" },
      { label: "Interior Gratis", value: "1-809-200-0190" },
      { label: "Tiempo Respuesta", value: "< 48 horas" }
    ],
    benefits: [
      "Atención inmediata para reporte de tarjetas perdidas o transacciones no reconocidas.",
      "Canal oficial de reclamaciones con entrega de número de caso trazable.",
      "Respaldo y orientación conforme a los derechos del usuario financiero (ProUsuario SB)."
    ],
    requirements: [
      "Ten a mano tu número de cédula de identidad para validar tu perfil."
    ]
  },
  "tarifario": {
    category: "Transparencia",
    title: "Tarifario Oficial de Productos y Servicios",
    lead: "En cumplimiento con el Reglamento de Protección al Usuario de los Productos y Servicios Financieros, publicamos de forma clara nuestras comisiones vigentes.",
    highlights: [
      { label: "Consultas Web", value: "RD$ 0.00" },
      { label: "Pagos al Instante", value: "RD$ 100.00" },
      { label: "Actualización", value: "Vigente 2026" }
    ],
    benefits: [
      "Mantenimiento Cuenta Digital Horizonte: Exonerado (RD$ 0.00).",
      "Transferencias entre cuentas Banco Horizonte: Gratis.",
      "Transferencias interbancarias ACH: RD$ 50.00 | Pagos al Instante BCRD: RD$ 100.00."
    ],
    requirements: [
      "Consulta el detalle completo de tasas y cargos antes de firmar tu contrato de adhesión."
    ]
  },
  "estados": {
    category: "Gobierno y Solidez",
    title: "Estados Financieros Auditados",
    lead: "Indicadores de solvencia, liquidez y desempeño auditados externamente que respaldan la confianza de más de 850,000 clientes.",
    highlights: [
      { label: "Índice Solvencia", value: "16.8%" },
      { label: "Calificación Riesgo", value: "AA (Feller Rate)" },
      { label: "Morosidad", value: "1.15%" }
    ],
    benefits: [
      "Índice de solvencia superior al mínimo regulatorio exigido por la Ley Monetaria y Financiera.",
      "Publicación trimestral de balances generales y estados de resultados."
    ],
    requirements: [
      "Información pública disponible para clientes, inversionistas y entes reguladores."
    ]
  },
  "gobierno": {
    category: "Institucional",
    title: "Gobierno Corporativo y Cumplimiento",
    lead: "Nuestras decisiones se rigen por estándares internacionales de ética bancaria, gestión integral de riesgos y prevención de lavado de activos.",
    highlights: [
      { label: "Consejo Directivo", value: "Independiente" },
      { label: "Cumplimiento", value: "Ley 155-17" },
      { label: "Auditoría", value: "Externa Big Four" }
    ],
    benefits: [
      "Comités especializados de Auditoría, Gestión Integral de Riesgos y Nombramientos.",
      "Código de Ética y Canal de Denuncias confidencial."
    ],
    requirements: [
      "Compromiso permanente con la transparencia institucional."
    ]
  },
  "seguridad": {
    category: "Ciberseguridad",
    title: "Políticas de Privacidad y Seguridad Digital",
    lead: "Aplicamos cifrado TLS 1.3, monitoreo continuo y controles estrictos de protección de datos personales en todas nuestras plataformas.",
    highlights: [
      { label: "Cifrado", value: "TLS 1.3 / AES-256" },
      { label: "Autenticación", value: "MFA + Biometría" },
      { label: "Certificación", value: "PCI-DSS" }
    ],
    benefits: [
      "Tus datos financieros nunca se comparten con terceros sin autorización expresa.",
      "Protección activa contra suplantación de identidad y monitoreo de sesiones."
    ],
    requirements: [
      "Mantén actualizado tu correo electrónico y teléfono móvil registrado."
    ]
  }
};
