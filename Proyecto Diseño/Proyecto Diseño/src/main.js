/**
 * ChefCollab - Main Frontend Logic
 * Implementación de funcionalidades para el Avance III
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    const path = window.location.pathname;

    if (path.includes('buscador.html')) initBuscador();
    if (path.includes('receta-nueva.html')) initNuevaReceta();
    if (path.includes('Planificador.html') || path.includes('planificador.html')) initPlanificador();
    if (path.includes('retos.html')) initRetos();
    if (path.includes('validacion-recetas.html')) initValidacion();
    if (path.includes('detalle-receta.html')) initDetalleReceta();
});

// --- 1. Utilidades y Navegación ---
function initNavigation() {
    const links = document.querySelectorAll('.chef_nav_links a, .nav-item');
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';
    
    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentFile) {
            link.classList.add('activo', 'is-active');
        }
    });
}

// --- 2. Buscador (Filtro Dinámico y Búsqueda) ---
function initBuscador() {
    const searchInput = document.querySelector('.chef_input_form');
    const grid = document.querySelector('.chef_grid_resultados');
    const items = Array.from(document.querySelectorAll('.chef_tarjeta_resultado'));

    searchInput?.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        items.forEach(item => {
            const title = item.querySelector('h4').textContent.toLowerCase();
            item.style.display = title.includes(term) ? 'block' : 'none';
        });
        
        let noResults = document.getElementById('no-results');
        const hasVisible = items.some(i => i.style.display !== 'none');
        
        if (!hasVisible) {
            if (!noResults) {
                noResults = document.createElement('p');
                noResults.id = 'no-results';
                noResults.textContent = 'No se encontraron recetas con esos ingredientes.';
                noResults.style.gridColumn = '1 / -1';
                noResults.style.textAlign = 'center';
                noResults.style.padding = '20px';
                grid.appendChild(noResults);
            }
        } else if (noResults) {
            noResults.remove();
        }
    });
}

// --- 3. Nueva Receta (Validación y CRUD persistente) ---
function initNuevaReceta() {
    const btnPublish = document.querySelector('.chef_btn_primario');
    const titleInput = document.querySelector('.chef_input_form');
    const categoryTags = document.querySelectorAll('.chef_caja_blanca span[style*="border-radius: 12px"]');
    
    // Interactividad en tags
    categoryTags.forEach(tag => {
        tag.style.cursor = 'pointer';
        tag.addEventListener('click', () => {
            const isSelected = tag.style.background === 'rgb(30, 61, 47)' || tag.style.background === 'var(--forest-deep)';
            tag.style.background = isSelected ? '#eee' : 'var(--forest-deep)';
            tag.style.color = isSelected ? '#333' : 'white';
        });
    });

    btnPublish?.addEventListener('click', () => {
        if (!titleInput.value.trim() || titleInput.value.length < 5) {
            titleInput.style.borderColor = 'var(--terracotta)';
            alert('Por favor, ingresa un título válido (mínimo 5 caracteres).');
            return;
        }

        const selectedTags = Array.from(categoryTags)
            .filter(t => t.style.color === 'white')
            .map(t => t.textContent);

        const recipe = {
            id: Date.now(),
            title: titleInput.value,
            tags: selectedTags,
            ingredients: "Ingredientes personalizados",
            method: "Método de preparación personalizado",
            status: 'Pending',
            date: new Date().toLocaleDateString()
        };

        const recipes = JSON.parse(localStorage.getItem('community_recipes') || '[]');
        recipes.push(recipe);
        localStorage.setItem('community_recipes', JSON.stringify(recipes));

        alert('¡Receta enviada con éxito! Ahora aparece en la sección de validación.');
        window.location.href = 'validacion-recetas.html';
    });
}

// --- 4. Planificador (Edición, Presupuesto y Automatización) ---
function initPlanificador() {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    const progressBar = document.querySelector('div[style*="width: 100%; background: var(--line)"] div');
    const meals = document.querySelectorAll('.chef_caja_blanca div[style*="background: var(--paper)"]');
    
    // Botones por texto
    const btns = Array.from(document.querySelectorAll('button'));
    const btnEditBudget = btns.find(b => b.textContent.includes('Editar presupuesto'));
    const btnAutofill = btns.find(b => b.textContent.includes('Autocompletar menú'));
    const btnExport = btns.find(b => b.textContent.includes('Exportar'));

    btnEditBudget?.addEventListener('click', () => {
        const display = document.querySelector('strong[style*="color: var(--forest-deep)"]');
        const nuevo = prompt('Nuevo presupuesto:', display.textContent.replace(/\D/g, ''));
        if (nuevo && !isNaN(nuevo)) {
            display.textContent = `₡${parseInt(nuevo).toLocaleString()}`;
            alert('Presupuesto actualizado.');
        }
    });

    btnAutofill?.addEventListener('click', () => {
        const platos = ["Gallo Pinto", "Casado", "Pasta Pesto", "Tacos de Pollo", "Sopa Negra", "Ensalada César"];
        meals.forEach(m => {
            const label = m.querySelector('span');
            m.innerHTML = '';
            m.appendChild(label);
            m.appendChild(document.createTextNode(' ' + platos[Math.floor(Math.random() * platos.length)]));
        });
        alert('Menú autocompletado.');
    });

    btnExport?.addEventListener('click', () => {
        const items = Array.from(document.querySelectorAll('li label')).map(l => l.textContent.trim());
        const blob = new Blob([items.join('\n')], {type: 'text/plain'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'lista-compras.txt';
        a.click();
        alert('Exportando lista...');
    });

    meals.forEach(meal => {
        meal.style.cursor = 'pointer';
        meal.addEventListener('click', function(e) {
            if (e.target.tagName === 'SPAN') return;
            const current = this.childNodes[this.childNodes.length-1].textContent.trim();
            const nuevo = prompt('Editar plato:', current);
            if (nuevo) this.childNodes[this.childNodes.length-1].textContent = ' ' + nuevo;
        });
    });

    const updateProgress = () => {
        const total = checkboxes.length;
        const checked = Array.from(checkboxes).filter(c => c.checked).length;
        if (progressBar) progressBar.style.width = `${(checked / total) * 100}%`;
        document.querySelectorAll('span').forEach(s => {
            if (s.textContent.includes(' de ')) s.textContent = `${checked} de ${total}`;
        });
    };
    checkboxes.forEach(cb => cb.addEventListener('change', updateProgress));
}

// --- 5. Retos (Participación, Ranking y Progreso) ---
function initRetos() {
    // 1. Participar o salir del reto principal
    const botonPrincipal = document.querySelector(".reto-principal .chef_btn_primario");
    const textoParticipantes = document.querySelectorAll(".reto-principal p")[1]; 

    if (botonPrincipal) {
        let participando = false;
        const textoOriginal = botonPrincipal.textContent;
        botonPrincipal.addEventListener("click", function (evento) {
            evento.preventDefault();
            participando = !participando;
            if (participando) {
                botonPrincipal.textContent = "Dejar de participar";
                botonPrincipal.style.backgroundColor = "#557b5b";
                if (textoParticipantes) {
                    textoParticipantes.dataset.textoOriginal = textoParticipantes.dataset.textoOriginal || textoParticipantes.textContent;
                    textoParticipantes.textContent = "¡Ya participas en el reto! · " + textoParticipantes.dataset.textoOriginal;
                }
            } else {
                botonPrincipal.textContent = textoOriginal;
                botonPrincipal.style.backgroundColor = "";
                if (textoParticipantes && textoParticipantes.dataset.textoOriginal) {
                    textoParticipantes.textContent = textoParticipantes.dataset.textoOriginal;
                }
            }
        });
    }

    // 2. Botones de los otros retos: permiten apuntarse y salir
    const botonesOtrosRetos = document.querySelectorAll("#otros-retos .chef_btn_secundario");
    botonesOtrosRetos.forEach(function (boton) {
        boton.addEventListener("click", function (evento) {
            evento.preventDefault();
            const tarjeta = boton.closest("div[style*='grid-template-columns']");
            const nombre = tarjeta.querySelector("h4").textContent;
            const yaParticipa = boton.dataset.participando === "si";
            if (yaParticipa) {
                boton.dataset.participando = "no";
                boton.textContent = "Ver reto";
                alert("Has salido del reto: " + nombre);
            } else {
                boton.dataset.participando = "si";
                boton.textContent = "Salir del reto";
                alert("¡Te has unido al reto: " + nombre + "!");
            }
        });
    });

    // 3. Mostrar más posiciones del ranking
    const rankingBox = document.querySelector(".chef_caja_blanca ol").parentElement;
    const enlaceRanking = rankingBox.querySelector(".chef_enlace_card");
    const listaRanking = rankingBox.querySelector("ol");

    if (enlaceRanking && listaRanking) {
        enlaceRanking.addEventListener("click", function (evento) {
            evento.preventDefault();
            const rankingExtra = listaRanking.querySelectorAll(".ranking-extra");
            if (rankingExtra.length > 0) {
                rankingExtra.forEach(el => el.remove());
                enlaceRanking.textContent = "Ver ranking completo";
            } else {
                const nombres = [
                    ["Sofía Vargas", "1.100 pts"],
                    ["Pablo Mora", "980 pts"],
                    ["Elena Castro", "850 pts"]
                ];
                nombres.forEach(function (persona) {
                    const fila = document.createElement("li");
                    fila.className = "ranking-extra";
                    fila.style.padding = "10px 4px";
                    fila.style.borderBottom = "1px solid var(--line)";
                    fila.style.display = "flex";
                    fila.style.justifyContent = "space-between";
                    fila.innerHTML = "<span>" + persona[0] + "</span><strong>" + persona[1] + "</strong>";
                    listaRanking.appendChild(fila);
                });
                enlaceRanking.textContent = "Mostrar menos";
            }
        });
    }

    // 4. Agregar un botón para actualizar el progreso personal
    const actividad = document.querySelector(".chef_caja_blanca[style*='margin-top: 24px']");
    const barraProgreso = actividad?.querySelector("div[style*='background: var(--terracotta)']");
    const textoProgreso = actividad?.querySelector("small");

    if (actividad && barraProgreso && textoProgreso) {
        const botonProgreso = document.createElement("button");
        botonProgreso.textContent = "Completar una receta";
        botonProgreso.className = "chef_btn_primario";
        botonProgreso.type = "button";
        botonProgreso.style.marginTop = "12px";
        actividad.appendChild(botonProgreso);

        let progreso = 67;
        botonProgreso.addEventListener("click", function () {
            progreso = Math.min(progreso + 33, 100);
            barraProgreso.style.width = progreso + "%";
            textoProgreso.textContent = "Progreso: " + progreso + "%";
            if (progreso === 100) {
                botonProgreso.textContent = "Reto completado";
                botonProgreso.disabled = true;
                botonProgreso.style.opacity = "0.7";
                const mensaje = document.createElement("p");
                mensaje.style.fontSize = "12px";
                mensaje.style.color = "var(--olive)";
                mensaje.style.marginTop = "8px";
                mensaje.textContent = "¡Felicidades! Has completado este reto.";
                actividad.appendChild(mensaje);
            }
        });
    }
}

// --- 6. Validación (Sincronización, Solicitud y Eliminación) ---
function initValidacion() {
    const listContainer = document.querySelector('.chef_lista_items');
    const approveBtn = document.querySelector('.chef_btn_primario');
    const requestChangesBtn = document.querySelector('.chef_btn_secundario');
    const actionsArea = document.querySelector('.chef_acciones_pie');
    let recipes = JSON.parse(localStorage.getItem('community_recipes') || '[]');

    // Botón Eliminar
    if (!document.getElementById('btn-eliminar')) {
        const delBtn = document.createElement('button');
        delBtn.id = 'btn-eliminar';
        delBtn.className = 'chef_btn_secundario';
        delBtn.style.background = 'var(--terracotta)';
        delBtn.style.color = 'white';
        delBtn.style.marginLeft = '10px';
        delBtn.textContent = 'Eliminar';
        actionsArea.appendChild(delBtn);
        delBtn.onclick = () => {
            const active = document.querySelector('.chef_lista_items li.activo');
            if (active && confirm('¿Eliminar?')) {
                recipes = recipes.filter(r => r.id != active.dataset.id);
                localStorage.setItem('community_recipes', JSON.stringify(recipes));
                active.remove();
            }
        };
    }

    const loadList = () => {
        const defaults = Array.from(listContainer.querySelectorAll('li')).filter(li => !li.dataset.id);
        listContainer.innerHTML = '';
        defaults.forEach(li => listContainer.appendChild(li));
        recipes.forEach(r => {
            const li = document.createElement('li');
            li.innerHTML = `${r.title} <span style="color: ${r.status==='Approved'?'green':(r.status==='Needs Changes'?'red':'orange')}">${r.status}</span>`;
            li.dataset.id = r.id;
            listContainer.appendChild(li);
        });
        refreshClicks();
    };

    const refreshClicks = () => {
        const items = document.querySelectorAll('.chef_lista_items li');
        items.forEach(item => {
            item.onclick = () => {
                items.forEach(i => i.classList.remove('activo'));
                item.classList.add('activo');
                document.querySelector('.chef_columna_detalle h3').textContent = item.firstChild.textContent.trim();
            };
        });
    };

    approveBtn?.addEventListener('click', () => {
        const active = document.querySelector('.chef_lista_items li.activo');
        if (active) {
            active.querySelector('span').textContent = 'Approved';
            active.querySelector('span').style.color = 'green';
            if (active.dataset.id) {
                recipes = recipes.map(r => r.id == active.dataset.id ? {...r, status: 'Approved'} : r);
                localStorage.setItem('community_recipes', JSON.stringify(recipes));
            }
            alert('Aprobada.');
        }
    });

    requestChangesBtn?.addEventListener('click', () => {
        const active = document.querySelector('.chef_lista_items li.activo');
        const nota = document.querySelector('.chef_textarea_nota').value;
        if (active && nota.trim()) {
            active.querySelector('span').textContent = 'Needs Changes';
            active.querySelector('span').style.color = 'red';
            if (active.dataset.id) {
                recipes = recipes.map(r => r.id == active.dataset.id ? {...r, status: 'Needs Changes'} : r);
                localStorage.setItem('community_recipes', JSON.stringify(recipes));
            }
            alert('Cambios solicitados.');
        } else if (active) alert('Añade una nota.');
    });

    loadList();
}

// --- 7. Detalle Receta (Cálculos Dinámicos y Manipulación DOM) ---
function initDetalleReceta() {
    const portionBtns = document.querySelectorAll('[data-portion]');
    const qtyElements = document.querySelectorAll('[data-ing]');
    const totalDisplay = document.getElementById('total');
    const perPortionDisplay = document.getElementById('por-porcion');

    portionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            portionBtns.forEach(b => b.classList.remove('is-active'));
            btn.classList.add('is-active');

            const portionCount = parseInt(btn.dataset.portion);
            const factor = portionCount / 4; 
            let newTotal = 0;

            qtyElements.forEach(el => {
                const baseQty = parseFloat(el.dataset.qty);
                const baseCost = parseFloat(el.dataset.cost);
                const unitStr = el.dataset.unit || '';
                
                const newQty = baseQty * factor;
                const newCost = baseCost * factor;
                newTotal += newCost;

                const qtySpan = el.querySelector('.ing-qty');
                const costSpan = el.querySelector('.ing-cost');
                
                if (qtySpan) {
                    const units = unitStr.split('|');
                    const unit = units.length > 1 ? (newQty > 1 ? units[1] : units[0]) : unitStr;
                    qtySpan.textContent = `${newQty} ${unit}`;
                }
                if (costSpan) costSpan.textContent = `₡${newCost.toLocaleString()}`;
            });

            if (totalDisplay) totalDisplay.textContent = `₡${newTotal.toLocaleString()}`;
            if (perPortionDisplay) perPortionDisplay.textContent = `₡${Math.round(newTotal / portionCount).toLocaleString()} por porción`;
            const heroPortion = document.getElementById('hero-porciones');
            if (heroPortion) heroPortion.textContent = portionCount;
        });
    });

    // Rating
    const stars = document.querySelectorAll('#stars button');
    stars.forEach(star => {
        star.addEventListener('click', () => {
            const val = parseInt(star.dataset.v);
            stars.forEach((s, i) => s.classList.toggle('on', i < val));
            const feedback = document.getElementById('mi-valoracion');
            if (feedback) feedback.textContent = `¡Gracias por calificar con ${val} estrellas!`;
        });
    });

    // Favoritos
    const favBtn = document.getElementById('fav');
    favBtn?.addEventListener('click', () => {
        const isFav = favBtn.getAttribute('aria-pressed') === 'true';
        favBtn.setAttribute('aria-pressed', !isFav);
        favBtn.querySelector('span').textContent = !isFav ? 'En favoritas' : 'Guardar en favoritas';
        favBtn.style.color = !isFav ? '#e67e22' : '';
    });
}
