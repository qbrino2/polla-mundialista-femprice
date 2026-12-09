document.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // DATOS DE USUARIO (TEMPORALES)
    // ===============================
    const usuario = {
        nombre: "Empleado",
        apellido: "Fondo",
        correo: "empleado@fondo.com"
    };

    const nombreUsuario = document.getElementById("nombre-usuario");
    const correoUsuario = document.getElementById("correo-usuario");

    if (nombreUsuario && correoUsuario) {
        nombreUsuario.textContent = `${usuario.nombre} ${usuario.apellido}`;
        correoUsuario.textContent = usuario.correo;
    }

    // ===============================
    // ANIMACIÓN DE ENTRADA
    // ===============================
    const cards = document.querySelectorAll(".option-card, .phase-btn, .admin-card");

    cards.forEach((card, i) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(25px)";

        setTimeout(() => {
            card.style.transition = "all 0.6s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, i * 100);
    });

    // ===============================
    // CLICK EN OPCIONES PRINCIPALES
    // ===============================
    document.querySelectorAll(".option-card").forEach(card => {
        card.addEventListener("click", () => {
            const ruta = card.getAttribute("data-url");
            if (ruta) window.location.href = ruta;
        });
    });

    // ===============================
    // LOGIN ADMIN POPUP
    // ===============================
    const adminBtn = document.getElementById("admin-btn");
    const adminPopup = document.getElementById("admin-popup");
    const adminOverlay = document.getElementById("admin-overlay");
    const closeAdmin = document.getElementById("closeAdmin");
    const adminForm = document.getElementById("form-login-admin");
    const adminMsg = document.getElementById("admin-msg");

    if (adminBtn && adminPopup && adminOverlay) {
        adminBtn.addEventListener("click", () => {
            adminPopup.style.display = "block";
            adminOverlay.style.display = "block";
            document.body.classList.add("show-popup");
        });
    }

    const closeAdminPopup = () => {
        document.body.classList.remove("show-popup");
        if (adminPopup) adminPopup.style.display = "none";
        if (adminOverlay) adminOverlay.style.display = "none";
        if (adminMsg) adminMsg.textContent = "";
    };

    if (closeAdmin) closeAdmin.addEventListener("click", closeAdminPopup);
    if (adminOverlay) adminOverlay.addEventListener("click", closeAdminPopup);

    // ===============================
    // SUBMIT LOGIN ADMIN
    // ===============================
    if (adminForm) {
        adminForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const data = new FormData(adminForm);

            try {
                const res = await fetch("/login_admin", {
                    method: "POST",
                    body: data
                });

                const result = await res.json();

                if (result.ok) {
                    window.location.href = "/admin/dashboard";
                } else {
                    adminMsg.textContent = result.msg || "Credenciales inválidas";
                }
            } catch (err) {
                adminMsg.textContent = "Error de conexión con el servidor";
            }
        });
    }

    // ===============================
    // MODAL CONFIRMACIÓN LOGOUT
    // ===============================
    const logoutBtn = document.getElementById("logoutBtn");
    const logoutModal = document.getElementById("logoutModal");
    const cancelLogout = document.getElementById("cancelLogout");
    const confirmLogout = document.getElementById("confirmLogout");

    if (logoutBtn && logoutModal) {
        logoutBtn.addEventListener("click", () => {
            logoutModal.classList.add("active");
        });
    }

    if (cancelLogout) {
        cancelLogout.addEventListener("click", () => {
            logoutModal.classList.remove("active");
        });
    }

    if (confirmLogout) {
        confirmLogout.addEventListener("click", () => {
            window.location.href = "/logout";
        });
    }

    if (logoutModal) {
        logoutModal.addEventListener("click", (e) => {
            if (e.target === logoutModal) {
                logoutModal.classList.remove("active");
            }
        });
    }

    /* =====================================================
       TOGGLE PASSWORD
    ===================================================== */
    document.querySelectorAll(".toggle-password").forEach(icon => {
        icon.addEventListener("click", () => {
            const input = icon.parentElement.querySelector("input");

            if (!input) return;

            input.type = input.type === "password" ? "text" : "password";
            icon.textContent = input.type === "password" ? "visibility" : "visibility_off";
        });
    });

    // ===============================
    // DATOS REALES DEL USUARIO (API)
    // ===============================
    fetch("/api/usuario")
        .then(res => res.json())
        .then(data => {
            if (data.ok) {
                if (nombreUsuario) nombreUsuario.textContent = data.nombre;
                if (correoUsuario) correoUsuario.textContent = data.correo;
            }
        })
        .catch(() => {
            console.warn("No se pudo cargar el usuario");
        });

/* =====================================================
   ESTADÍSTICAS Y GRÁFICAS - MODO MUNDIAL 2026 (API REAL)
===================================================== */



    // ==========================
    // 🔥 ANIMACIÓN TARJETAS
    // ==========================
    const miniCards = document.querySelectorAll(".mini-card");

    miniCards.forEach((card, i) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(25px)";

        setTimeout(() => {
            card.style.transition = "all 0.6s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, i * 150);
    });

    // ==========================
    // 🔢 FUNCIÓN MARCADOR DIGITAL
    // ==========================
    function animarNumero(elemento, valorFinal, sufijo = "") {
        let inicio = 0;
        const duracion = 1200;
        const incremento = valorFinal / (duracion / 16);

        function actualizar() {
            inicio += incremento;

            if (inicio < valorFinal) {
                elemento.textContent = Math.floor(inicio) + sufijo;
                requestAnimationFrame(actualizar);
            } else {
                elemento.textContent = valorFinal + sufijo;
            }
        }

        actualizar();
    }

    // ==========================
// 🚀 FETCH API REAL
// ==========================
fetch("/api/dashboard")
    .then(response => response.json())
    .then(data => {

        // ==========================
        // 📊 ACTUALIZAR MARCADORES
        // ==========================
        const totalEl = document.getElementById("total-participantes");
        const apuestasEl = document.getElementById("mis-apuestas");
        const porcentajeEl = document.getElementById("porcentaje-participacion");

        if (totalEl) animarNumero(totalEl, data.total_participantes);
        if (apuestasEl) animarNumero(apuestasEl, data.mis_apuestas);
        if (porcentajeEl) animarNumero(porcentajeEl, data.porcentaje_participacion, "%");

        // ==========================
        // 🏆 GRÁFICA CAMPEÓN
        // ==========================
        const ctxChampion = document.getElementById("championChart");

        if (ctxChampion && data.campeon) {
            new Chart(ctxChampion, {
                type: "doughnut",
                data: {
                    labels: [
                        data.campeon.nombre,
                        "Otros Equipos"
                    ],
                    datasets: [{
                        data: [
                            data.campeon.votos,
                            data.campeon.otros
                        ],
                        backgroundColor: ["rgb(255, 61, 97)", "#FFD700"],
                        borderWidth: 1,
                        borderColor: "#000"
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: "65%",
                    plugins: {
                        legend: {
                            position: "bottom",
                            labels: {
                                color: "#000000",
                                font: { weight: "bold" },
                                boxWidth: 12
                            }
                        }
                    }
                }
            });
        }

        // ==========================
// 🥇 GRÁFICA RANKING TOP 10 (MINIMAL PRO)
// ==========================
const ctxRanking = document.getElementById("rankingChart");

if (ctxRanking && data.ranking && data.ranking.length > 0) {

    const top5 = data.ranking.slice(0, 5);
    const nombres = top5.map(r => {
        const partes = r.nombre.trim().split(/\s+/);
        const nombre = partes[0] || "";
        const apellido = partes[1] || "";
        return `${nombre} ${apellido}`.trim();
    });
    const puntos = top5.map(r => Number(r.puntos));

    if (window.rankingChartInstance) {
        window.rankingChartInstance.destroy();
    }

    window.rankingChartInstance = new Chart(ctxRanking, {
        type: "bar",
        data: {
            labels: nombres,
            datasets: [{
                data: puntos,
backgroundColor: puntos.map((_, i) => {
    if (i === 0) return "rgba(219, 82, 107, 1)";     // Rosado principal (1°)
    if (i === 1) return "rgba(219, 82, 107, 0.8)";   // Rosado medio (2°)
    if (i === 2) return "rgba(219, 82, 107, 0.6)";   // Rosado suave (3°)
    return "rgba(0,0,0,0.08)";                       // Gris suave
}),
borderColor: puntos.map((_, i) => {
    if (i < 3) return "rgba(219, 82, 107, 1)";
    return "transparent";
}),
borderWidth: puntos.map((_, i) => i < 3 ? 2 : 0),
                borderRadius: 16,
                barThickness: 24
            }]
        },
        options: {
            indexAxis: "y",
            responsive: true,
            maintainAspectRatio: false,

            scales: {
                x: {
                    display: false,   // ❌ Quitamos eje X
                    grid: { display: false }
                },
                y: {
                    ticks: {
                        color: "#000000",
                        font: { weight: "600", size: 13 }
                    },
                    grid: { display: false }
                }
            },

            plugins: {
                legend: { display: false },

                tooltip: {
                    backgroundColor: "#111",
                    titleColor: "#FFD700",
                    bodyColor: "#fff",
                    borderColor: "#FFD700",
                    borderWidth: 1,
                    displayColors: false
                },

datalabels: {
    anchor: "center",
    align: "center",
    formatter: value => value,
    font: context => ({
        weight: "bold",
        size: context.dataIndex < 3 ? 18 : 13
    }),
    color: context => {
        const i = context.dataIndex;
        if (i < 3) return "#111";
        return "#fff";
    }
}
            },

            animation: {
                duration: 1600,
                easing: "easeOutQuart"
            }
        },
        plugins: [ChartDataLabels]
    });
}
    })
    .catch(error => {
        console.error("Error cargando dashboard:", error);
    });
});

