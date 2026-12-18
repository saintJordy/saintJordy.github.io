// Base de datos de ejemplo: nombres ficticios, no son personas reales
const EMPLOYEES_DATABASE = [
    {
        id: "EMP001",
        name: "Enfermera Demo 1",
        position: "Enfermera",
        currentShift: "Mañana",
        area: "Medicina Interna",
        department: "Enfermería"
    },
    {
        id: "EMP002",
        name: "Médico Demo 2",
        position: "Médico General",
        currentShift: "Tarde",
        area: "Urgencias",
        department: "Medicina"
    },
    {
        id: "EMP003",
        name: "Técnico Demo 3",
        position: "Técnico de Laboratorio",
        currentShift: "Noche",
        area: "Laboratorio",
        department: "Diagnóstico"
    },
    {
        id: "EMP004",
        name: "Administrativo Demo 4",
        position: "Administrativo",
        currentShift: "Mañana",
        area: "Administración",
        department: "Administración"
    },
    {
        id: "EMP005",
        name: "Enfermera Demo 5",
        position: "Enfermera",
        currentShift: "Rotativo",
        area: "Pediatría",
        department: "Enfermería"
    },
    {
        id: "EMP006",
        name: "Médico Demo 6",
        position: "Médico Cirujano",
        currentShift: "Mañana",
        area: "Cirugía",
        department: "Cirugía"
    },
    {
        id: "EMP007",
        name: "Farmacéutica Demo 7",
        position: "Farmacéutica",
        currentShift: "Tarde",
        area: "Farmacia",
        department: "Farmacia"
    },
    {
        id: "EMP008",
        name: "Auxiliar Demo 8",
        position: "Auxiliar de Enfermería",
        currentShift: "Noche",
        area: "Cuidados Intensivos",
        department: "Enfermería"
    }
];

// Variables globales
let selectedEmployee = null;
let shiftChangeRequests = [];

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    setDefaultDates();
    loadEmployeesList();
}

// Configurar event listeners
function setupEventListeners() {
    // Búsqueda de empleados
    document.getElementById('searchBtn').addEventListener('click', searchEmployees);
    document.getElementById('employeeSearch').addEventListener('input', searchEmployees);

    // Cambio de temporalidad
    document.getElementById('temporary').addEventListener('change', toggleDurationField);

    // Botones de acción
    document.getElementById('previewBtn').addEventListener('click', showPreview);
    document.getElementById('saveBtn').addEventListener('click', saveRequest);
    document.getElementById('exportBtn').addEventListener('click', exportToPDF);
    document.getElementById('clearBtn').addEventListener('click', clearForm);

    // Modal
    document.querySelector('.close').addEventListener('click', closeModal);
    document.getElementById('modalOkBtn').addEventListener('click', closeModal);
}

// Establecer fechas por defecto
function setDefaultDates() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    document.getElementById('requestDate').value = today.toISOString().split('T')[0];
    document.getElementById('changeDate').value = tomorrow.toISOString().split('T')[0];
}

// Cargar lista inicial de empleados
function loadEmployeesList() {
    displayEmployees(EMPLOYEES_DATABASE);
}

// Buscar empleados
function searchEmployees() {
    const searchTerm = document.getElementById('employeeSearch').value.toLowerCase();

    if (searchTerm === '') {
        displayEmployees(EMPLOYEES_DATABASE);
        return;
    }

    const filteredEmployees = EMPLOYEES_DATABASE.filter(employee =>
        employee.name.toLowerCase().includes(searchTerm) ||
        employee.id.toLowerCase().includes(searchTerm) ||
        employee.position.toLowerCase().includes(searchTerm) ||
        employee.area.toLowerCase().includes(searchTerm)
    );

    displayEmployees(filteredEmployees);
}

// Mostrar empleados en la lista
function displayEmployees(employees) {
    const employeeList = document.getElementById('employeeList');

    if (employees.length === 0) {
        employeeList.innerHTML = '<p style="padding: 20px; text-align: center; color: #666;">No se encontraron empleados</p>';
        return;
    }

    employeeList.innerHTML = employees.map(employee => `
        <div class="employee-item" onclick="selectEmployee('${employee.id}')">
            <strong>${employee.name}</strong> (${employee.id})<br>
            <small>${employee.position} - ${employee.area} - Turno: ${employee.currentShift}</small>
        </div>
    `).join('');
}

// Seleccionar empleado
function selectEmployee(employeeId) {
    selectedEmployee = EMPLOYEES_DATABASE.find(emp => emp.id === employeeId);

    if (selectedEmployee) {
        // Actualizar elementos visuales
        document.querySelectorAll('.employee-item').forEach(item => {
            item.classList.remove('selected');
        });
        event.currentTarget.classList.add('selected');

        // Mostrar información del empleado seleccionado
        document.getElementById('selectedEmployee').style.display = 'block';
        document.getElementById('empId').textContent = selectedEmployee.id;
        document.getElementById('empName').textContent = selectedEmployee.name;
        document.getElementById('empPosition').textContent = selectedEmployee.position;
        document.getElementById('empCurrentShift').textContent = selectedEmployee.currentShift;
        document.getElementById('empArea').textContent = selectedEmployee.area;

        // Establecer turno actual en el formulario
        document.getElementById('currentShift').value = selectedEmployee.currentShift;
    }
}

// Alternar campo de duración
function toggleDurationField() {
    const durationGroup = document.getElementById('durationGroup');
    const isTemporary = document.getElementById('temporary').value === 'true';

    durationGroup.style.display = isTemporary ? 'block' : 'none';
    document.getElementById('duration').required = isTemporary;
}

// Mostrar vista previa
function showPreview() {
    if (!validateForm()) {
        return;
    }

    const previewContent = generatePreviewContent();
    document.getElementById('previewContent').innerHTML = previewContent;
    document.getElementById('preview').style.display = 'block';
    document.getElementById('preview').scrollIntoView({ behavior: 'smooth' });
}

// Generar contenido de vista previa
function generatePreviewContent() {
    const formData = getFormData();

    return `
        <div style="text-align: center; margin-bottom: 30px;">
            <h2>SOLICITUD DE CAMBIO DE TURNO</h2>
            <p><strong>Fecha de Solicitud:</strong> ${formatDate(formData.requestDate)}</p>
        </div>

        <h3>INFORMACIÓN DEL EMPLEADO</h3>
        <p><strong>ID Empleado:</strong> ${selectedEmployee.id}</p>
        <p><strong>Nombre Completo:</strong> ${selectedEmployee.name}</p>
        <p><strong>Cargo:</strong> ${selectedEmployee.position}</p>
        <p><strong>Área/Departamento:</strong> ${selectedEmployee.area}</p>
        <p><strong>Turno Actual:</strong> ${selectedEmployee.currentShift}</p>

        <h3>DETALLES DEL CAMBIO SOLICITADO</h3>
        <p><strong>Fecha del Cambio:</strong> ${formatDate(formData.changeDate)}</p>
        <p><strong>Turno Actual:</strong> ${formData.currentShift}</p>
        <p><strong>Nuevo Turno Solicitado:</strong> ${formData.newShift}</p>
        <p><strong>Tipo de Cambio:</strong> ${formData.temporary ? 'Temporal' : 'Permanente'}</p>
        ${formData.temporary ? `<p><strong>Duración:</strong> ${formData.duration} días</p>` : ''}

        <h3>MOTIVO DEL CAMBIO</h3>
        <p style="line-height: 1.6;">${formData.reason}</p>

        ${formData.comments ? `
        <h3>COMENTARIOS ADICIONALES</h3>
        <p style="line-height: 1.6;">${formData.comments}</p>
        ` : ''}

        <h3>AUTORIZACIÓN</h3>
        <p><strong>Supervisor Autorizante:</strong> ${formData.supervisor || 'Pendiente'}</p>
        <p><strong>Estado:</strong> ${formData.approved ? 'APROBADO' : 'PENDIENTE DE APROBACIÓN'}</p>
        ${formData.approvalDate ? `<p><strong>Fecha de Autorización:</strong> ${formatDate(formData.approvalDate)}</p>` : ''}

        ${formData.approvalComments ? `
        <h3>OBSERVACIONES DEL SUPERVISOR</h3>
        <p style="line-height: 1.6;">${formData.approvalComments}</p>
        ` : ''}

        <div class="signature-section">
            <div class="signature-box">
                <strong>Firma del Solicitante</strong><br>
                ${selectedEmployee.name}<br>
                <small>Fecha: ${formatDate(formData.requestDate)}</small>
            </div>

            <div class="signature-box">
                <strong>Firma del Supervisor</strong><br>
                ${formData.supervisor || '____________________'}<br>
                <small>Fecha: ${formData.approvalDate ? formatDate(formData.approvalDate) : '_______________'}</small>
            </div>
        </div>
    `;
}

// Guardar solicitud
function saveRequest() {
    if (!validateForm()) {
        return;
    }

    const formData = getFormData();
    const requestId = generateRequestId();

    const shiftChangeRequest = {
        id: requestId,
        employee: selectedEmployee,
        ...formData,
        status: formData.approved ? 'approved' : 'pending',
        createdAt: new Date().toISOString()
    };

    // Simular guardado en base de datos
    shiftChangeRequests.push(shiftChangeRequest);

    showModal('Éxito', `Solicitud guardada exitosamente con ID: ${requestId}`, 'success');
}

// Exportar a PDF
function exportToPDF() {
    if (!validateForm()) {
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const formData = getFormData();

    // Configurar fuente
    doc.setFont('helvetica');

    // Título
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('SOLICITUD DE CAMBIO DE TURNO', 105, 25, { align: 'center' });

    // Fecha de solicitud
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text(`Fecha de Solicitud: ${formatDate(formData.requestDate)}`, 20, 40);

    let yPos = 55;

    // Información del empleado
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('INFORMACIÓN DEL EMPLEADO', 20, yPos);
    yPos += 10;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text(`ID Empleado: ${selectedEmployee.id}`, 20, yPos);
    yPos += 7;
    doc.text(`Nombre: ${selectedEmployee.name}`, 20, yPos);
    yPos += 7;
    doc.text(`Cargo: ${selectedEmployee.position}`, 20, yPos);
    yPos += 7;
    doc.text(`Área: ${selectedEmployee.area}`, 20, yPos);
    yPos += 7;
    doc.text(`Turno Actual: ${selectedEmployee.currentShift}`, 20, yPos);
    yPos += 15;

    // Detalles del cambio
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('DETALLES DEL CAMBIO SOLICITADO', 20, yPos);
    yPos += 10;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text(`Fecha del Cambio: ${formatDate(formData.changeDate)}`, 20, yPos);
    yPos += 7;
    doc.text(`Turno Actual: ${formData.currentShift}`, 20, yPos);
    yPos += 7;
    doc.text(`Nuevo Turno: ${formData.newShift}`, 20, yPos);
    yPos += 7;
    doc.text(`Tipo: ${formData.temporary ? 'Temporal' : 'Permanente'}`, 20, yPos);
    if (formData.temporary) {
        yPos += 7;
        doc.text(`Duración: ${formData.duration} días`, 20, yPos);
    }
    yPos += 15;

    // Motivo
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('MOTIVO DEL CAMBIO', 20, yPos);
    yPos += 10;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    const reasonLines = doc.splitTextToSize(formData.reason, 170);
    doc.text(reasonLines, 20, yPos);
    yPos += reasonLines.length * 5 + 10;

    // Comentarios adicionales
    if (formData.comments) {
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('COMENTARIOS ADICIONALES', 20, yPos);
        yPos += 10;

        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        const commentLines = doc.splitTextToSize(formData.comments, 170);
        doc.text(commentLines, 20, yPos);
        yPos += commentLines.length * 5 + 10;
    }

    // Nueva página si es necesario
    if (yPos > 250) {
        doc.addPage();
        yPos = 20;
    }

    // Autorización
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('AUTORIZACIÓN', 20, yPos);
    yPos += 10;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text(`Supervisor: ${formData.supervisor || 'Pendiente'}`, 20, yPos);
    yPos += 7;
    doc.text(`Estado: ${formData.approved ? 'APROBADO' : 'PENDIENTE'}`, 20, yPos);
    if (formData.approvalDate) {
        yPos += 7;
        doc.text(`Fecha: ${formatDate(formData.approvalDate)}`, 20, yPos);
    }
    yPos += 15;

    // Firmas
    yPos += 20;
    doc.setFontSize(10);
    doc.text('FIRMAS:', 20, yPos);
    yPos += 15;

    // Firma del empleado
    doc.rect(20, yPos, 80, 25);
    doc.text('Firma del Solicitante', 60, yPos + 8, { align: 'center' });
    doc.setFontSize(8);
    doc.text(selectedEmployee.name, 60, yPos + 18, { align: 'center' });

    // Firma del supervisor
    doc.rect(110, yPos, 80, 25);
    doc.text('Firma del Supervisor', 150, yPos + 8, { align: 'center' });
    doc.text(formData.supervisor || '____________________', 150, yPos + 18, { align: 'center' });

    // Guardar PDF
    const fileName = `cambio_turno_${selectedEmployee.id}_${Date.now()}.pdf`;
    doc.save(fileName);

    showModal('Éxito', `PDF generado exitosamente: ${fileName}`, 'success');
}

// Limpiar formulario
function clearForm() {
    if (confirm('¿Está seguro de que desea limpiar todo el formulario?')) {
        selectedEmployee = null;

        // Limpiar selección de empleado
        document.getElementById('employeeSearch').value = '';
        document.getElementById('selectedEmployee').style.display = 'none';
        document.querySelectorAll('.employee-item').forEach(item => {
            item.classList.remove('selected');
        });

        // Limpiar formulario
        document.getElementById('changeDate').value = '';
        document.getElementById('requestDate').value = '';
        document.getElementById('currentShift').value = '';
        document.getElementById('newShift').value = '';
        document.getElementById('reason').value = '';
        document.getElementById('temporary').value = 'false';
        document.getElementById('duration').value = '';
        document.getElementById('comments').value = '';
        document.getElementById('supervisor').value = '';
        document.getElementById('approvalDate').value = '';
        document.getElementById('approvalComments').value = '';
        document.getElementById('approved').checked = false;

        // Ocultar elementos
        document.getElementById('durationGroup').style.display = 'none';
        document.getElementById('preview').style.display = 'none';

        setDefaultDates();
        loadEmployeesList();
    }
}

// Funciones auxiliares

function validateForm() {
    if (!selectedEmployee) {
        showModal('Error', 'Debe seleccionar un empleado antes de continuar.', 'error');
        return false;
    }

    const requiredFields = [
        'changeDate', 'requestDate', 'currentShift', 'newShift', 'reason', 'supervisor'
    ];

    for (const fieldId of requiredFields) {
        const field = document.getElementById(fieldId);
        if (!field.value.trim()) {
            showModal('Error', `El campo "${field.previousElementSibling.textContent}" es obligatorio.`, 'error');
            field.focus();
            return false;
        }
    }

    const temporary = document.getElementById('temporary').value === 'true';
    if (temporary && !document.getElementById('duration').value) {
        showModal('Error', 'Debe especificar la duración para cambios temporales.', 'error');
        document.getElementById('duration').focus();
        return false;
    }

    return true;
}

function getFormData() {
    return {
        requestDate: document.getElementById('requestDate').value,
        changeDate: document.getElementById('changeDate').value,
        currentShift: document.getElementById('currentShift').value,
        newShift: document.getElementById('newShift').value,
        reason: document.getElementById('reason').value,
        temporary: document.getElementById('temporary').value === 'true',
        duration: document.getElementById('duration').value,
        comments: document.getElementById('comments').value,
        supervisor: document.getElementById('supervisor').value,
        approvalDate: document.getElementById('approvalDate').value,
        approvalComments: document.getElementById('approvalComments').value,
        approved: document.getElementById('approved').checked
    };
}

function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function generateRequestId() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `REQ${timestamp}${random}`;
}

function showModal(title, message, type = 'info') {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalMessage').textContent = message;
    document.getElementById('messageModal').style.display = 'block';

    const modalContent = document.querySelector('.modal-content');
    modalContent.className = 'modal-content';

    if (type === 'success') {
        modalContent.style.borderLeft = '5px solid #27ae60';
    } else if (type === 'error') {
        modalContent.style.borderLeft = '5px solid #e74c3c';
    }
}

function closeModal() {
    document.getElementById('messageModal').style.display = 'none';
}

// Función global para toggleApproval (llamada desde HTML)
function toggleApproval() {
    const approved = document.getElementById('approved').checked;
    const approvalDateField = document.getElementById('approvalDate');

    if (approved && !approvalDateField.value) {
        approvalDateField.value = new Date().toISOString().split('T')[0];
    }
}