document.addEventListener("DOMContentLoaded", () => {

    const saveBtn = document.getElementById("saveBtn");

    const championSelect = document.getElementById("championSelect");
    const runnerUpSelect = document.getElementById("runnerUpSelect");
    const thirdPlaceSelect = document.getElementById("thirdPlaceSelect");

    const championFlag = document.getElementById("flagChampion");
    const runnerUpFlag = document.getElementById("flagSecond");
    const thirdPlaceFlag = document.getElementById("flagThird");

    const teamChampionName = document.getElementById("teamChampionName");
    const teamSecondName = document.getElementById("teamSecondName");
    const teamThirdName = document.getElementById("teamThirdName");

    // ===============================
    // BANDERA POR DEFECTO
    // ===============================
    const banderaDefault = "https://flagcdn.com/w320/co.png";


    // ===============================
    // TOAST (MENSAJES ELEGANTES)
    // ===============================
    let toastTimeout1;

    function cerrarToast() {
        const toast = document.getElementById("toast");
        const overlay = document.getElementById("toast-overlay");

        toast.classList.remove("show");
        overlay.classList.remove("show");

        setTimeout(() => {
            toast.classList.add("hidden");
            overlay.classList.add("hidden");
        }, 250);
    }

    function mostrarMensaje(texto, tipo) {
        const toast = document.getElementById("toast");
        const overlay = document.getElementById("toast-overlay");
        const toastText = document.getElementById("toast-text");

        clearTimeout(toastTimeout1);

        overlay.classList.remove("hidden");
        toast.classList.remove("hidden", "exito", "error");

        overlay.classList.add("show");
        toast.classList.add("toast", "show", tipo);

        toastText.innerText = texto;

        toastTimeout1 = setTimeout(() => {
            cerrarToast();
        }, 3200);
    }

    document.getElementById("toast-close").addEventListener("click", cerrarToast);
    document.getElementById("toast-overlay").addEventListener("click", cerrarToast);


    // ===============================
    // VALIDAR FECHA LÍMITE (11 JUNIO 2026)
    // ===============================
    function validarFechaLimite() {

        const fechaLimite = new Date("2026-06-11T23:59:59-05:00"); // Hora Colombia
        const ahora = new Date();

        if (ahora > fechaLimite) {
            mostrarMensaje("Las apuestas para campeón cerraron el 11 de junio de 2026.", "error");
            return false;
        }

        return true;
    }


    // ===============================
    // ACTUALIZAR BANDERAS + NOMBRE
    // ===============================
    function actualizarBandera(select, img, labelNombre) {
        const option = select.options[select.selectedIndex];

        if (!option || !option.value) {
            img.src = banderaDefault;
            labelNombre.textContent = "Seleccione equipo";
            return;
        }

        const bandera = option.getAttribute("data-flag");
        const nombreEquipo = option.value;

        img.src = bandera ? bandera : banderaDefault;
        labelNombre.textContent = nombreEquipo;
    }


    // ===============================
    // BLOQUEAR OPCIONES REPETIDAS
    // ===============================
    function actualizarOpciones() {
        const champion = championSelect.value;
        const runnerUp = runnerUpSelect.value;
        const third = thirdPlaceSelect.value;

        const selects = [championSelect, runnerUpSelect, thirdPlaceSelect];

        selects.forEach(select => {
            Array.from(select.options).forEach(option => {
                option.disabled = false;
            });
        });

        if (champion) {
            Array.from(runnerUpSelect.options).forEach(opt => {
                if (opt.value === champion) opt.disabled = true;
            });
            Array.from(thirdPlaceSelect.options).forEach(opt => {
                if (opt.value === champion) opt.disabled = true;
            });
        }

        if (runnerUp) {
            Array.from(championSelect.options).forEach(opt => {
                if (opt.value === runnerUp) opt.disabled = true;
            });
            Array.from(thirdPlaceSelect.options).forEach(opt => {
                if (opt.value === runnerUp) opt.disabled = true;
            });
        }

        if (third) {
            Array.from(championSelect.options).forEach(opt => {
                if (opt.value === third) opt.disabled = true;
            });
            Array.from(runnerUpSelect.options).forEach(opt => {
                if (opt.value === third) opt.disabled = true;
            });
        }
    }


    // ===============================
    // VALIDACIÓN FINAL
    // ===============================
    function validarPodio() {
        const champion = championSelect.value;
        const runnerUp = runnerUpSelect.value;
        const third = thirdPlaceSelect.value;

        if (!champion || !runnerUp || !third) {
            mostrarMensaje("Debe seleccionar Campeón, Subcampeón y Tercer Lugar antes de guardar.", "error");
            return false;
        }

        if (champion === runnerUp || champion === third || runnerUp === third) {
            mostrarMensaje("No se permite repetir equipos dentro del podio.", "error");
            return false;
        }

        return true;
    }


    // ===============================
    // EVENTOS SELECTS
    // ===============================
    championSelect.addEventListener("change", () => {
        actualizarOpciones();
        actualizarBandera(championSelect, championFlag, teamChampionName);
    });

    runnerUpSelect.addEventListener("change", () => {
        actualizarOpciones();
        actualizarBandera(runnerUpSelect, runnerUpFlag, teamSecondName);
    });

    thirdPlaceSelect.addEventListener("change", () => {
        actualizarOpciones();
        actualizarBandera(thirdPlaceSelect, thirdPlaceFlag, teamThirdName);
    });


    // ===============================
    // BOTÓN GUARDAR (GUARDAR EN BD)
    // ===============================
    saveBtn.addEventListener("click", async () => {

        if (!validarFechaLimite()) return;
        if (!validarPodio()) return;

        const podio = {
            campeon: championSelect.value,
            subcampeon: runnerUpSelect.value,
            tercero: thirdPlaceSelect.value
        };

        try {
            const res = await fetch("/api/apuesta_podio", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(podio)
            });

            const data = await res.json();

            if (data.ok) {
                mostrarMensaje(data.msg, "exito");
            } else {
                mostrarMensaje(data.msg, "error");
            }

        } catch (error) {
            mostrarMensaje("Error de conexión con el servidor.", "error");
        }
    });


    // ===============================
    // MODAL LOGOUT
    // ===============================
    const logoutBtn = document.getElementById("logoutBtn");
    const logoutModal = document.getElementById("logoutModal");
    const cancelLogout = document.getElementById("cancelLogout");
    const confirmLogout = document.getElementById("confirmLogout");

    logoutBtn.addEventListener("click", () => {
        logoutModal.classList.add("active");
    });

    cancelLogout.addEventListener("click", () => {
        logoutModal.classList.remove("active");
    });

    confirmLogout.addEventListener("click", () => {
        window.location.href = "/logout";
    });

    logoutModal.addEventListener("click", (e) => {
        if (e.target === logoutModal) {
            logoutModal.classList.remove("active");
        }
    });


    // ===============================
    // AL CARGAR LA PÁGINA
    // ===============================
    actualizarOpciones();

    actualizarBandera(championSelect, championFlag, teamChampionName);
    actualizarBandera(runnerUpSelect, runnerUpFlag, teamSecondName);
    actualizarBandera(thirdPlaceSelect, thirdPlaceFlag, teamThirdName);

    // BLOQUEAR BOTÓN SI YA PASÓ LA FECHA
    if (!validarFechaLimite()) {
        saveBtn.disabled = true;
        saveBtn.style.opacity = "0.6";
        saveBtn.style.cursor = "not-allowed";
    }

// ===============================
// CRONÓMETRO CIERRE PODIO
// ===============================

const deadlineDate = new Date("2026-06-11T23:59:59-05:00"); // hora Colombia

const countdownEl = document.getElementById("countdownPodio");
const warningText = document.getElementById("deadlineWarning");

function actualizarCronometro(){

    const ahora = new Date();
    const diferencia = deadlineDate - ahora;

    if(diferencia <= 0){

        countdownEl.innerHTML = "APUESTAS CERRADAS";

        warningText.innerHTML =
        "❌ <strong>Las predicciones del podio ya se cerraron.</strong><br>Ya no es posible registrar apuestas.";

        warningText.classList.add("deadline-closed");

        // BLOQUEAR SELECTS
        document.querySelectorAll("select").forEach(s=>{
            s.disabled = true;
        });

        // BLOQUEAR BOTON
        const saveBtn = document.getElementById("saveBtn");
        if(saveBtn){
            saveBtn.disabled = true;
            saveBtn.style.opacity="0.5";
            saveBtn.style.cursor="not-allowed";
        }

        return;
    }

    const dias = Math.floor(diferencia / (1000*60*60*24));
    const horas = Math.floor((diferencia%(1000*60*60*24))/(1000*60*60));
    const minutos = Math.floor((diferencia%(1000*60*60))/(1000*60));
    const segundos = Math.floor((diferencia%(1000*60))/1000);

    countdownEl.innerHTML =
        dias+"d "+
        horas+"h "+
        minutos+"m "+
        segundos+"s";

}

setInterval(actualizarCronometro,1000);

actualizarCronometro();

const modal = document.getElementById("deadlineModal");
const closeBtn = document.getElementById("closeDeadline");

closeBtn.addEventListener("click", function(){

    const ahora = new Date();

    if(ahora < deadlineDate){
        modal.style.display = "none";
    }

});


});