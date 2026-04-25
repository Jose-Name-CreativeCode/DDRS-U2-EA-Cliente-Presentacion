const STORAGE_KEY = "sghi-demo-data";

const baseData = {
  patients: [
    {
      id: "P-001",
      expedienteId: "EXP-2458",
      name: "María López Hernández",
      age: 46,
      sex: "Femenino",
      bloodType: "O+",
      birthDate: "1980-08-15",
      phone: "555-248-3690",
      email: "maria.lopez@example.com",
      address: "Av. Salud 124, Col. Centro, Ciudad de México",
      familyHistory: "Hipertensión arterial en línea materna.",
      personalHistory: "Control médico periódico y dieta supervisada.",
      allergies: "Ninguna registrada",
      chronicDiseases: "Hipertensión",
      generalNotes: "Paciente en seguimiento activo con buena adherencia al tratamiento.",
      recordStatus: "activo",
      clinicalFollowUp: {
        consultDate: "24/04/2026",
        doctor: "Dr. Carlos Ramírez",
        diagnosis: "Hipertensión controlada",
        evolution: "Paciente estable, con signos vitales en rangos adecuados y apego al tratamiento.",
        observations: "Continuar control mensual y mantener dieta baja en sodio.",
        nextAppointment: "30/05/2026"
      },
      consultHistory: [
        {
          date: "24/04/2026",
          doctor: "Dr. Carlos Ramírez",
          diagnosis: "Hipertensión controlada",
          status: "Atendida"
        },
        {
          date: "20/03/2026",
          doctor: "Dra. Elena Soto",
          diagnosis: "Seguimiento de presión arterial",
          status: "Atendida"
        },
        {
          date: "18/02/2026",
          doctor: "Dr. Carlos Ramírez",
          diagnosis: "Evaluación general",
          status: "Atendida"
        }
      ],
      treatment: {
        id: "T-875",
        consultType: "Seguimiento",
        medication: "Losartán 50 mg",
        dose: "1 tableta",
        frequency: "Cada 24 horas",
        duration: "6 meses",
        startDate: "15/01/2026",
        endDate: "15/07/2026",
        instructions: "Tomar después del desayuno y mantener control mensual de presión arterial.",
        status: "Activo",
        doctor: "Dr. Carlos Ramírez",
        history: [
          {
            id: "T-875",
            medication: "Losartán 50 mg",
            period: "Ene 2026 - Jul 2026",
            status: "Activo"
          },
          {
            id: "T-744",
            medication: "Enalapril 10 mg",
            period: "Sep 2025 - Dic 2025",
            status: "Finalizado"
          },
          {
            id: "T-612",
            medication: "Amlodipino 5 mg",
            period: "May 2025 - Ago 2025",
            status: "Suspendido"
          }
        ]
      }
    },
    {
      id: "P-002",
      expedienteId: "EXP-3176",
      name: "José Martínez Silva",
      age: 58,
      sex: "Masculino",
      bloodType: "A+",
      birthDate: "1967-02-21",
      phone: "555-762-1184",
      email: "jose.martinez@example.com",
      address: "Calle Bienestar 58, Col. San Rafael, Ciudad de México",
      familyHistory: "Diabetes mellitus tipo 2 en padre y hermano mayor.",
      personalHistory: "Control metabólico irregular y seguimiento en medicina interna.",
      allergies: "Penicilina",
      chronicDiseases: "Diabetes tipo 2",
      generalNotes: "Paciente con apego parcial a dieta y monitoreo de glucosa.",
      recordStatus: "activo",
      clinicalFollowUp: {
        consultDate: "19/04/2026",
        doctor: "Dra. Ana Torres",
        diagnosis: "Diabetes mellitus tipo 2 en control",
        evolution: "Glucosa en ayuno con ligera mejoría respecto a consulta previa.",
        observations: "Se recomienda reforzar actividad física y control nutricional.",
        nextAppointment: "21/05/2026"
      },
      consultHistory: [
        {
          date: "19/04/2026",
          doctor: "Dra. Ana Torres",
          diagnosis: "Diabetes mellitus tipo 2 en control",
          status: "Atendida"
        },
        {
          date: "12/03/2026",
          doctor: "Dr. Carlos Ramírez",
          diagnosis: "Ajuste de tratamiento hipoglucemiante",
          status: "Atendida"
        },
        {
          date: "10/02/2026",
          doctor: "Dra. Ana Torres",
          diagnosis: "Valoración de laboratorio",
          status: "Atendida"
        }
      ],
      treatment: {
        id: "T-932",
        consultType: "Seguimiento",
        medication: "Metformina 850 mg",
        dose: "1 tableta",
        frequency: "Cada 12 horas",
        duration: "8 meses",
        startDate: "10/01/2026",
        endDate: "10/09/2026",
        instructions: "Tomar con alimentos y registrar glucosa capilar tres veces por semana.",
        status: "Activo",
        doctor: "Dra. Ana Torres",
        history: [
          {
            id: "T-932",
            medication: "Metformina 850 mg",
            period: "Ene 2026 - Sep 2026",
            status: "Activo"
          },
          {
            id: "T-811",
            medication: "Glibenclamida 5 mg",
            period: "Ago 2025 - Dic 2025",
            status: "Finalizado"
          },
          {
            id: "T-690",
            medication: "Insulina NPH",
            period: "Mar 2025 - Jul 2025",
            status: "Suspendido"
          }
        ]
      }
    },
    {
      id: "P-003",
      expedienteId: "EXP-4089",
      name: "Laura Gómez Navarro",
      age: 34,
      sex: "Femenino",
      bloodType: "B-",
      birthDate: "1991-11-03",
      phone: "555-391-4407",
      email: "laura.gomez@example.com",
      address: "Av. Primavera 233, Col. Del Valle, Ciudad de México",
      familyHistory: "Asma bronquial en madre.",
      personalHistory: "Antecedente de crisis asmáticas estacionales desde la adolescencia.",
      allergies: "Ácaros y polvo",
      chronicDiseases: "Asma",
      generalNotes: "Paciente estable, con uso adecuado de inhalador de rescate.",
      recordStatus: "activo",
      clinicalFollowUp: {
        consultDate: "22/04/2026",
        doctor: "Dr. Ricardo Peña",
        diagnosis: "Asma persistente leve controlada",
        evolution: "Sin crisis recientes, buena respuesta al tratamiento de mantenimiento.",
        observations: "Evitar exposición a desencadenantes ambientales y continuar vigilancia.",
        nextAppointment: "18/06/2026"
      },
      consultHistory: [
        {
          date: "22/04/2026",
          doctor: "Dr. Ricardo Peña",
          diagnosis: "Asma persistente leve controlada",
          status: "Atendida"
        },
        {
          date: "14/03/2026",
          doctor: "Dra. Elena Soto",
          diagnosis: "Revisión respiratoria general",
          status: "Atendida"
        },
        {
          date: "09/01/2026",
          doctor: "Dr. Ricardo Peña",
          diagnosis: "Ajuste de inhalador preventivo",
          status: "Atendida"
        }
      ],
      treatment: {
        id: "T-104",
        consultType: "Seguimiento",
        medication: "Budesonida inhalada 200 mcg",
        dose: "2 inhalaciones",
        frequency: "Cada 12 horas",
        duration: "4 meses",
        startDate: "05/03/2026",
        endDate: "05/07/2026",
        instructions: "Usar inhalador por la mañana y noche; enjuagar boca después de cada aplicación.",
        status: "Activo",
        doctor: "Dr. Ricardo Peña",
        history: [
          {
            id: "T-104",
            medication: "Budesonida inhalada 200 mcg",
            period: "Mar 2026 - Jul 2026",
            status: "Activo"
          },
          {
            id: "T-088",
            medication: "Salbutamol inhalado",
            period: "Nov 2025 - Feb 2026",
            status: "Finalizado"
          },
          {
            id: "T-051",
            medication: "Montelukast 10 mg",
            period: "Jul 2025 - Oct 2025",
            status: "Suspendido"
          }
        ]
      }
    }
  ]
};

// Resalta la opcion activa y precarga la vista con datos persistentes.
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = document.body.dataset.page;
  const pageMap = {
    inicio: "index.html",
    seguimiento: "seguimiento-clinico.html",
    expediente: "modificar-expediente.html",
    tratamiento: "consultar-tratamiento.html"
  };

  document.querySelectorAll(".menu__link").forEach((link) => {
    if (link.getAttribute("href") === pageMap[currentPage]) {
      link.classList.add("is-active");
    }
  });

  inicializarAplicacion(currentPage);
});

function obtenerDatos() {
  const storedData = localStorage.getItem(STORAGE_KEY);

  if (!storedData) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(baseData));
    return JSON.parse(JSON.stringify(baseData));
  }

  const parsedData = JSON.parse(storedData);
  const storedPatients = Array.isArray(parsedData.patients) ? parsedData.patients : [];

  // Conserva los cambios guardados y agrega pacientes base que aun no existan.
  const mergedPatients = [...storedPatients];

  baseData.patients.forEach((basePatient) => {
    const alreadyExists = storedPatients.some((storedPatient) => storedPatient.id === basePatient.id);

    if (!alreadyExists) {
      mergedPatients.push(JSON.parse(JSON.stringify(basePatient)));
    }
  });

  const mergedData = {
    ...parsedData,
    patients: mergedPatients
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(mergedData));
  return mergedData;
}

function guardarDatos(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function calcularEdad(birthDate) {
  const today = new Date();
  const birth = new Date(`${birthDate}T00:00:00`);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }

  return age;
}

function inicializarAplicacion(page) {
  const data = obtenerDatos();
  const patient = data.patients[0];

  if (!patient) {
    return;
  }

  if (page === "seguimiento") {
    renderizarPaciente(patient);
  }

  if (page === "tratamiento") {
    renderizarTratamiento(patient);
  }

  if (page === "expediente") {
    cargarExpediente(patient);
  }
}

// Muestra mensajes visuales reutilizables para confirmacion o advertencias.
function mostrarAlerta(id, mensaje, tipo) {
  const alerta = document.getElementById(id);

  if (!alerta) {
    return;
  }

  alerta.textContent = mensaje;
  alerta.className = `alert is-visible alert--${tipo}`;
}

function setText(id, value) {
  const element = document.getElementById(id);

  if (element) {
    element.textContent = value;
  }
}

function setValue(id, value) {
  const element = document.getElementById(id);

  if (element) {
    element.value = value;
  }
}

function buscarPacientePorTermino(searchTerm) {
  const normalizedTerm = searchTerm.trim().toLowerCase();
  const data = obtenerDatos();

  return data.patients.find((patient) =>
    patient.id.toLowerCase() === normalizedTerm ||
    patient.name.toLowerCase().includes(normalizedTerm)
  );
}

function buscarPacientePorTratamiento(searchTerm) {
  const normalizedTerm = searchTerm.trim().toLowerCase();
  const data = obtenerDatos();

  return data.patients.find((patient) =>
    patient.id.toLowerCase() === normalizedTerm ||
    patient.treatment.id.toLowerCase() === normalizedTerm
  );
}

function buscarExpedientePorTermino(searchTerm) {
  const normalizedTerm = searchTerm.trim().toLowerCase();
  const data = obtenerDatos();

  return data.patients.find((patient) =>
    patient.expedienteId.toLowerCase() === normalizedTerm ||
    patient.id.toLowerCase() === normalizedTerm ||
    patient.name.toLowerCase().includes(normalizedTerm)
  );
}

function renderizarPaciente(patient) {
  setText("patientId", patient.id);
  setText("patientName", patient.name);
  setText("patientAge", `${patient.age} años`);
  setText("patientSex", patient.sex);
  setText("patientBloodType", patient.bloodType);
  setText("followupDate", patient.clinicalFollowUp.consultDate);
  setText("followupDoctor", patient.clinicalFollowUp.doctor);
  setText("followupDiagnosis", patient.clinicalFollowUp.diagnosis);
  setText("followupEvolution", patient.clinicalFollowUp.evolution);
  setText("followupObservations", patient.clinicalFollowUp.observations);
  setText("followupNextAppointment", patient.clinicalFollowUp.nextAppointment);

  const recordStatusLabel = document.getElementById("recordStatusLabel");

  if (recordStatusLabel) {
    const statusText = patient.recordStatus === "activo" ? "Activo" : "Inactivo";
    recordStatusLabel.textContent = statusText;
    recordStatusLabel.className = `status ${patient.recordStatus === "activo" ? "status--success" : ""}`.trim();
  }

  const historyBody = document.getElementById("consultHistoryBody");

  if (historyBody) {
    historyBody.innerHTML = patient.consultHistory.map((entry) => `
      <tr>
        <td>${entry.date}</td>
        <td>${entry.doctor}</td>
        <td>${entry.diagnosis}</td>
        <td>${entry.status}</td>
      </tr>
    `).join("");
  }
}

function renderizarTratamiento(patient) {
  setText("treatmentPatientId", patient.id);
  setText("treatmentPatientName", patient.name);
  setText("treatmentPatientAge", `${patient.age} años`);
  setText("treatmentId", patient.treatment.id);
  setText("medicationName", patient.treatment.medication);
  setText("treatmentDose", patient.treatment.dose);
  setText("treatmentFrequency", patient.treatment.frequency);
  setText("treatmentDuration", patient.treatment.duration);
  setText("treatmentStartDate", patient.treatment.startDate);
  setText("treatmentEndDate", patient.treatment.endDate);
  setText("treatmentInstructions", patient.treatment.instructions);
  setText("treatmentDoctor", patient.treatment.doctor);
  setValue("consultType", patient.treatment.consultType);
  setValue("treatmentStatus", patient.treatment.status);

  const historyBody = document.getElementById("treatmentHistoryBody");

  if (historyBody) {
    historyBody.innerHTML = patient.treatment.history.map((entry) => `
      <tr>
        <td>${entry.id}</td>
        <td>${entry.medication}</td>
        <td>${entry.period}</td>
        <td>${entry.status}</td>
      </tr>
    `).join("");
  }
}

function cargarExpediente(patient) {
  setValue("expedienteId", patient.expedienteId);
  setValue("patientRecordId", patient.id);
  setValue("fullName", patient.name);
  setValue("birthDate", patient.birthDate);
  setValue("phone", patient.phone);
  setValue("email", patient.email);
  setValue("address", patient.address);
  setValue("familyHistory", patient.familyHistory);
  setValue("personalHistory", patient.personalHistory);
  setValue("allergies", patient.allergies);
  setValue("chronicDiseases", patient.chronicDiseases);
  setValue("generalNotes", patient.generalNotes);
  setValue("recordStatus", patient.recordStatus);
}

// Valida que los campos principales del formulario no esten vacios.
function validarCamposPrincipales() {
  const requiredIds = ["expedienteId", "patientRecordId", "fullName", "birthDate", "phone", "email", "recordStatus"];

  return requiredIds.every((fieldId) => {
    const field = document.getElementById(fieldId);
    return field && field.value.trim() !== "";
  });
}

// Simula el guardado del expediente y muestra confirmacion visual.
function guardarCambios() {
  if (!validarCamposPrincipales()) {
    mostrarAlerta("saveMessage", "Completa los campos principales antes de guardar.", "warning");
    return;
  }

  const data = obtenerDatos();
  const patient = data.patients[0];

  patient.expedienteId = document.getElementById("expedienteId").value.trim();
  patient.id = document.getElementById("patientRecordId").value.trim();
  patient.name = document.getElementById("fullName").value.trim();
  patient.birthDate = document.getElementById("birthDate").value;
  patient.age = calcularEdad(patient.birthDate);
  patient.phone = document.getElementById("phone").value.trim();
  patient.email = document.getElementById("email").value.trim();
  patient.address = document.getElementById("address").value.trim();
  patient.familyHistory = document.getElementById("familyHistory").value.trim();
  patient.personalHistory = document.getElementById("personalHistory").value.trim();
  patient.allergies = document.getElementById("allergies").value.trim();
  patient.chronicDiseases = document.getElementById("chronicDiseases").value.trim();
  patient.generalNotes = document.getElementById("generalNotes").value.trim();
  patient.recordStatus = document.getElementById("recordStatus").value;
  patient.treatment.history[0].status = patient.treatment.status;

  guardarDatos(data);
  mostrarAlerta("saveMessage", "Expediente actualizado correctamente.", "success");
}

// Limpia un formulario especifico y oculta el mensaje asociado si existe.
function limpiarFormulario(formId) {
  const form = document.getElementById(formId);

  if (!form) {
    return;
  }

  form.reset();
  const saveMessage = document.getElementById("saveMessage");

  if (saveMessage) {
    saveMessage.className = "alert";
    saveMessage.textContent = "";
  }
}

function cancelarEdicion() {
  const data = obtenerDatos();
  const patient = data.patients[0];

  if (!patient) {
    return;
  }

  cargarExpediente(patient);
  mostrarAlerta("saveMessage", "Se restauraron los datos del último expediente guardado.", "warning");
}

function buscarExpediente(event) {
  if (event) {
    event.preventDefault();
  }

  const input = document.getElementById("recordSearch");

  if (!input || input.value.trim() === "") {
    mostrarAlerta("saveMessage", "Ingresa el ID del expediente, ID del paciente o nombre para buscar.", "warning");
    return;
  }

  const patient = buscarExpedientePorTermino(input.value);

  if (!patient) {
    mostrarAlerta("saveMessage", "No se encontró un expediente con ese criterio de búsqueda.", "warning");
    return;
  }

  cargarExpediente(patient);
  mostrarAlerta("saveMessage", `Expediente cargado: ${patient.expedienteId} de ${patient.name}.`, "success");
}

// Simula la busqueda de un paciente y actualiza el mensaje informativo.
function buscarPaciente(event) {
  if (event) {
    event.preventDefault();
  }

  const input = document.getElementById("patientSearch");

  if (!input || input.value.trim() === "") {
    mostrarAlerta("patientAlert", "Ingresa el ID del paciente o un nombre para realizar la búsqueda.", "warning");
    return;
  }

  const patient = buscarPacientePorTermino(input.value);

  if (!patient) {
    mostrarAlerta("patientAlert", "No se encontró ningún paciente con ese criterio de búsqueda.", "warning");
    return;
  }

  renderizarPaciente(patient);
  mostrarAlerta("patientAlert", `Paciente encontrado: ${patient.name}.`, "success");
}

function verDetallePaciente() {
  const patientName = document.getElementById("patientName")?.textContent || "Paciente";
  const diagnosis = document.getElementById("followupDiagnosis")?.textContent || "Sin diagnóstico";
  const nextAppointment = document.getElementById("followupNextAppointment")?.textContent || "Sin cita";

  mostrarAlerta(
    "patientAlert",
    `${patientName} presenta diagnóstico de ${diagnosis}. Próxima cita programada para ${nextAppointment}.`,
    "success"
  );

  document.getElementById("patientAlert")?.scrollIntoView({ behavior: "smooth", block: "center" });
}

// Simula la busqueda de un tratamiento asociado a un paciente.
function buscarTratamiento(event) {
  if (event) {
    event.preventDefault();
  }

  const input = document.getElementById("treatmentSearch");

  if (!input || input.value.trim() === "") {
    mostrarAlerta("treatmentAlert", "Ingresa el ID del paciente o el ID del tratamiento para buscar.", "warning");
    return;
  }

  const patient = buscarPacientePorTratamiento(input.value);

  if (!patient) {
    mostrarAlerta("treatmentAlert", "No se encontró un tratamiento asociado al criterio capturado.", "warning");
    return;
  }

  renderizarTratamiento(patient);
  mostrarAlerta("treatmentAlert", `Tratamiento activo localizado para ${patient.name}.`, "success");
}

// Abre el cuadro de impresion del navegador para las indicaciones medicas.
function imprimirIndicaciones() {
  window.print();
}
