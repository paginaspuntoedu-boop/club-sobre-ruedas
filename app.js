// Offline safeguard if Lucide CDN is unavailable on tablet without internet
if (typeof window.lucide === "undefined") {
    window.lucide = { createIcons: function() {} };
}

// =========================================================================
// MOCK INITIAL DATA
// =========================================================================
const MOCK_DEPORTISTAS = [
    {
        id: "1692120000000",
        nombre: "Sofía",
        apellidos: "Rodríguez Bernal",
        tipoIdentificacion: "TI",
        numeroIdentificacion: "1098765432",
        fechaNacimiento: "2010-04-12",
        eps: "Sura",
        fechaIngreso: "2024-02-15",
        fechaRetiro: "",
        categoria: "Profesional",
        sede: "Sede Principal Centenarios",
        direccion: "Calle 14 # 12-45, Armenia",
        estado: "activo",
        acudienteNombre: "María Fernanda Bernal",
        acudienteParentesco: "Madre",
        acudienteTipoId: "CC",
        acudienteNumId: "52987654",
        acudienteCelular: "3101234567",
        acudienteEmail: "m.bernal@gmail.com"
    },
    {
        id: "1692121000000",
        nombre: "Mateo Sebastián",
        apellidos: "Gómez Pérez",
        tipoIdentificacion: "RC",
        numeroIdentificacion: "1105432198",
        fechaNacimiento: "2016-08-20",
        eps: "Sanitas",
        fechaIngreso: "2025-05-10",
        fechaRetiro: "",
        categoria: "Iniciación",
        sede: "Sede Norte",
        direccion: "Carrera 19 # 8-30, Armenia",
        estado: "activo",
        acudienteNombre: "Carlos Gómez",
        acudienteParentesco: "Padre",
        acudienteTipoId: "CC",
        acudienteNumId: "14876543",
        acudienteCelular: "3159876543",
        acudienteEmail: "cgomez@hotmail.com"
    },
    {
        id: "1692122000000",
        nombre: "Valeria Valentina",
        apellidos: "Castro López",
        tipoIdentificacion: "RC",
        numeroIdentificacion: "1123456789",
        fechaNacimiento: "2018-01-15",
        eps: "Salud Total",
        fechaIngreso: "2026-01-20",
        fechaRetiro: "",
        categoria: "Escuela",
        sede: "Sede Sur",
        direccion: "Av. Bolivar # 3-12, Armenia",
        estado: "inactivo",
        acudienteNombre: "Laura López",
        acudienteParentesco: "Madre",
        acudienteTipoId: "CC",
        acudienteNumId: "63542198",
        acudienteCelular: "3204567891",
        acudienteEmail: "laura.lopez@yahoo.com"
    },
    {
        id: "1692123000000",
        nombre: "Juan Camilo",
        apellidos: "Vargas Ríos",
        tipoIdentificacion: "TI",
        numeroIdentificacion: "1087654321",
        fechaNacimiento: "2008-11-03",
        eps: "Compensar",
        fechaIngreso: "2023-11-05",
        fechaRetiro: "",
        categoria: "Transición",
        sede: "Patinódromo Municipal",
        direccion: "Barrio Granada Mz 4 C 12, Armenia",
        estado: "activo",
        acudienteNombre: "Jorge Vargas",
        acudienteParentesco: "Padre",
        acudienteTipoId: "CC",
        acudienteNumId: "94567123",
        acudienteCelular: "3007654321",
        acudienteEmail: "jorge.vargas@outlook.com"
    }
];

const MOCK_TRANSACCIONES = [
    { id: "1692130000000", fecha: "2026-08-01", descripcion: "Mensualidades Agosto (12 deportistas)", categoria: "Mensualidad", tipo: "ingreso", monto: 960000 },
    { id: "1692131000000", fecha: "2026-08-03", descripcion: "Compra de conos y vallas de entrenamiento", categoria: "Equipamiento", tipo: "egreso", monto: 185000 },
    { id: "1692132000000", fecha: "2026-08-05", descripcion: "Inscripciones al Torneo Metropolitano", categoria: "Inscripción", tipo: "egreso", monto: 350000 },
    { id: "1692133000000", fecha: "2026-08-10", descripcion: "Patrocinio Comercial - Deportes Ya", categoria: "Otros", tipo: "ingreso", monto: 500000 }
];

const MOCK_CAMPEONATOS = [
    { id: "1692140000000", nombre: "Copa Nacional de Velocidad - Bogotá", fecha: "2026-09-12", lugar: "Bogotá D.C.", categoria: "Todas", inscritos: ["1692120000000", "1692123000000"] },
    { id: "1692141000000", nombre: "Festival Infantil de Patines", fecha: "2026-10-05", lugar: "Armenia, Quindío", categoria: "Iniciación / Escuela", inscritos: ["1692121000000"] }
];

// =========================================================================
// APP STATE
// =========================================================================
let state = {
    isLoggedIn: false,
    deportistas: [],
    transacciones: [],
    campeonatos: [],
    clubLogo: "",
    deportistasSortBy: "nombre",
    deportistasSortOrder: "asc"
};

// =========================================================================
// HELPER FUNCTIONS & TOAST NOTIFICATIONS
// =========================================================================
function showToast(title, message, type = "success") {
    const container = document.getElementById("toast-container");
    if (!container) return;
    
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    const iconName = type === "success" ? "check-circle" : "alert-triangle";
    
    toast.innerHTML = `
        <div class="toast-icon">
            <i data-lucide="${iconName}"></i>
        </div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <i data-lucide="x"></i>
        </button>
    `;
    
    container.appendChild(toast);
    lucide.createIcons();
    
    setTimeout(() => toast.classList.add("show"), 10);
    
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}

function calculateAge(birthDateStr) {
    if (!birthDateStr) return 0;
    const birthDate = new Date(birthDateStr);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age > 0 ? age : 0;
}

function switchModalTab(tabId) {
    document.querySelectorAll(".modal-tabs .tab-btn").forEach(btn => {
        if (btn.getAttribute("data-tab") === tabId) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
    
    document.querySelectorAll(".modal-body .tab-content").forEach(content => {
        if (content.id === tabId) {
            content.classList.add("active");
        } else {
            content.classList.remove("active");
        }
    });

    const btnPrev = document.getElementById("btn-tab-prev");
    const btnNext = document.getElementById("btn-tab-next");
    if (btnPrev && btnNext) {
        if (tabId === "tab-deportista") {
            btnPrev.classList.add("hide");
            btnNext.classList.remove("hide");
        } else {
            btnPrev.classList.remove("hide");
            btnNext.classList.add("hide");
        }
    }

    const modalBody = document.querySelector("#modal-deportista .modal-body");
    if (modalBody) modalBody.scrollTop = 0;
}

// =========================================================================
// INITIALIZATION
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
    loadStateFromStorage();
    initApp();
    setupEventListeners();
    updateLiveDate();
    registerServiceWorker();
});

function registerServiceWorker() {
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
        navigator.serviceWorker.register("./sw.js").catch(() => {
            // Silently ignore if service worker registration is unavailable
        });
    }
}

// Load data from LocalStorage or use Mock data if empty
function loadStateFromStorage() {
    state.isLoggedIn = localStorage.getItem("skate_is_logged_in") === "true";
    
    const storedDeportistas = localStorage.getItem("skate_deportistas");
    state.deportistas = storedDeportistas ? JSON.parse(storedDeportistas) : MOCK_DEPORTISTAS;
    
    const storedTransacciones = localStorage.getItem("skate_transacciones");
    state.transacciones = storedTransacciones ? JSON.parse(storedTransacciones) : MOCK_TRANSACCIONES;
    
    const storedCampeonatos = localStorage.getItem("skate_campeonatos");
    state.campeonatos = storedCampeonatos ? JSON.parse(storedCampeonatos) : MOCK_CAMPEONATOS;
    
    state.clubLogo = localStorage.getItem("skate_club_logo") || "";
    
    // Save defaults back to storage if they weren't there
    if (!storedDeportistas) saveToStorage("deportistas");
    if (!storedTransacciones) saveToStorage("transacciones");
    if (!storedCampeonatos) saveToStorage("campeonatos");
}

function saveToStorage(key) {
    if (key === "deportistas") {
        localStorage.setItem("skate_deportistas", JSON.stringify(state.deportistas));
    } else if (key === "transacciones") {
        localStorage.setItem("skate_transacciones", JSON.stringify(state.transacciones));
    } else if (key === "campeonatos") {
        localStorage.setItem("skate_campeonatos", JSON.stringify(state.campeonatos));
    } else if (key === "logo") {
        localStorage.setItem("skate_club_logo", state.clubLogo);
    } else if (key === "login") {
        localStorage.setItem("skate_is_logged_in", state.isLoggedIn);
    }
}

// Initialize Screens based on login status
function initApp() {
    const loginScreen = document.getElementById("login-screen");
    const dashboardScreen = document.getElementById("dashboard-screen");
    
    renderLogo();
    
    if (state.isLoggedIn) {
        loginScreen.classList.remove("active");
        loginScreen.classList.add("hide");
        dashboardScreen.classList.add("active");
        dashboardScreen.classList.remove("hide");
        
        switchView("deportistas");
    } else {
        loginScreen.classList.add("active");
        loginScreen.classList.remove("hide");
        dashboardScreen.classList.remove("active");
        dashboardScreen.classList.add("hide");
    }
    
    lucide.createIcons();
}

function updateLiveDate() {
    const liveDateEl = document.getElementById("live-date");
    if (liveDateEl) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const today = new Date();
        let dateStr = today.toLocaleDateString('es-ES', options);
        dateStr = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
        liveDateEl.textContent = dateStr;
    }
}

// =========================================================================
// LOGO MANAGEMENT
// =========================================================================
function renderLogo() {
    const logoDisplay = document.getElementById("club-logo-display");
    const defaultPlaceholder = document.getElementById("default-logo-placeholder");
    const headerPreview = document.getElementById("header-logo-preview");
    const loginLogo = document.getElementById("login-logo-display");
    
    const currentLogo = state.clubLogo || "archivos/logo.png";
    
    logoDisplay.src = currentLogo;
    logoDisplay.classList.remove("hide");
    defaultPlaceholder.classList.add("hide");
    
    headerPreview.src = currentLogo;
    headerPreview.classList.remove("hide");
    
    if (loginLogo) {
        loginLogo.src = currentLogo;
        loginLogo.style.display = "block";
        const loginFallback = document.getElementById("login-logo-fallback");
        if (loginFallback) {
            loginFallback.classList.add("hide");
        }
    }
}

// =========================================================================
// SPA NAVIGATION ROUTER
// =========================================================================
function switchView(viewName) {
    document.querySelectorAll(".dashboard-view").forEach(view => {
        view.classList.remove("active");
    });
    
    document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.classList.remove("active");
    });
    
    const targetView = document.getElementById(`view-${viewName}`);
    if (targetView) {
        targetView.classList.add("active");
    }
    
    const targetBtn = document.querySelector(`.nav-btn[data-view="${viewName}"]`);
    if (targetBtn) {
        targetBtn.classList.add("active");
    }
    
    const titleEl = document.getElementById("current-view-title");
    if (titleEl) {
        titleEl.textContent = viewName.charAt(0).toUpperCase() + viewName.slice(1);
    }
    
    if (viewName === "deportistas") {
        renderDeportistas();
    } else if (viewName === "financiero") {
        renderFinanciero();
    } else if (viewName === "campeonatos") {
        renderCampeonatos();
    }
    
    lucide.createIcons();
}

// =========================================================================
// DEPORTISTAS MODULE (CRUD & STATS)
// =========================================================================
function renderDeportistas() {
    const listBody = document.getElementById("deportistas-list-body");
    const emptyState = document.getElementById("deportistas-empty-state");
    const tableElement = document.getElementById("table-deportistas");
    const searchQuery = document.getElementById("search-deportistas").value.toLowerCase().trim();
    const filterCat = document.getElementById("filter-categoria").value;
    const filterEst = document.getElementById("filter-estado").value;
    
    listBody.innerHTML = "";
    
    // Apply filters
    const filtered = state.deportistas.filter(dep => {
        const fullNombre = `${dep.nombre || ""} ${dep.apellidos || ""}`.toLowerCase();
        const matchesSearch = fullNombre.includes(searchQuery) || (dep.numeroIdentificacion && dep.numeroIdentificacion.includes(searchQuery));
        const matchesCategory = filterCat === "todos" || dep.categoria === filterCat;
        const matchesEstado = filterEst === "todos" || dep.estado === filterEst;
        return matchesSearch && matchesCategory && matchesEstado;
    });
    
    // Apply sorting
    filtered.sort((a, b) => {
        let valA = a[state.deportistasSortBy || "nombre"];
        let valB = b[state.deportistasSortBy || "nombre"];
        
        if (state.deportistasSortBy === "edad") {
            valA = a.edad || calculateAge(a.fechaNacimiento);
            valB = b.edad || calculateAge(b.fechaNacimiento);
        } else {
            valA = String(valA || "").toLowerCase();
            valB = String(valB || "").toLowerCase();
        }
        
        if (valA < valB) return state.deportistasSortOrder === "asc" ? -1 : 1;
        if (valA > valB) return state.deportistasSortOrder === "asc" ? 1 : -1;
        return 0;
    });
    
    // Update sort headers indicators visually
    const headers = document.querySelectorAll("#table-deportistas th.sortable-header");
    headers.forEach(header => {
        const sortKey = header.getAttribute("data-sort");
        const isActive = (state.deportistasSortBy || "nombre") === sortKey;
        const iconName = isActive ? (state.deportistasSortOrder === "asc" ? "chevron-up" : "chevron-down") : "chevrons-up-down";
        
        const oldIcon = header.querySelector(".sort-icon");
        if (oldIcon) {
            const newIcon = document.createElement("i");
            newIcon.setAttribute("data-lucide", iconName);
            newIcon.className = "sort-icon";
            newIcon.style.width = "14px";
            newIcon.style.height = "14px";
            newIcon.style.opacity = isActive ? "1" : "0.6";
            oldIcon.replaceWith(newIcon);
        }
        
        if (isActive) {
            header.classList.add("active-sort");
        } else {
            header.classList.remove("active-sort");
        }
    });
    
    updateDeportistasStats();
    
    if (filtered.length === 0) {
        tableElement.classList.add("hide");
        emptyState.classList.remove("hide");
        return;
    }
    
    tableElement.classList.remove("hide");
    emptyState.classList.add("hide");
    
    filtered.forEach((dep) => {
        const nombreCompleto = dep.apellidos ? `${dep.nombre} ${dep.apellidos}` : dep.nombre;
        const initials = dep.nombre ? dep.nombre.split(" ").map(n => n[0]).slice(0, 2).join("").toUpperCase() : "DP";
        const edadCalculada = dep.edad || calculateAge(dep.fechaNacimiento);
        const docInfo = dep.tipoIdentificacion && dep.numeroIdentificacion ? `${dep.tipoIdentificacion}: ${dep.numeroIdentificacion}` : `ID: ${dep.id.slice(-6)}`;
        
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>
                <div class="skater-cell">
                    <div class="skater-initials">${initials}</div>
                    <div class="skater-info">
                        <div class="skater-name">${nombreCompleto}</div>
                        <div class="skater-id">${docInfo}</div>
                    </div>
                </div>
            </td>
            <td>${edadCalculada > 0 ? edadCalculada + " años" : "-"}</td>
            <td><span class="badge badge-categoria">${dep.categoria || "Escuela"}</span></td>
            <td>${formatDate(dep.fechaIngreso)}</td>
            <td><span class="badge badge-${dep.estado || "activo"}">${dep.estado || "activo"}</span></td>
            <td class="text-right">
                <button onclick="editDeportista('${dep.id}')" class="btn-action edit" title="Editar Hoja de Vida">
                    <i data-lucide="edit-3"></i>
                </button>
                <button onclick="deleteDeportista('${dep.id}')" class="btn-action delete" title="Eliminar Deportista">
                    <i data-lucide="trash-2"></i>
                </button>
            </td>
        `;
        listBody.appendChild(row);
    });
    
    lucide.createIcons();
}

function updateDeportistasStats() {
    const totalEl = document.getElementById("stats-total-deportistas");
    const activeEl = document.getElementById("stats-activos-deportistas");
    const profEl = document.getElementById("stats-profesionales-deportistas");
    
    const total = state.deportistas.length;
    const active = state.deportistas.filter(d => d.estado === "activo").length;
    const professional = state.deportistas.filter(d => d.categoria === "Profesional").length;
    
    if (totalEl) totalEl.textContent = total;
    if (activeEl) activeEl.textContent = active;
    if (profEl) profEl.textContent = professional;
}

function openDeportistaModal(editId = null) {
    const modal = document.getElementById("modal-deportista");
    const titleEl = document.getElementById("deportista-modal-title");
    const form = document.getElementById("form-deportista");
    
    form.reset();
    document.querySelectorAll("#modal-deportista .input-error").forEach(el => el.classList.remove("input-error"));
    
    document.getElementById("deportista-index").value = "";
    document.getElementById("deportista-fecha").value = new Date().toISOString().split("T")[0];
    
    // Switch to first tab by default
    switchModalTab("tab-deportista");
    
    if (editId) {
        titleEl.textContent = "Editar Hoja de Vida del Deportista";
        const dep = state.deportistas.find(d => d.id === editId);
        if (dep) {
            document.getElementById("deportista-index").value = dep.id;
            
            // Tab 1 Fields
            document.getElementById("deportista-nombre").value = dep.nombre || "";
            document.getElementById("deportista-apellidos").value = dep.apellidos || "";
            document.getElementById("deportista-tipo-id").value = dep.tipoIdentificacion || "TI";
            document.getElementById("deportista-num-id").value = dep.numeroIdentificacion || "";
            document.getElementById("deportista-fecha-nac").value = dep.fechaNacimiento || "";
            document.getElementById("deportista-eps").value = dep.eps || "";
            document.getElementById("deportista-fecha").value = dep.fechaIngreso || "";
            document.getElementById("deportista-fecha-retiro").value = dep.fechaRetiro || "";
            document.getElementById("deportista-categoria").value = dep.categoria || "Escuela";
            document.getElementById("deportista-sede").value = dep.sede || "Sede Principal Centenarios";
            document.getElementById("deportista-direccion").value = dep.direccion || "";
            document.getElementById("deportista-estado").value = dep.estado || "activo";
            
            // Tab 2 Fields
            document.getElementById("acudiente-nombre").value = dep.acudienteNombre || "";
            document.getElementById("acudiente-parentesco").value = dep.acudienteParentesco || "Madre";
            document.getElementById("acudiente-tipo-id").value = dep.acudienteTipoId || "CC";
            document.getElementById("acudiente-num-id").value = dep.acudienteNumId || "";
            document.getElementById("acudiente-celular").value = dep.acudienteCelular || "";
            document.getElementById("acudiente-email").value = dep.acudienteEmail || "";
        }
    } else {
        titleEl.textContent = "Registrar Hoja de Vida del Deportista";
    }
    
    modal.classList.add("active");
    lucide.createIcons();
}

function saveDeportista(event) {
    event.preventDefault();
    
    document.querySelectorAll("#modal-deportista .input-error").forEach(el => el.classList.remove("input-error"));
    
    const id = document.getElementById("deportista-index").value;
    
    // Read Tab 1 Values
    const nombre = document.getElementById("deportista-nombre").value.trim();
    const apellidos = document.getElementById("deportista-apellidos").value.trim();
    const tipoIdentificacion = document.getElementById("deportista-tipo-id").value;
    const numeroIdentificacion = document.getElementById("deportista-num-id").value.trim();
    const fechaNacimiento = document.getElementById("deportista-fecha-nac").value;
    const eps = document.getElementById("deportista-eps").value.trim();
    const fechaIngreso = document.getElementById("deportista-fecha").value;
    const fechaRetiro = document.getElementById("deportista-fecha-retiro").value;
    const categoria = document.getElementById("deportista-categoria").value;
    const sede = document.getElementById("deportista-sede").value;
    const direccion = document.getElementById("deportista-direccion").value.trim();
    const estado = document.getElementById("deportista-estado").value;
    
    // Read Tab 2 Values
    const acudienteNombre = document.getElementById("acudiente-nombre").value.trim();
    const acudienteParentesco = document.getElementById("acudiente-parentesco").value;
    const acudienteTipoId = document.getElementById("acudiente-tipo-id").value;
    const acudienteNumId = document.getElementById("acudiente-num-id").value.trim();
    const acudienteCelular = document.getElementById("acudiente-celular").value.trim();
    const acudienteEmail = document.getElementById("acudiente-email").value.trim();

    // -------------------------------------------------------------------------
    // VALIDATIONS
    // -------------------------------------------------------------------------
    
    // 1. Check required fields in Tab 1
    if (!nombre || !apellidos || !tipoIdentificacion || !numeroIdentificacion || !fechaNacimiento || !fechaIngreso || !categoria || !sede) {
        switchModalTab("tab-deportista");
        showToast("Campos Incompletos", "Por favor diligencie todos los campos obligatorios del deportista (*).", "error");
        return;
    }

    // 2. Numeric validation for deportista identification
    if (!/^\d+$/.test(numeroIdentificacion)) {
        switchModalTab("tab-deportista");
        const el = document.getElementById("deportista-num-id");
        el.classList.add("input-error");
        el.focus();
        showToast("Documento Inválido", "El número de identificación del deportista debe contener únicamente dígitos numéricos.", "error");
        return;
    }

    // 3. Check required fields in Tab 2
    if (!acudienteNombre || !acudienteParentesco || !acudienteTipoId || !acudienteNumId || !acudienteCelular || !acudienteEmail) {
        switchModalTab("tab-acudiente");
        showToast("Campos Incompletos", "Por favor diligencie todos los campos obligatorios del acudiente (*).", "error");
        return;
    }

    // 4. Numeric validation for acudiente identification
    if (!/^\d+$/.test(acudienteNumId)) {
        switchModalTab("tab-acudiente");
        const el = document.getElementById("acudiente-num-id");
        el.classList.add("input-error");
        el.focus();
        showToast("Documento Acudiente Inválido", "El número de documento del acudiente debe contener únicamente dígitos numéricos.", "error");
        return;
    }

    // 5. STRICT VALIDATION: Celular Acudiente MUST BE EXACTLY 10 DIGITS
    if (!/^\d{10}$/.test(acudienteCelular)) {
        switchModalTab("tab-acudiente");
        const el = document.getElementById("acudiente-celular");
        el.classList.add("input-error");
        el.focus();
        showToast("Error de Validación en Celular", "El número de celular del acudiente debe contener exactamente 10 dígitos numéricos.", "error");
        return;
    }

    // 6. Email format validation for acudiente
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(acudienteEmail)) {
        switchModalTab("tab-acudiente");
        const el = document.getElementById("acudiente-email");
        el.classList.add("input-error");
        el.focus();
        showToast("Correo Inválido", "Por favor ingrese un correo electrónico válido para el acudiente.", "error");
        return;
    }

    const edad = calculateAge(fechaNacimiento);

    const skaterPayload = {
        id: id || Date.now().toString(),
        nombre,
        apellidos,
        tipoIdentificacion,
        numeroIdentificacion,
        fechaNacimiento,
        edad,
        eps,
        fechaIngreso,
        fechaRetiro,
        categoria,
        sede,
        direccion,
        estado,
        acudienteNombre,
        acudienteParentesco,
        acudienteTipoId,
        acudienteNumId,
        acudienteCelular,
        acudienteEmail
    };

    if (id) {
        const index = state.deportistas.findIndex(d => d.id === id);
        if (index !== -1) {
            state.deportistas[index] = skaterPayload;
        }
    } else {
        state.deportistas.push(skaterPayload);
    }
    
    saveToStorage("deportistas");
    closeModal("modal-deportista");
    renderDeportistas();
    
    showToast("¡Guardado con éxito!", id ? `La hoja de vida de ${nombre} ${apellidos} ha sido actualizada.` : `El deportista ${nombre} ${apellidos} ha sido registrado exitosamente.`, "success");
}

window.editDeportista = function(id) {
    openDeportistaModal(id);
};

window.deleteDeportista = function(id) {
    const skater = state.deportistas.find(d => d.id === id);
    if (!skater) return;
    
    if (confirm(`¿Está seguro de que desea eliminar a ${skater.nombre} del club?`)) {
        // Remove from club
        state.deportistas = state.deportistas.filter(d => d.id !== id);
        
        // Remove from championships too
        state.campeonatos.forEach(camp => {
            camp.inscritos = camp.inscritos.filter(skaterId => skaterId !== id);
        });
        
        saveToStorage("deportistas");
        saveToStorage("campeonatos");
        renderDeportistas();
    }
};

// =========================================================================
// FINANCIERO MODULE (CRUD & BALANCE)
// =========================================================================
function renderFinanciero() {
    const listBody = document.getElementById("financiero-list-body");
    const emptyState = document.getElementById("financiero-empty-state");
    const tableElement = document.getElementById("table-financiero");
    const searchQuery = document.getElementById("search-financiero").value.toLowerCase().trim();
    const filterTipo = document.getElementById("filter-tipo-transaccion").value;
    
    listBody.innerHTML = "";
    
    // Sort transactions by date descending
    const sorted = [...state.transacciones].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    
    // Apply filters
    const filtered = sorted.filter(trans => {
        const matchesSearch = trans.descripcion.toLowerCase().includes(searchQuery) || trans.categoria.toLowerCase().includes(searchQuery);
        const matchesTipo = filterTipo === "todos" || trans.tipo === filterTipo;
        return matchesSearch && matchesTipo;
    });
    
    // Calculate and update stats & chart
    updateFinancieroStats();
    
    if (filtered.length === 0) {
        tableElement.classList.add("hide");
        emptyState.classList.remove("hide");
        return;
    }
    
    tableElement.classList.remove("hide");
    emptyState.classList.add("hide");
    
    filtered.forEach((trans) => {
        const sign = trans.tipo === "ingreso" ? "+" : "-";
        const classColor = trans.tipo === "ingreso" ? "text-green" : "text-red";
        
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${formatDate(trans.fecha)}</td>
            <td style="font-weight: 500;">${trans.descripcion}</td>
            <td><span class="badge badge-categoria">${trans.categoria}</span></td>
            <td><span class="badge badge-${trans.tipo}">${trans.tipo === "ingreso" ? "Ingreso" : "Egreso"}</span></td>
            <td class="${classColor} font-weight-bold">${sign} $${trans.monto.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
            <td class="text-right">
                <button onclick="deleteTransaccion('${trans.id}')" class="btn-action delete" title="Eliminar">
                    <i data-lucide="trash-2"></i>
                </button>
            </td>
        `;
        listBody.appendChild(row);
    });
    
    lucide.createIcons();
}

function updateFinancieroStats() {
    const totalIncomeEl = document.getElementById("stats-total-ingresos");
    const totalExpenseEl = document.getElementById("stats-total-egresos");
    const netBalanceEl = document.getElementById("stats-saldo-neto");
    const balanceCard = document.getElementById("balance-card");
    const progressBar = document.getElementById("budget-progress-bar");
    const progressText = document.getElementById("budget-percentage-text");
    
    let totalIncome = 0;
    let totalExpense = 0;
    
    state.transacciones.forEach(t => {
        if (t.tipo === "ingreso") {
            totalIncome += t.monto;
        } else {
            totalExpense += t.monto;
        }
    });
    
    const netBalance = totalIncome - totalExpense;
    
    // Update texts
    if (totalIncomeEl) totalIncomeEl.textContent = `$${totalIncome.toLocaleString('es-ES', { minimumFractionDigits: 2 })}`;
    if (totalExpenseEl) totalExpenseEl.textContent = `$${totalExpense.toLocaleString('es-ES', { minimumFractionDigits: 2 })}`;
    if (netBalanceEl) {
        netBalanceEl.textContent = `$${netBalance.toLocaleString('es-ES', { minimumFractionDigits: 2 })}`;
        if (netBalance < 0) {
            netBalanceEl.className = "stat-value text-red";
            balanceCard.style.borderLeftColor = "var(--red)";
            balanceCard.style.boxShadow = "0 4px 20px rgba(225, 29, 72, 0.15)";
        } else {
            netBalanceEl.className = "stat-value text-green";
            balanceCard.style.borderLeftColor = "var(--cyan)";
            balanceCard.style.boxShadow = "0 4px 20px rgba(0, 242, 254, 0.05)";
        }
    }
    
    // Update Savings/Budget percentage bar
    if (totalIncome === 0) {
        progressBar.style.width = "0%";
        progressText.textContent = "Sin ingresos registrados";
    } else {
        if (totalExpense >= totalIncome) {
            progressBar.style.width = "0%";
            const deficit = totalExpense - totalIncome;
            progressText.textContent = `Déficit de $${deficit.toLocaleString('es-ES', { maximumFractionDigits: 0 })} (Gastos exceden ingresos)`;
        } else {
            const savingsPercent = ((totalIncome - totalExpense) / totalIncome) * 100;
            progressBar.style.width = `${savingsPercent}%`;
            progressText.textContent = `${savingsPercent.toFixed(0)}% de Ahorro Neto ($${netBalance.toLocaleString('es-ES', { maximumFractionDigits: 0 })} guardado)`;
        }
    }
}

function openTransaccionModal() {
    const modal = document.getElementById("modal-transaccion");
    const form = document.getElementById("form-transaccion");
    form.reset();
    document.getElementById("transaccion-index").value = "";
    document.getElementById("transaccion-fecha").value = new Date().toISOString().split("T")[0]; // Today as default
    modal.classList.add("active");
}

function saveTransaccion(event) {
    event.preventDefault();
    
    const tipo = document.querySelector('input[name="transaccion-tipo"]:checked').value;
    const descripcion = document.getElementById("transaccion-descripcion").value.trim();
    const monto = parseFloat(document.getElementById("transaccion-monto").value);
    const categoria = document.getElementById("transaccion-categoria").value;
    const fecha = document.getElementById("transaccion-fecha").value;
    
    const newTrans = {
        id: Date.now().toString(),
        tipo,
        descripcion,
        monto,
        categoria,
        fecha
    };
    
    state.transacciones.push(newTrans);
    saveToStorage("transacciones");
    closeModal("modal-transaccion");
    renderFinanciero();
}

window.deleteTransaccion = function(id) {
    if (confirm("¿Está seguro de que desea eliminar este movimiento del registro financiero?")) {
        state.transacciones = state.transacciones.filter(t => t.id !== id);
        saveToStorage("transacciones");
        renderFinanciero();
    }
};

// =========================================================================
// CAMPEONATOS MODULE ( Timelines, Grid & Enrollment)
// =========================================================================
function renderCampeonatos() {
    const grid = document.getElementById("campeonatos-grid");
    const emptyState = document.getElementById("campeonatos-empty-state");
    const searchQuery = document.getElementById("search-campeonatos").value.toLowerCase().trim();
    
    grid.innerHTML = "";
    
    // Sort by date ascending (chronological upcoming first)
    const sorted = [...state.campeonatos].sort((a, b) => new Date(a.fecha) - new Date(b.fecha));
    
    const filtered = sorted.filter(c => {
        return c.nombre.toLowerCase().includes(searchQuery) || c.lugar.toLowerCase().includes(searchQuery);
    });
    
    updateCampeonatosStats();
    
    if (filtered.length === 0) {
        grid.classList.add("hide");
        emptyState.classList.remove("hide");
        return;
    }
    
    grid.classList.remove("hide");
    emptyState.classList.add("hide");
    
    const todayStr = new Date().toISOString().split("T")[0];
    
    filtered.forEach(camp => {
        const enrolledCount = camp.inscritos ? camp.inscritos.length : 0;
        const isUpcoming = camp.fecha >= todayStr;
        const badgeClass = isUpcoming ? "badge-activo" : "badge-inactivo";
        const badgeText = isUpcoming ? "Próximo" : "Finalizado";
        
        const card = document.createElement("div");
        card.className = "camp-card";
        card.innerHTML = `
            <span class="badge ${badgeClass} camp-badge">${badgeText}</span>
            <div class="camp-header">
                <h4>${camp.nombre}</h4>
                <div class="camp-location">
                    <i data-lucide="map-pin"></i>
                    <span>${camp.lugar}</span>
                </div>
            </div>
            
            <div class="camp-details">
                <div class="camp-detail-item">
                    <span class="camp-detail-label">Fecha</span>
                    <span class="camp-detail-value">${formatDate(camp.fecha)}</span>
                </div>
                <div class="camp-detail-item">
                    <span class="camp-detail-label">Categoría</span>
                    <span class="camp-detail-value">${camp.categoria}</span>
                </div>
                <div class="camp-detail-item" style="grid-column: span 2; margin-top: 5px;">
                    <span class="camp-detail-label">Inscritos del Club</span>
                    <span class="camp-detail-value">${enrolledCount} deportistas</span>
                </div>
            </div>
            
            <div class="camp-actions">
                <button onclick="openInscripcionesModal('${camp.id}')" class="btn btn-secondary">
                    <i data-lucide="user-plus"></i> Inscribir
                </button>
                <button onclick="deleteCampeonato('${camp.id}')" class="btn btn-action delete" title="Eliminar Campeonato" style="flex-grow: 0;">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
    
    lucide.createIcons();
}

function updateCampeonatosStats() {
    const totalEl = document.getElementById("stats-total-campeonatos");
    const upcomingEl = document.getElementById("stats-proximos-campeonatos");
    const totalInscritosEl = document.getElementById("stats-inscritos-totales");
    
    const todayStr = new Date().toISOString().split("T")[0];
    const total = state.campeonatos.length;
    const upcoming = state.campeonatos.filter(c => c.fecha >= todayStr).length;
    
    let totalInscritosSum = 0;
    state.campeonatos.forEach(c => {
        totalInscritosSum += c.inscritos ? c.inscritos.length : 0;
    });
    
    if (totalEl) totalEl.textContent = total;
    if (upcomingEl) upcomingEl.textContent = upcoming;
    if (totalInscritosEl) totalInscritosEl.textContent = totalInscritosSum;
}

function openCampeonatoModal() {
    const modal = document.getElementById("modal-campeonato");
    const form = document.getElementById("form-campeonato");
    form.reset();
    document.getElementById("campeonato-index").value = "";
    document.getElementById("campeonato-fecha").value = new Date().toISOString().split("T")[0];
    modal.classList.add("active");
}

function saveCampeonato(event) {
    event.preventDefault();
    
    const nombre = document.getElementById("campeonato-nombre").value.trim();
    const lugar = document.getElementById("campeonato-lugar").value.trim();
    const categoria = document.getElementById("campeonato-categoria").value;
    const fecha = document.getElementById("campeonato-fecha").value;
    
    const newCamp = {
        id: Date.now().toString(),
        nombre,
        lugar,
        categoria,
        fecha,
        inscritos: [] // Initially empty
    };
    
    state.campeonatos.push(newCamp);
    saveToStorage("campeonatos");
    closeModal("modal-campeonato");
    renderCampeonatos();
}

window.deleteCampeonato = function(id) {
    const camp = state.campeonatos.find(c => c.id === id);
    if (!camp) return;
    
    if (confirm(`¿Está seguro de que desea eliminar el campeonato "${camp.nombre}" del calendario?`)) {
        state.campeonatos = state.campeonatos.filter(c => c.id !== id);
        saveToStorage("campeonatos");
        renderCampeonatos();
    }
};

// =========================================================================
// CHAMPIONSHIP ENROLLMENT SYSTEM (Skater selection)
// =========================================================================
let currentSelectedCampId = null;
let tempSelectedSkaters = [];

window.openInscripcionesModal = function(campId) {
    currentSelectedCampId = campId;
    const camp = state.campeonatos.find(c => c.id === campId);
    if (!camp) return;
    
    document.getElementById("inscripciones-modal-title").textContent = "Inscribir Deportistas";
    document.getElementById("inscripciones-modal-subtitle").textContent = camp.nombre;
    
    // Copy currently enrolled skaters
    tempSelectedSkaters = [...(camp.inscritos || [])];
    
    renderInscripcionesList();
    
    document.getElementById("modal-inscripciones").classList.add("active");
};

function renderInscripcionesList() {
    const listBody = document.getElementById("inscripciones-list-body");
    const emptyState = document.getElementById("inscripciones-empty-state");
    const searchQuery = document.getElementById("search-inscripciones").value.toLowerCase().trim();
    const saveButton = document.getElementById("btn-save-inscripciones");
    
    listBody.innerHTML = "";
    
    // Filter active athletes only for enrollment (can register active ones)
    const activeAthletes = state.deportistas.filter(d => d.estado === "activo");
    
    const filtered = activeAthletes.filter(athlete => {
        return athlete.nombre.toLowerCase().includes(searchQuery) || athlete.categoria.toLowerCase().includes(searchQuery);
    });
    
    if (filtered.length === 0) {
        listBody.parentElement.classList.add("hide");
        emptyState.classList.remove("hide");
        saveButton.disabled = true;
        updateSelectionCountText();
        return;
    }
    
    listBody.parentElement.classList.remove("hide");
    emptyState.classList.add("hide");
    saveButton.disabled = false;
    
    filtered.forEach(athlete => {
        const isChecked = tempSelectedSkaters.includes(athlete.id) ? "checked" : "";
        const row = document.createElement("tr");
        
        row.innerHTML = `
            <td>
                <label style="position: relative; display: block; width: 20px; height: 20px; cursor: pointer;">
                    <input type="checkbox" data-athlete-id="${athlete.id}" ${isChecked} onchange="toggleAthleteSelection('${athlete.id}', this.checked)">
                    <span class="checkbox-custom">
                        <i data-lucide="check" style="width:14px; height:14px;"></i>
                    </span>
                </label>
            </td>
            <td style="font-weight:600;">${athlete.apellidos ? `${athlete.nombre} ${athlete.apellidos}` : athlete.nombre}</td>
            <td>${athlete.edad || calculateAge(athlete.fechaNacimiento)} años</td>
            <td><span class="badge badge-categoria">${athlete.categoria}</span></td>
            <td><span class="badge badge-activo">Activo</span></td>
        `;
        listBody.appendChild(row);
    });
    
    updateSelectionCountText();
    lucide.createIcons();
}

window.toggleAthleteSelection = function(athleteId, isChecked) {
    if (isChecked) {
        if (!tempSelectedSkaters.includes(athleteId)) {
            tempSelectedSkaters.push(athleteId);
        }
    } else {
        tempSelectedSkaters = tempSelectedSkaters.filter(id => id !== athleteId);
    }
    updateSelectionCountText();
};

function updateSelectionCountText() {
    const countEl = document.getElementById("inscripciones-count");
    if (countEl) {
        countEl.textContent = `${tempSelectedSkaters.length} seleccionados`;
    }
}

function saveInscripciones() {
    const campIndex = state.campeonatos.findIndex(c => c.id === currentSelectedCampId);
    if (campIndex !== -1) {
        state.campeonatos[campIndex].inscritos = [...tempSelectedSkaters];
        saveToStorage("campeonatos");
        closeModal("modal-inscripciones");
        renderCampeonatos();
    }
}

// =========================================================================
// EVENT LISTENERS & ROUTING INTERFACES
// =========================================================================
function setupEventListeners() {
    // LOGIN FORM SUBMISSION
    const loginForm = document.getElementById("login-form");
    loginForm.addEventListener("submit", handleLogin);
    
    // LOGOUT BUTTON
    const btnLogout = document.getElementById("btn-logout");
    btnLogout.addEventListener("click", handleLogout);
    
    // SPA TABS SWITCHING
    document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const btnTarget = e.currentTarget;
            const view = btnTarget.dataset.view;
            switchView(view);
        });
    });
    
    // LOGO UPLOADER INTERFACES
    const uploaderTrigger = document.getElementById("logo-uploader-trigger");
    const fileInput = document.getElementById("logo-file-input");
    
    uploaderTrigger.addEventListener("click", () => {
        fileInput.click();
    });
    
    fileInput.addEventListener("change", handleLogoUpload);
    
    // CLOSE MODALS BUTTONS
    document.querySelectorAll(".btn-close-modal").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const modal = e.currentTarget.closest(".modal-overlay");
            if (modal) {
                modal.classList.remove("active");
            }
        });
    });
    
    // DEPORTISTA MODULE TRIGGERS
    document.getElementById("btn-open-deportista-modal").addEventListener("click", () => openDeportistaModal());
    document.getElementById("form-deportista").addEventListener("submit", saveDeportista);
    document.getElementById("search-deportistas").addEventListener("input", renderDeportistas);
    document.getElementById("filter-categoria").addEventListener("change", renderDeportistas);
    document.getElementById("filter-estado").addEventListener("change", renderDeportistas);

    // MODAL TABS SWITCHING (Hoja de Vida: Deportista / Acudiente)
    document.querySelectorAll("#modal-deportista .modal-tabs .tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const tabId = btn.getAttribute("data-tab");
            if (tabId) switchModalTab(tabId);
        });
    });

    const btnTabPrev = document.getElementById("btn-tab-prev");
    const btnTabNext = document.getElementById("btn-tab-next");
    if (btnTabPrev) btnTabPrev.addEventListener("click", () => switchModalTab("tab-deportista"));
    if (btnTabNext) btnTabNext.addEventListener("click", () => switchModalTab("tab-acudiente"));
    
    // Deportistas table column headers sorting
    document.querySelectorAll("#table-deportistas th.sortable-header").forEach(header => {
        header.addEventListener("click", () => {
            const sortBy = header.getAttribute("data-sort");
            if (state.deportistasSortBy === sortBy) {
                state.deportistasSortOrder = state.deportistasSortOrder === "asc" ? "desc" : "asc";
            } else {
                state.deportistasSortBy = sortBy;
                state.deportistasSortOrder = "asc";
            }
            renderDeportistas();
        });
    });
    
    // FINANCIERO MODULE TRIGGERS
    document.getElementById("btn-open-transaccion-modal").addEventListener("click", openTransaccionModal);
    document.getElementById("form-transaccion").addEventListener("submit", saveTransaccion);
    document.getElementById("search-financiero").addEventListener("input", renderFinanciero);
    document.getElementById("filter-tipo-transaccion").addEventListener("change", renderFinanciero);
    
    // CAMPEONATOS MODULE TRIGGERS
    document.getElementById("btn-open-campeonato-modal").addEventListener("click", openCampeonatoModal);
    document.getElementById("form-campeonato").addEventListener("submit", saveCampeonato);
    document.getElementById("search-campeonatos").addEventListener("input", renderCampeonatos);
    
    // ENROLLMENT MODULE SEARCH
    document.getElementById("search-inscripciones").addEventListener("input", renderInscripcionesList);
    document.getElementById("btn-save-inscripciones").addEventListener("click", saveInscripciones);

    // BACKUP EXPORT / IMPORT (Personal Tablet App Persistence)
    const btnExportBackup = document.getElementById("btn-export-backup");
    const btnImportBackup = document.getElementById("btn-import-backup");
    const backupFileInput = document.getElementById("backup-file-input");

    if (btnExportBackup) {
        btnExportBackup.addEventListener("click", exportBackupData);
    }
    if (btnImportBackup && backupFileInput) {
        btnImportBackup.addEventListener("click", () => backupFileInput.click());
        backupFileInput.addEventListener("change", importBackupData);
    }
}

// =========================================================================
// HANDLERS (LOGIN, LOGOUT, LOGO UPLOAD, HELPERS)
// =========================================================================
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    const errorMsg = document.getElementById("login-error");
    
    // Static requested credentials
    if (email === "carlos_vargas10@hotmail.es" && password === "centenariosobreruedas") {
        errorMsg.classList.add("hide");
        state.isLoggedIn = true;
        saveToStorage("login");
        
        // Success Transition Animation
        const loginCard = document.querySelector(".login-card");
        loginCard.style.transform = "scale(0.95)";
        loginCard.style.opacity = "0";
        loginCard.style.transition = "all 0.4s ease";
        
        setTimeout(() => {
            initApp();
            // Reset styles
            loginCard.style.transform = "";
            loginCard.style.opacity = "";
            loginCard.style.transition = "";
            
            // Reset fields
            document.getElementById("login-password").value = "";
        }, 400);
        
    } else {
        errorMsg.classList.remove("hide");
        errorMsg.style.animation = "shake 0.3s ease";
        setTimeout(() => {
            errorMsg.style.animation = "";
        }, 300);
    }
}

function handleLogout() {
    if (confirm("¿Desea cerrar la sesión administrativa?")) {
        state.isLoggedIn = false;
        saveToStorage("login");
        initApp();
    }
}

function handleLogoUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // Validate that file is image
    if (!file.type.startsWith("image/")) {
        alert("Por favor, suba únicamente archivos de imagen.");
        return;
    }
    
    // FileReader to load file in memory
    const reader = new FileReader();
    reader.onload = (e) => {
        const base64Data = e.target.result;
        state.clubLogo = base64Data;
        saveToStorage("logo");
        renderLogo();
    };
    reader.readAsDataURL(file);
}

// Export all local club data as a JSON backup file
function exportBackupData() {
    const backup = {
        app: "Centenarios sobre Ruedas",
        exportedAt: new Date().toISOString(),
        deportistas: state.deportistas,
        transacciones: state.transacciones,
        campeonatos: state.campeonatos,
        clubLogo: state.clubLogo
    };

    const jsonStr = JSON.stringify(backup, null, 2);
    const dateTag = new Date().toISOString().split("T")[0];
    const filename = `respaldo-club-patinaje-${dateTag}.json`;

    // Native Android APK bridge (saves directly into tablet Downloads folder)
    if (window.AndroidBridge && typeof window.AndroidBridge.saveBackup === "function") {
        const ok = window.AndroidBridge.saveBackup(filename, jsonStr);
        if (ok) {
            showToast("Respaldo guardado", `Archivo guardado en Descargas: ${filename}`, "success");
        } else {
            showToast("Error al respaldar", "No se pudo guardar el archivo en Descargas.", "error");
        }
        return;
    }

    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    showToast("Respaldo descargado", "Se guardó una copia de seguridad de todos los datos del club.", "success");
}

// Import club data from a JSON backup file
function importBackupData(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const parsed = JSON.parse(e.target.result);
            if (!Array.isArray(parsed.deportistas) || !Array.isArray(parsed.transacciones) || !Array.isArray(parsed.campeonatos)) {
                showToast("Archivo inválido", "El archivo seleccionado no tiene el formato de respaldo del club.", "error");
                return;
            }

            if (!confirm("¿Desea restaurar esta copia de seguridad? Esto reemplazará los datos actuales en este dispositivo.")) {
                return;
            }

            state.deportistas = parsed.deportistas;
            state.transacciones = parsed.transacciones;
            state.campeonatos = parsed.campeonatos;
            if (typeof parsed.clubLogo === "string") {
                state.clubLogo = parsed.clubLogo;
                saveToStorage("logo");
                renderLogo();
            }

            saveToStorage("deportistas");
            saveToStorage("transacciones");
            saveToStorage("campeonatos");

            renderDeportistas();
            renderFinanciero();
            renderCampeonatos();
            showToast("Datos restaurados", "La copia de seguridad se cargó correctamente.", "success");
        } catch (err) {
            showToast("Error al restaurar", "No se pudo leer el archivo JSON de respaldo.", "error");
        } finally {
            event.target.value = "";
        }
    };
    reader.readAsText(file);
}

// Helper: Close a modal by ID
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove("active");
}

// Helper: Format Date String to human readable format (YYYY-MM-DD to DD/MM/YYYY)
function formatDate(dateString) {
    if (!dateString) return "-";
    const parts = dateString.split("-");
    if (parts.length === 3) {
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dateString;
}

// CSS SHAKE ANIMATION FOR ERROR FEEDBACK (Injected dynamically)
const styleNode = document.createElement("style");
styleNode.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-6px); }
        75% { transform: translateX(6px); }
    }
    .font-weight-bold { font-weight: 700; }
`;
document.head.appendChild(styleNode);
