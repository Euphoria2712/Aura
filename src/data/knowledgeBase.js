// Base de Conocimiento simulada (BaseDeConocimiento -> Articulo, según diagrama de clases)
// Cada artículo tiene palabras clave que el Motor IA/NLP usa para resolver consultas.
export const ARTICLES = [
  {
    idArticulo: 1,
    titulo: "Restablecer contraseña corporativa",
    categoria: "Cuentas y accesos",
    keywords: ["contraseña", "clave", "password", "restablecer", "recuperar acceso", "bloqueada"],
    contenido:
      "Para restablecer tu contraseña corporativa, ingresa al portal de autoservicio con tu correo institucional y selecciona “Olvidé mi contraseña”. Recibirás un enlace de verificación válido por 30 minutos. Si tu cuenta está bloqueada por intentos fallidos, el sistema se desbloquea automáticamente luego de 15 minutos.",
  },
  {
    idArticulo: 2,
    titulo: "Solicitar acceso a una carpeta compartida",
    categoria: "Cuentas y accesos",
    keywords: ["acceso", "carpeta", "permisos", "compartida", "drive", "repositorio"],
    contenido:
      "El acceso a carpetas compartidas se solicita a través del formulario de Gestión de Accesos, indicando el nombre de la carpeta y el motivo. Tu jefatura directa debe aprobar la solicitud antes de que el área de Soporte la habilite, dentro de un plazo máximo de 24 horas hábiles.",
  },
  {
    idArticulo: 3,
    titulo: "Configurar el correo corporativo en el celular",
    categoria: "Correo y comunicaciones",
    keywords: ["correo", "email", "celular", "outlook", "configurar", "móvil"],
    contenido:
      "Para configurar el correo corporativo en tu celular, descarga la app Outlook, agrega una cuenta y usa tu correo institucional con autenticación SSO. Si tu organización exige administración de dispositivos (MDM), deberás aceptar la política de seguridad al primer ingreso.",
  },
  {
    idArticulo: 4,
    titulo: "Política de uso de equipos y software",
    categoria: "Políticas internas",
    keywords: ["política", "equipo", "software", "instalar", "licencia"],
    contenido:
      "Solo se permite instalar software autorizado por el área de Tecnología. Las licencias se gestionan de forma centralizada y cualquier excepción debe solicitarse formalmente, indicando justificación de negocio y costo asociado.",
  },
  {
    idArticulo: 5,
    titulo: "Reservar sala de reuniones",
    categoria: "Operaciones internas",
    keywords: ["sala", "reunión", "reservar", "agendar", "booking"],
    contenido:
      "Las salas de reuniones se reservan desde el calendario corporativo, seleccionando la sala disponible según capacidad y equipamiento. Las reservas no confirmadas con 10 minutos de anticipación se liberan automáticamente.",
  },
];

// Búsqueda simple por coincidencia de palabras clave — simula al Motor IA/NLP
// consultando al Gestor de Base de Conocimiento (ver Diagrama de Componentes y de Secuencia).
export function searchKnowledgeBase(query) {
  const normalized = query.toLowerCase();
  const matches = ARTICLES.filter((article) =>
    article.keywords.some((keyword) => normalized.includes(keyword))
  );
  return matches[0] ?? null;
}

// Usuarios mock para el Servicio de Autenticación (simula SSO corporativo)
export const MOCK_USERS = [
  { id: 1, nombre: "Byron Hinojosa", correo: "byron.hinojosa@aura.cl", rol: "UsuarioInterno" },
  { id: 2, nombre: "Vicente Arancibia", correo: "vicente.arancibia@aura.cl", rol: "AgenteSoporte" },
];
