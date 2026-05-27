document.addEventListener("DOMContentLoaded", () => {

    let currentLang = "en";
    let baseScore = 50;
    let currentQuizIndex = 0;

    function initEcoMode() {
        const storedMode = localStorage.getItem("ecoMode");
        if (storedMode === "enabled") {
            document.body.setAttribute("data-theme", "dark");
            updateScore(10);
            renderThemeButtonState(true);
        } else {
            renderThemeButtonState(false);
        }
    }

    function updateScore(deltaVal) {
        baseScore = Math.min(100, Math.max(0, baseScore + deltaVal));
        document.getElementById("eco-score-val").textContent = baseScore;
        const bar = document.getElementById("eco-progress-bar");
        bar.style.width = `${baseScore}%`;

        if (baseScore >= 75) {
            bar.style.backgroundColor = "var(--color-eco)";
        } else if (baseScore >= 40) {
            bar.style.backgroundColor = "#eab308";
        } else {
            bar.style.backgroundColor = "var(--color-warn)";
        }
    }

    const localization = {
        en: {
            appSubtitle: "🌱 Each optimized line of code and recovered device is a breath of fresh air for our planet. The digital future will be sustainable, or it won't be.",
            scoreLabel: "Global Eco-Score:",
            t1: "1. Eco-Mode System Preference",
            d1: "Toggle the global application presentation framework to observe instant grid power savings across organic light-emitting diode architectures.",
            btnDark: "Enable Dark Eco-Mode 🌙",
            btnLight: "Disable Dark Eco-Mode ☀️",
            t2: "2. Digital Cloud Infrastructure Quiz",
            d2: "Evaluate systemic common misconceptions regarding decentralized server architecture resource distribution scales.",
            t3: "3. Hardware Lifecycle Optimizer",
            d3: "Mitigate absolute electronic e-waste accumulation strategies. Active system restoration cycles redirect hazardous modular compounds directly away from vulnerable geological topographies.",
            hardwareWhy: "Why does it matter? Manufacturing hardware consumes massive water and energy. Upgrading and repairing extends life cycles, scales down raw material extraction, and blocks heavy chemical elements from reaching vulnerable topographies.",
            btnRep: "Upgrade & Repair Hardware Asset 🔧",
            btnRepDone: "Hardware Asset Optimized & Deployed 🎉",
            badgeWaste: "Status: E-Waste Hazard",
            badgeFixed: "Status: Restored & Certified",
            t4: "4. The Digital Trash Can Cleaner",
            d4: "Input bulk redundant email values present inside your communication nodes to purge system allocation cache loads instantly.",
            trashWhy: "💡 Did you know? Every single email stored in an inbox runs on hard drives inside a datacenter that must stay powered and cooled 24/7. Keeping unread spam, old notifications, or useless attachments forces servers to waste energy unnecessarily. Deleting 100 emails prevents roughly 420g of CO2 equivalent emissions.",
            lblTrash: "Dormant redundant emails count:",
            btnPurge: "Purge Items & Delete 🗑️",
            purgeSummary: "Purge process executed. Cleared items successfully prevented **GRAMS**g of CO2 equivalent emissions.",
            t5: "5. Datacenter Smart Grid Matrix",
            d5: "Hover your cursor across distinct logical segments of the tactical mainframe schematic array to query operational generation modes.",
            matrixWhy: "⚡ Datacenters can balance their power feed using multiple grid setups. Node Alpha simulates clean direct day-power, Node Beta shows heavy fossil fuel dependency (grid penalty), and Node Gamma works through smart kinetic wind capture. Hover below to view telemetry data:",
            mPrompt: "🗺️ [GRID SCHEMATIC MAP]\n  [☀️ Node Alpha] ─── [⚠️ Node Beta] ─── [💨 Node Gamma]\n\n👉 Hover over any infrastructure node above to analyze current operational impact...",
            mSolar: "☀️ SOLAR INFRASTRUCTURE DETECTED [Node Alpha]\n📊 Status: Operational (Clean Energy)\n🌳 Carbon Impact: Neutral (0% Overhead)\n📝 Info: Generating green clean power arrays with zero overhead during sunlight operational intervals. It leverages high-efficiency photovoltaic absorption to power local memory sectors.",
            mFossil: "⚠️ FOSSIL INFRASTRUCTURE DETECTED [Node Beta]\n📊 Status: Critical Overload\n⚠️ Carbon Impact: High Penalty (+25% Overhead)\n📝 Info: High reliance on traditional coal generation profiles. Generating critical carbon overhead penalties. It triggers intensive grid cooling demands due to carbon-heavy manufacturing loops.",
            mWind: "💨 WIND FARM INFRASTRUCTURE DETECTED [Node Gamma]\n📊 Status: Operational (Sustainable Grid)\n🌳 Carbon Impact: Neutral (Optimal Extraction)\n📝 Info: Sustainable turbine array grid connections ensuring optimized atmospheric energy extraction. It continuously stabilizes the internal memory bus with zero emissions.",
            footer: "© 2026 eco-friendly-rca Ecosystem. Engineering Carbon-Neutral Code Platforms.",
            quiz: [
                {
                    q: "Does storing infinite files in the cloud have zero carbon footprint?",
                    a: "Yes, it is entirely virtual",
                    b: "No, data centers consume physical grid energy",
                    correct: "b",
                    ansCorrect: "Correct! Every byte queries vast processing farms demanding heavy electric payloads and active refrigeration grid cooling systems.",
                    ansIncorrect: "Incorrect. Cloud computing depends entirely on mega scale server factories drawing non-stop grid electricity."
                },
                {
                    q: "What is the main environmental impact of sending an email with a heavy attachment?",
                    a: "Data routing and infrastructure storage consume real grid electricity.",
                    b: "It has no impact because it does not use physical paper resources.",
                    correct: "a",
                    ansCorrect: "Correct! Every data packet traveling through global routers demands real, continuous power overhead.",
                    ansIncorrect: "Incorrect. Even without paper, global network hardware draws constant electrical power."
                },
                {
                    q: "Which video streaming setup is more eco-friendly?",
                    a: "Streaming in 4K or Ultra HD parameters.",
                    b: "Streaming in Standard Definition (SD) or High Definition (HD).",
                    correct: "b",
                    ansCorrect: "Correct! Lower resolution drops the data load metrics, decreasing immediate server processing loads.",
                    ansIncorrect: "Incorrect. High resolutions trigger massive bandwidth spikes and heavy server processing strains."
                },
                {
                    q: "What does the concept of 'Dark Data' refer to?",
                    a: "Encrypted structural assets hosted across decentralized hidden web infrastructure.",
                    b: "Unused, forgotten, or redundant data piling up continuously inside data centers.",
                    correct: "b",
                    ansCorrect: "Correct! Millions of forgotten digital assets draw active grid energy to remain stored for no practical reason.",
                    ansIncorrect: "Incorrect. Dark data represents abandoned records, old backups, and digital garbage drawing grid power."
                },
                {
                    q: "How does Dark Mode on an OLED screen help the environment?",
                    a: "It turns off individual pixels directly, dropping the active device energy draw.",
                    b: "It only modifies localized color values without altering hardware energy metrics.",
                    correct: "a",
                    ansCorrect: "Correct! OLED panels power pixels individually; absolute black turns them off completely, saving grid juice.",
                    ansIncorrect: "Incorrect. Lowering brightness or displaying true blacks drops the physical power consumption of the panel."
                }
            ]
        },
        es: {
            appSubtitle: "🌱 Cada línea de código optimizada y cada dispositivo recuperado es un respiro para nuestro planeta. El futuro digital será sostenible o no será.",
            scoreLabel: "Eco-Score Global:",
            t1: "1. Preferencia de Sistema Eco-Mode",
            d1: "Cambia la interfaz de la aplicación para observar ahorros de energía instantáneos en arquitecturas de pantallas OLED.",
            btnDark: "Activar Modo Eco-Oscuro 🌙",
            btnLight: "Desactivar Modo Eco-Oscuro ☀️",
            t2: "2. Quiz de Infraestructura en la Nube",
            d2: "Evalúa los conceptos erróneos más comunes sobre las escalas de distribución de recursos de los servidores.",
            t3: "3. Optimizador de Ciclo de Vida del Hardware",
            d3: "Mitiga la acumulación de chatarra electrónica. El reacondicionamiento desvía los residuos de metales pesados de los ecosistemas críticos.",
            hardwareWhy: "¿Por qué es importante? Fabricar hardware consume agua y energía masiva. Reparar extiende su ciclo de vida útil, disminuye la extracción minera y evita que componentes tóxicos se filtren en la naturaleza.",
            t4: "4. Limpiador Digital de Papelera",
            d4: "Introduce la cantidad de correos redundantes en tu bandeja para purgar las cargas de almacenamiento al instante.",
            trashWhy: "💡 ¿Por qué es importante? Cada correo electrónico que guardamos ocupa espacio físico en discos duros dentro de un centro de datos que consume luz y refrigeración las 24 horas del día. Mantener spam acumulado, notificaciones viejas o adjuntos inútiles obliga a los servidores a consumir energía innecesaria. Borrar 100 correos ahorra aprox. 420g de CO2.",
            lblTrash: "Cantidad de correos basura durmientes:",
            btnPurge: "Purgar Elementos y Eliminar 🗑️",
            purgeSummary: "Proceso ejecutado. La limpieza evitó con éxito **GRAMS**g de emisiones equivalentes de CO2.",
            t5: "5. Matriz Inteligente de Centros de Datos",
            d5: "Pasa el cursor por los distintos segmentos lógicos del esquema técnico para consultar los modos de generación operativa.",
            matrixWhy: "⚡ Los centros de datos distribuyen sus cargas eléctricas según las redes disponibles. El Nodo Alpha simula captación solar diurna directa, el Nodo Beta representa una dependencia fósil crítica y el Nodo Gamma opera con energía eólica. Pasa el cursor abajo para ver la telemetría gráfica:",
            mPrompt: "🗺️ [MAPA ESQUEMÁTICO DE RED]\n  [☀️ Nodo Alpha] ─── [⚠️ Nodo Beta] ─── [💨 Nodo Gamma]\n\n👉 Pasa el ratón sobre cualquiera de los nodos de arriba para analizar su impacto en tiempo real...",
            mSolar: "☀️ INFRAESTRUCTURA SOLAR DETECTADA [Nodo Alpha]\n📊 Estado: Operativo (Energía Limpia)\n🌳 Impacto de Carbono: Neutral (0% Penalización)\n📝 Info: Generación de energía limpia y verde con impacto cero durante intervalos de luz solar. Utiliza absorción fotovoltaica de alta eficiencia para alimentar los sectores lógicos de almacenamiento temporal.",
            mFossil: "⚠️ INFRAESTRUCTURA FÓSIL DETECTADA [Nodo Beta]\n📊 Estado: Sobrecarga Crítica\n⚠️ Impacto de Carbono: Penalización Alta (+25% Emisiones)\n📝 Info: Alta dependencia del carbón. Genera penalizaciones críticas de emisiones contaminantes. Requiere sistemas de refrigeración activa masiva debido a los picos térmicos que genera la red tradicional.",
            mWind: "💨 INFRAESTRUCTURA EÓLICA DETECTADA [Nodo Gamma]\n📊 Estado: Operativo (Red Sostenible)\n🌳 Impacto de Carbono: Neutral (Extracción Óptima)\n📝 Info: Turbinas sostenibles que aseguran la extracción limpia de energía atmosférica. Equilibra de forma óptima el bus de transferencia de datos sin emitir gases de efecto invernadero.",
            footer: "© 2026 eco-friendly-rca Ecosystem. Ingeniería de Plataformas con Código de Carbono Neutral."
        }
    };

    localization.es.quiz = [
        {
            q: "¿Almacenar archivos infinitos en la nube tiene una huella de carbono cero?",
            a: "Sí, es completamente virtual",
            b: "No, los centros de datos consumen energía física",
            correct: "b",
            ansCorrect: "¡Correcto! Cada byte consulta granjas de procesamiento masivas que exigen alta carga eléctrica y refrigeración activa.",
            ansIncorrect: "Incorrecto. La computación en la nube depende de factorías de servidores a mega escala que consumen electricidad sin parar."
        },
        {
            q: "¿Cuál es el principal impacto ambiental de enviar un correo con un archivo adjunto pesado?",
            a: "El viaje de los datos por la red y su almacenamiento consumen electricidad.",
            b: "No tiene impacto porque no se gasta papel físico.",
            correct: "a",
            ansCorrect: "¡Correcto! El tránsito de datos por la red y los servidores requiere un consumo eléctrico real y constante.",
            ansIncorrect: "Incorrecto. Aunque no uses papel, el procesamiento del router y el almacenamiento generan emisiones de CO2."
        },
        {
            q: "¿Qué configuración de reproducción de video es más ecológica?",
            a: "Ver contenidos en 4K o Ultra HD siempre que se pueda.",
            b: "Ver contenidos en Definición Estándar (SD) o Alta Definición (HD).",
            correct: "b",
            ansCorrect: "¡Correcto! Reducir la resolución disminuye drásticamente el volumen de datos transferidos, ahorrando energía.",
            ansIncorrect: "Incorrecto. Las resoluciones ultra altas exigen un procesamiento y un ancho de banda masivo en los servidores."
        },
        {
            q: "¿A qué se refiere el concepto de 'Datos Oscuros' (Dark Data)?",
            a: "A los datos que se almacenan en la internet profunda o dark web.",
            b: "A los datos almacenados que están duplicados, obsoletos o que nunca más se usarán.",
            correct: "b",
            ansCorrect: "¡Correcto! Millones de archivos olvidados siguen consumiendo energía de mantenimiento en los servidores sin ningún fin.",
            ansIncorrect: "Incorrecto. Se refiere a la basura digital que acumulamos (copias de seguridad viejas, fotos borrosas, etc.)."
        },
        {
            q: "¿Cómo ayuda el Modo Oscuro de una pantalla OLED al medio ambiente?",
            a: "Reduce directamente el consumo eléctrico al apagar físicamente los píxeles negros.",
            b: "Solo cambia la estética visual sin alterar el consumo de energía.",
            correct: "a",
            ansCorrect: "¡Correcto! Las pantallas OLED iluminan cada píxel por separado; el negro puro apaga el píxel consumiendo cero energía.",
            ansIncorrect: "Incorrecto. El modo oscuro disminuye la demanda eléctrica inmediata del dispositivo al mitigar la retroiluminación."
        }
    ];

    function renderQuizQuestion() {
        const data = localization[currentLang];
        const currentQuiz = data.quiz[currentQuizIndex];
        
        document.getElementById("quiz-q1").textContent = currentQuiz.q;
        document.getElementById("opt-q1-a").textContent = currentQuiz.a;
        document.getElementById("opt-q1-b").textContent = currentQuiz.b;
    }

    function applyLocalization() {
        const data = localization[currentLang];
        document.getElementById("txt-app-subtitle").textContent = data.appSubtitle;
        document.getElementById("txt-score-label").textContent = data.scoreLabel;
        document.getElementById("title-int-1").textContent = data.t1;
        document.getElementById("desc-int-1").textContent = data.d1;
        document.getElementById("title-int-2").textContent = data.t2;
        document.getElementById("desc-int-2").textContent = data.d2;
        
        document.getElementById("title-int-3").textContent = data.t3;
        document.getElementById("desc-int-3").textContent = data.d3;
        
        let whyContainer = document.getElementById("hardware-why");
        if (!whyContainer) {
            whyContainer = document.createElement("p");
            whyContainer.id = "hardware-why";
            whyContainer.style.fontSize = "0.9rem";
            whyContainer.style.marginTop = "8px";
            whyContainer.style.fontStyle = "italic";
            whyContainer.style.opacity = "0.8";
            const descNode = document.getElementById("desc-int-3");
            descNode.parentNode.insertBefore(whyContainer, descNode.nextSibling);
        }
        whyContainer.textContent = data.hardwareWhy;

        document.getElementById("title-int-4").textContent = data.t4;
        document.getElementById("desc-int-4").textContent = data.d4;

        let trashWhyContainer = document.getElementById("trash-why");
        if (!trashWhyContainer) {
            trashWhyContainer = document.createElement("p");
            trashWhyContainer.id = "trash-why";
            trashWhyContainer.style.fontSize = "0.9rem";
            trashWhyContainer.style.marginTop = "8px";
            trashWhyContainer.style.marginBottom = "14px";
            trashWhyContainer.style.opacity = "0.9";
            trashWhyContainer.style.lineHeight = "1.4";
            const descNode4 = document.getElementById("desc-int-4");
            descNode4.parentNode.insertBefore(trashWhyContainer, descNode4.nextSibling);
        }
        trashWhyContainer.textContent = data.trashWhy;

        lblTrash.textContent = data.lblTrash;
        document.getElementById("purge-btn").textContent = data.btnPurge;
        document.getElementById("title-int-5").textContent = data.t5;
        document.getElementById("desc-int-5").textContent = data.d5;

        let matrixWhyContainer = document.getElementById("matrix-why");
        if (!matrixWhyContainer) {
            matrixWhyContainer = document.createElement("p");
            matrixWhyContainer.id = "matrix-why";
            matrixWhyContainer.style.fontSize = "0.9rem";
            matrixWhyContainer.style.marginTop = "8px";
            matrixWhyContainer.style.marginBottom = "14px";
            matrixWhyContainer.style.opacity = "0.9";
            matrixWhyContainer.style.lineHeight = "1.4";
            const descNode5 = document.getElementById("desc-int-5");
            descNode5.parentNode.insertBefore(matrixWhyContainer, descNode5.nextSibling);
        }
        matrixWhyContainer.textContent = data.matrixWhy;

        document.getElementById("txt-footer-info").textContent = data.footer;

        const themeBtn = document.getElementById("theme-btn");
        const isDark = document.body.getAttribute("data-theme") === "dark";
        themeBtn.textContent = isDark ? data.btnLight : data.btnDark;

        const repBtn = document.getElementById("repair-btn");
        if (repBtn.disabled) {
            repBtn.textContent = data.btnRepDone;
        } else {
            repBtn.textContent = data.btnRep;
        }

        const badge = document.getElementById("hardware-status");
        if (badge.classList.contains("state-danger")) {
            badge.textContent = data.badgeWaste;
        } else {
            badge.textContent = data.badgeFixed;
        }

        const feedback = document.getElementById("quiz-feedback");
        if (!feedback.classList.contains("hidden")) {
            const currentQuiz = data.quiz[currentQuizIndex];
            const isCorrect = feedback.classList.contains("success-panel");
            feedback.textContent = isCorrect ? currentQuiz.ansCorrect : currentQuiz.ansIncorrect;
        }

        const purgeSummary = document.getElementById("purge-summary");
        if (!purgeSummary.classList.contains("hidden")) {
            const currentGrams = purgeSummary.getAttribute("data-grams") || "0";
            purgeSummary.innerHTML = data.purgeSummary.replace("**GRAMS**", currentGrams);
        }

        const matrixPanel = document.getElementById("matrix-panel");
        matrixPanel.style.whiteSpace = "pre-wrap"; 
        const activeType = matrixPanel.getAttribute("data-active-node");
        if (activeType) {
            if (activeType === "solar") matrixPanel.textContent = data.mSolar;
            if (activeType === "fossil") matrixPanel.textContent = data.mFossil;
            if (activeType === "wind") matrixPanel.textContent = data.mWind;
        } else {
            matrixPanel.textContent = data.mPrompt;
        }

        renderQuizQuestion();
    }

    function renderThemeButtonState(isDark) {
        const data = localization[currentLang];
        document.getElementById("theme-btn").textContent = isDark ? data.btnLight : data.btnDark;
    }

    document.getElementById("lang-btn").addEventListener("click", () => {
        currentLang = currentLang === "en" ? "es" : "en";
        applyLocalization();
    });

    document.getElementById("theme-btn").addEventListener("click", () => {
        const body = document.body;
        const isCurrentlyDark = body.getAttribute("data-theme") === "dark";

        if (isCurrentlyDark) {
            body.removeAttribute("data-theme");
            localStorage.setItem("ecoMode", "disabled");
            updateScore(-10);
            renderThemeButtonState(false);
        } else {
            body.setAttribute("data-theme", "dark");
            localStorage.setItem("ecoMode", "enabled");
            updateScore(10);
            renderThemeButtonState(true);
        }
    });

    const quizButtons = document.querySelectorAll(".quiz-opt");
    const feedbackBox = document.getElementById("quiz-feedback");

    quizButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const data = localization[currentLang];
            const currentQuiz = data.quiz[currentQuizIndex];
            const chosenOption = btn.getAttribute("id") === "opt-q1-a" ? "a" : "b";
            const isCorrect = chosenOption === currentQuiz.correct;
            
            feedbackBox.classList.remove("hidden", "success-panel", "danger-panel");

            if (isCorrect) {
                feedbackBox.classList.add("success-panel");
                feedbackBox.textContent = currentQuiz.ansCorrect;
                updateScore(15);
            } else {
                feedbackBox.classList.add("danger-panel");
                feedbackBox.textContent = currentQuiz.ansIncorrect;
                updateScore(-10);
            }

            setTimeout(() => {
                feedbackBox.classList.add("hidden");
                currentQuizIndex = (currentQuizIndex + 1) % data.quiz.length;
                renderQuizQuestion();
            }, 4000);
        });
    });

    const repairBtn = document.getElementById("repair-btn");
    const hardwareImg = document.getElementById("hardware-img");
    const hardwareStatus = document.getElementById("hardware-status");

    repairBtn.addEventListener("click", () => {
        hardwareImg.src = "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=600&auto=format&fit=crop";
        hardwareImg.alt = "Restored and highly efficient computing station asset";

        hardwareStatus.className = "ui-badge state-success";
        hardwareStatus.textContent = localization[currentLang].badgeFixed;

        repairBtn.textContent = localization[currentLang].btnRepDone;
        repairBtn.disabled = true;
        repairBtn.style.opacity = "0.5";
        repairBtn.style.cursor = "not-allowed";

        updateScore(15);
    });

    const purgeBtn = document.getElementById("purge-btn");
    const trashInput = document.getElementById("trash-count");
    const viewport = document.getElementById("trash-canvas");
    const purgeSummary = document.getElementById("purge-summary");

    purgeBtn.addEventListener("click", () => {
        const quantity = Math.min(100, Math.max(0, parseInt(trashInput.value))) || 0;
        viewport.innerHTML = ""; 

        if (quantity === 0) return;

        for (let i = 0; i < quantity; i++) {
            const envelope = document.createElement("span");
            envelope.className = "envelope-node";
            envelope.textContent = "✉️";

            const randomX = Math.floor(Math.random() * (viewport.clientWidth - 20));
            const randomY = Math.floor(Math.random() * (viewport.clientHeight - 20));
            const randomDelay = Math.random() * 0.4;

            envelope.style.left = `${randomX}px`;
            envelope.style.top = `${randomY}px`;
            envelope.style.animationDelay = `${randomDelay}s`;

            viewport.appendChild(envelope);

            setTimeout(() => {
                if (envelope.parentNode === viewport) {
                    viewport.removeChild(envelope);
                }
            }, 1200);
        }

        const calculatedSavedGrams = (quantity * 4.2).toFixed(1);
        purgeSummary.setAttribute("data-grams", calculatedSavedGrams);
        purgeSummary.innerHTML = localization[currentLang].purgeSummary.replace("**GRAMS**", calculatedSavedGrams);
        purgeSummary.classList.remove("hidden");

        updateScore(10);
    });

    const matrixNodes = document.querySelectorAll(".matrix-node");
    const readoutPanel = document.getElementById("matrix-panel");

    matrixNodes.forEach(node => {
        node.addEventListener("mouseover", () => {
            const type = node.getAttribute("data-type");
            readoutPanel.setAttribute("data-active-node", type);

            node.style.transform = "scale(1.08)";

            if (type === "solar") {
                readoutPanel.textContent = localization[currentLang].mSolar;
            } else if (type === "fossil") {
                readoutPanel.textContent = localization[currentLang].mFossil;
            } else if (type === "wind") {
                readoutPanel.textContent = localization[currentLang].mWind;
            }
        });

        node.addEventListener("mouseout", () => {
            readoutPanel.removeAttribute("data-active-node");
            readoutPanel.textContent = localization[currentLang].mPrompt;
            node.style.transform = "scale(1)";
        });
    });

    initEcoMode();
    applyLocalization();
});
