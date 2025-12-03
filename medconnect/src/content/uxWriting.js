/**
 * MedConnect - Centro de UX Writing
 * Todas las microcopias, mensajes y textos de la aplicación
 * Diseñado para usuarios con diferentes niveles de alfabetización digital
 */

export const uxContent = {
  // ==================== INFORMACIÓN DE LA APP ====================
  app: {
    name: "MedConnect",
    tagline: "Tu salud, a un clic de distancia",
    description: "Consulta médica desde tu casa, fácil y segura"
  },

  // ==================== NAVEGACIÓN ====================
  nav: {
    home: "Inicio",
    appointments: "Mis citas",
    history: "Historial",
    documents: "Documentos",
    profile: "Mi perfil",
    logout: "Salir",
    help: "Ayuda",
    // Textos alternativos para iconos (accesibilidad)
    aria: {
      home: "Ir a la página de inicio",
      appointments: "Ver mis citas programadas",
      history: "Ver mi historial médico",
      menu: "Abrir menú de navegación",
      close: "Cerrar menú",
      notifications: "Ver notificaciones"
    }
  },

  // ==================== BOTONES ====================
  buttons: {
    primary: {
      continue: "Continuar",
      confirm: "Confirmar",
      save: "Guardar",
      schedule: "Agendar cita",
      startCall: "Iniciar videollamada",
      endCall: "Terminar llamada",
      upload: "Subir archivo",
      login: "Entrar a mi cuenta",
      register: "Crear mi cuenta",
      next: "Siguiente",
      finish: "Finalizar"
    },
    secondary: {
      cancel: "Cancelar",
      back: "Volver",
      skip: "Omitir por ahora",
      later: "Lo haré después",
      edit: "Editar",
      delete: "Eliminar",
      viewMore: "Ver más"
    }
  },

  // ==================== ONBOARDING (Tutorial inicial) ====================
  onboarding: {
    welcome: {
      title: "¡Bienvenido a MedConnect!",
      subtitle: "Tu salud, a un clic de distancia",
      description: "Vamos a mostrarte cómo funciona.  Es muy fácil."
    },
    steps: [
      {
        title: "Agenda tu cita fácilmente",
        description: "Elige el médico, día y hora que prefieras.  Sin filas, sin esperas.",
        icon: "calendar"
      },
      {
        title: "Consulta por videollamada",
        description: "Habla con tu médico cara a cara desde tu casa. Como si estuvieras en el consultorio.",
        icon: "video"
      },
      {
        title: "Tu historial siempre contigo",
        description: "Guarda tus recetas y documentos médicos de forma segura.  Accede cuando quieras.",
        icon: "folder"
      }
    ],
    skipButton: "Omitir tutorial",
    startButton: "¡Comenzar ahora!",
    progress: "Paso {current} de {total}"
  },

  // ==================== FORMULARIO DE REGISTRO ====================
  register: {
    title: "Crea tu cuenta",
    subtitle: "Es gratis y solo toma 2 minutos",
    
    fields: {
      name: {
        label: "¿Cómo te llamas?",
        placeholder: "Escribe tu nombre completo",
        hint: "Usaremos tu nombre para identificarte en las citas",
        error: "Por favor, escribe tu nombre para continuar"
      },
      email: {
        label: "Correo electrónico",
        placeholder: "ejemplo@correo.com",
        hint: "Aquí recibirás recordatorios de tus citas",
        error: "Revisa que tu correo esté bien escrito"
      },
      phone: {
        label: "Número de teléfono",
        placeholder: "10 dígitos, ejemplo: 5512345678",
        hint: "Por si el médico necesita contactarte",
        error: "Escribe un número de teléfono válido de 10 dígitos"
      },
      birthdate: {
        label: "Fecha de nacimiento",
        placeholder: "DD/MM/AAAA",
        hint: "Esto ayuda al médico a conocerte mejor",
        error: "Selecciona tu fecha de nacimiento"
      },
      password: {
        label: "Crea una contraseña",
        placeholder: "Mínimo 8 caracteres",
        hint: "Usa letras y números para mayor seguridad",
        error: "Tu contraseña debe tener al menos 8 caracteres"
      },
      confirmPassword: {
        label: "Confirma tu contraseña",
        placeholder: "Escríbela de nuevo",
        hint: "Asegúrate de que coincida con la anterior",
        error: "Las contraseñas no coinciden.  Revisa y vuelve a intentar"
      }
    },
    
    terms: "Al crear tu cuenta, aceptas nuestros términos de uso y política de privacidad",
    hasAccount: "¿Ya tienes cuenta?",
    loginLink: "Inicia sesión aquí"
  },

  // ==================== FORMULARIO DE LOGIN ====================
  login: {
    title: "¡Hola de nuevo!",
    subtitle: "Ingresa tus datos para continuar",
    
    fields: {
      email: {
        label: "Correo electrónico",
        placeholder: "ejemplo@correo.com",
        error: "Revisa que tu correo esté bien escrito"
      },
      password: {
        label: "Contraseña",
        placeholder: "Escribe tu contraseña",
        error: "La contraseña es incorrecta.  ¿La olvidaste?"
      }
    },
    
    forgotPassword: "¿Olvidaste tu contraseña?",
    rememberMe: "Mantener mi sesión abierta",
    noAccount: "¿No tienes cuenta?",
    registerLink: "Regístrate gratis"
  },

  // ==================== PÁGINA DE INICIO ====================
  home: {
    greeting: "¡Hola, {name}!",
    subtitle: "¿Cómo te sientes hoy? ",
    
    quickActions: {
      title: "¿Qué deseas hacer?",
      schedule: {
        title: "Agendar cita",
        description: "Elige médico, día y hora"
      },
      history: {
        title: "Ver historial",
        description: "Consultas y recetas anteriores"
      },
      documents: {
        title: "Mis documentos",
        description: "Sube estudios y recetas"
      }
    },
    
    nextAppointment: {
      title: "Tu próxima cita",
      noAppointments: "No tienes citas programadas",
      scheduleNow: "Agenda una cita ahora"
    },
    
    emergency: {
      title: "¿Es una emergencia?",
      description: "Si tienes una emergencia médica grave, llama al 911",
      button: "Ver números de emergencia"
    }
  },

  // ==================== AGENDAR CITA ====================
  appointment: {
    title: "Agenda tu cita",
    subtitle: "Solo 3 pasos sencillos",
    
    steps: {
      specialty: "Tipo de médico",
      datetime: "Día y hora",
      confirm: "Confirmar"
    },
    
    specialty: {
      title: "¿Qué tipo de médico necesitas?",
      subtitle: "Elige la especialidad que mejor se ajuste a tu necesidad",
      options: [
        { id: "general", name: "Médico general", description: "Para consultas generales de salud" },
        { id: "pediatrics", name: "Pediatra", description: "Especialista en niños" },
        { id: "gynecology", name: "Ginecología", description: "Salud de la mujer" },
        { id: "dermatology", name: "Dermatología", description: "Problemas de la piel" },
        { id: "psychology", name: "Psicología", description: "Salud mental y emocional" },
        { id: "nutrition", name: "Nutrición", description: "Alimentación y dieta" }
      ]
    },
    
    datetime: {
      title: "¿Cuándo te gustaría tu cita?",
      dateLabel: "Elige el día",
      timeLabel: "Elige la hora",
      availableSlots: "Horarios disponibles",
      noSlots: "No hay horarios disponibles este día.  Prueba con otra fecha.",
      hint: "Las citas duran aproximadamente 30 minutos"
    },
    
    reason: {
      label: "¿Por qué motivo consultas?",
      placeholder: "Cuéntanos brevemente cómo te sientes o qué síntomas tienes",
      hint: "Esto ayuda al médico a prepararse para tu consulta",
      examples: "Ejemplos: dolor de cabeza, revisión general, seguimiento de tratamiento"
    },
    
    confirmation: {
      title: "¡Tu cita está lista!",
      subtitle: "Revisa los detalles antes de confirmar",
      doctor: "Médico",
      specialty: "Especialidad",
      date: "Fecha",
      time: "Hora",
      duration: "Duración estimada",
      confirmButton: "Confirmar mi cita",
      editButton: "Cambiar algo"
    }
  },

  // ==================== CITA CONFIRMADA ====================
  appointmentConfirmed: {
    title: "¡Listo!  Tu cita está agendada",
    subtitle: "Te enviamos un correo con los detalles",
    
    details: {
      title: "Detalles de tu cita",
      addToCalendar: "Agregar a mi calendario"
    },
    
    reminders: {
      title: "Te recordaremos tu cita",
      items: [
        "Un día antes por correo electrónico",
        "Una hora antes por notificación",
        "10 minutos antes con link para entrar"
      ]
    },
    
    nextSteps: {
      title: "¿Qué sigue?",
      items: [
        "Revisa tu correo para ver la confirmación",
        "Prepara tus preguntas para el médico",
        "Busca un lugar tranquilo para tu consulta",
        "Revisa que tu cámara y micrófono funcionen"
      ]
    },
    
    buttons: {
      viewAppointments: "Ver mis citas",
      backToHome: "Volver al inicio"
    }
  },

  // ==================== SALA DE ESPERA ====================
  waitingRoom: {
    title: "Sala de espera",
    subtitle: "Tu médico se conectará pronto",
    
    status: {
      waiting: "Esperando al médico.. .",
      connecting: "El médico se está conectando...",
      ready: "¡El médico está listo!"
    },
    
    preparation: {
      title: "Mientras esperas, revisa que todo esté listo:",
      items: [
        { id: "camera", text: "Tu cámara funciona correctamente", icon: "camera" },
        { id: "mic", text: "Tu micrófono está activo", icon: "mic" },
        { id: "connection", text: "Tienes buena conexión a internet", icon: "wifi" },
        { id: "quiet", text: "Estás en un lugar tranquilo", icon: "volume" }
      ]
    },
    
    testButtons: {
      camera: "Probar cámara",
      mic: "Probar micrófono"
    },
    
    tips: {
      title: "Consejos para tu consulta",
      items: [
        "Ten a la mano tus medicamentos actuales",
        "Prepara una lista con tus síntomas",
        "Anota las preguntas que quieras hacer"
      ]
    },
    
    cancel: {
      button: "Cancelar cita",
      warning: "Si cancelas ahora, perderás tu turno"
    }
  },

  // ==================== VIDEOLLAMADA ====================
  videoCall: {
    controls: {
      mute: "Silenciar",
      unmute: "Activar micrófono",
      cameraOn: "Encender cámara",
      cameraOff: "Apagar cámara",
      endCall: "Terminar consulta",
      chat: "Abrir chat",
      fullscreen: "Pantalla completa",
      settings: "Configuración"
    },
    
    status: {
      connected: "Conectado con Dr. {name}",
      reconnecting: "Reconectando...",
      poorConnection: "Conexión inestable"
    },
    
    endCall: {
      title: "¿Terminar la consulta? ",
      message: "¿Estás seguro de que deseas terminar la videollamada?",
      confirm: "Sí, terminar",
      cancel: "Continuar consulta"
    },
    
    chat: {
      placeholder: "Escribe un mensaje...",
      send: "Enviar"
    },
    
    // Textos de accesibilidad
    aria: {
      localVideo: "Tu cámara",
      remoteVideo: "Video del médico",
      muteButton: "Silenciar o activar tu micrófono",
      cameraButton: "Encender o apagar tu cámara",
      endCallButton: "Terminar la videollamada"
    }
  },

  // ==================== POST-CONSULTA ====================
  postConsultation: {
    title: "¡Consulta finalizada!",
    subtitle: "Gracias por usar MedConnect",
    
    summary: {
      title: "Resumen de tu consulta",
      duration: "Duración",
      doctor: "Médico"
    },
    
    feedback: {
      title: "¿Cómo estuvo tu experiencia?",
      subtitle: "Tu opinión nos ayuda a mejorar",
      ratings: ["Muy mala", "Mala", "Regular", "Buena", "Excelente"],
      commentPlaceholder: "Cuéntanos más sobre tu experiencia (opcional)",
      submit: "Enviar opinión",
      skip: "Omitir"
    },
    
    nextSteps: {
      title: "¿Qué sigue?",
      prescription: "Ver receta médica",
      schedule: "Agendar siguiente cita",
      documents: "Subir documentos"
    }
  },

  // ==================== HISTORIAL MÉDICO ====================
  history: {
    title: "Mi historial médico",
    subtitle: "Todas tus consultas y documentos en un solo lugar",
    
    tabs: {
      appointments: "Consultas",
      prescriptions: "Recetas",
      documents: "Documentos"
    },
    
    filters: {
      all: "Todas",
      lastMonth: "Último mes",
      lastYear: "Último año"
    },
    
    empty: {
      appointments: {
        title: "Aún no tienes consultas",
        description: "Cuando tengas tu primera cita, aparecerá aquí",
        action: "Agendar mi primera cita"
      },
      prescriptions: {
        title: "No hay recetas todavía",
        description: "Las recetas de tus consultas aparecerán aquí",
        action: "Ver mis consultas"
      },
      documents: {
        title: "No has subido documentos",
        description: "Sube estudios médicos para compartir con tu doctor",
        action: "Subir mi primer documento"
      }
    },
    
    appointmentCard: {
      viewDetails: "Ver detalles",
      viewPrescription: "Ver receta",
      scheduleFollowup: "Agendar seguimiento"
    }
  },

  // ==================== SUBIR DOCUMENTOS ====================
  documents: {
    upload: {
      title: "Subir documento",
      subtitle: "Comparte estudios o recetas con tu médico",
      
      dropzone: {
        title: "Arrastra tu archivo aquí",
        or: "o",
        button: "Buscar en mi dispositivo",
        formats: "Formatos aceptados: PDF, JPG, PNG",
        maxSize: "Tamaño máximo: 10 MB"
      },
      
      form: {
        nameLabel: "Nombre del documento",
        namePlaceholder: "Ejemplo: Análisis de sangre",
        typeLabel: "Tipo de documento",
        typeOptions: [
          { id: "lab", name: "Estudios de laboratorio" },
          { id: "imaging", name: "Rayos X o ultrasonido" },
          { id: "prescription", name: "Receta médica" },
          { id: "other", name: "Otro" }
        ],
        dateLabel: "Fecha del estudio",
        notesLabel: "Notas adicionales (opcional)",
        notesPlaceholder: "Algo que quieras que el médico sepa"
      }
    }
  },

  // ==================== MENSAJES DE ERROR (Tono empático) ====================
  errors: {
    // Errores generales
    general: {
      title: "Algo salió mal",
      message: "No te preocupes, no es tu culpa.  Por favor, intenta de nuevo.",
      retry: "Intentar de nuevo"
    },
    
    connection: {
      title: "Sin conexión a internet",
      message: "Parece que no hay conexión. Revisa tu red y vuelve a intentar.",
      retry: "Volver a conectar"
    },
    
    // Errores de formulario
    form: {
      required: "Este campo es necesario para continuar",
      emailInvalid: "Revisa que tu correo esté bien escrito (ejemplo: tu@correo.com)",
      emailExists: "Este correo ya está registrado.  ¿Quieres iniciar sesión?",
      passwordShort: "Tu contraseña necesita al menos 8 caracteres",
      passwordMismatch: "Las contraseñas no coinciden. Revisa y vuelve a intentar",
      phoneInvalid: "Escribe un número de teléfono válido de 10 dígitos",
      dateInvalid: "Esta fecha no es válida",
      loginFailed: "El correo o contraseña son incorrectos. ¿Olvidaste tu contraseña?"
    },
    
    // Errores de citas
    appointment: {
      notAvailable: "Este horario ya no está disponible.  ¿Probamos con otro? ",
      pastDate: "Esta fecha ya pasó. Por favor, elige una fecha futura",
      tooSoon: "Necesitamos al menos 2 horas de anticipación para preparar tu cita",
      limitReached: "Ya tienes una cita agendada ese día",
      cancelled: "No pudimos cancelar la cita.  Intenta de nuevo o contáctanos"
    },
    
    // Errores de videollamada
    videoCall: {
      cameraNotFound: "No encontramos tu cámara.  Revisa que esté conectada y permite el acceso",
      cameraInUse: "Tu cámara está siendo usada por otra aplicación.  Ciérrala e intenta de nuevo",
      micNotFound: "No encontramos tu micrófono.  Revisa que esté conectado",
      permissionDenied: "Necesitamos acceso a tu cámara y micrófono para la consulta",
      connectionLost: "Se perdió la conexión. Intentando reconectar.. .",
      connectionFailed: "No pudimos conectar la llamada. Revisa tu internet e intenta de nuevo",
      doctorDisconnected: "El médico se desconectó.  Espera un momento mientras regresa"
    },
    
    // Errores de documentos
    documents: {
      tooLarge: "Este archivo es muy grande.  El tamaño máximo es 10 MB",
      invalidFormat: "Este tipo de archivo no es compatible.  Usa PDF, JPG o PNG",
      uploadFailed: "No pudimos subir el archivo. Por favor, intenta de nuevo",
      downloadFailed: "No pudimos descargar el archivo. Intenta más tarde"
    }
  },

  // ==================== MENSAJES DE ÉXITO ====================
  success: {
    login: "¡Bienvenido de nuevo!  Te extrañamos",
    register: "¡Tu cuenta está lista!  Bienvenido a MedConnect",
    logout: "Sesión cerrada correctamente.  ¡Hasta pronto!",
    
    appointment: {
      created: "¡Excelente! Tu cita ha sido agendada",
      cancelled: "Tu cita ha sido cancelada",
      rescheduled: "Tu cita ha sido reprogramada correctamente"
    },
    
    profile: {
      updated: "Tus datos se guardaron correctamente",
      passwordChanged: "Tu contraseña se actualizó correctamente"
    },
    
    document: {
      uploaded: "Documento subido correctamente",
      deleted: "Documento eliminado"
    }
  },

  // ==================== ESTADOS VACÍOS ====================
  emptyStates: {
    noResults: {
      title: "No encontramos resultados",
      description: "Intenta con otros filtros o palabras"
    },
    noNotifications: {
      title: "No tienes notificaciones",
      description: "Aquí aparecerán tus recordatorios y avisos"
    }
  },

  // ==================== ACCESIBILIDAD ====================
  accessibility: {
    // Alternativas textuales para iconos
    icons: {
      calendar: "Calendario",
      clock: "Hora",
      video: "Videollamada",
      phone: "Teléfono",
      email: "Correo electrónico",
      user: "Usuario",
      doctor: "Médico",
      document: "Documento",
      upload: "Subir archivo",
      download: "Descargar",
      edit: "Editar",
      delete: "Eliminar",
      close: "Cerrar",
      menu: "Menú",
      search: "Buscar",
      filter: "Filtrar",
      check: "Completado",
      warning: "Advertencia",
      error: "Error",
      info: "Información",
      camera: "Cámara",
      mic: "Micrófono",
      speaker: "Altavoz"
    },
    
    // Anuncios para lectores de pantalla
    announcements: {
      loading: "Cargando, por favor espera",
      loaded: "Contenido cargado",
      formError: "Hay errores en el formulario.  Revisa los campos marcados",
      formSuccess: "Formulario enviado correctamente",
      navigationOpen: "Menú de navegación abierto",
      navigationClosed: "Menú de navegación cerrado"
    }
  },

  // ==================== FOOTER ====================
  footer: {
    copyright: "© 2024 MedConnect. Todos los derechos reservados.",
    links: {
      terms: "Términos de uso",
      privacy: "Privacidad",
      help: "Centro de ayuda",
      contact: "Contacto"
    }
  }
};

export default uxContent;