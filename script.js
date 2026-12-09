
const movies = [
  { title: "Steamboat Willie", year: 1928, type: "Curta-metragem", description: "Curta histórico que marcou a estreia de Mickey Mouse com som sincronizado." },
  { title: "Os Três Porquinhos", year: 1933, type: "Curta-metragem", description: "Um clássico curta-metragem protagonizado por três porquinhos." },
  { title: "Branca de Neve e os Sete Anões", year: 1937, type: "Filme Disney", description: "O primeiro longa-metragem animado da Disney." },
  { title: "Pinóquio", year: 1940, type: "Filme Disney", description: "Um boneco de madeira sonha em se tornar um menino de verdade." },
  { title: "Fantasia", year: 1940, type: "Filme Disney", description: "Uma combinação de animação clássica e música erudita." },
  { title: "Dumbo", year: 1941, type: "Filme Disney", description: "Um pequeno elefante descobre que suas grandes orelhas são especiais." },
  { title: "Bambi", year: 1942, type: "Filme Disney", description: "A emocionante jornada de um jovem cervo pela floresta." },
  { title: "Cinderela", year: 1950, type: "Filme Disney", description: "Uma jovem sonha com uma vida melhor e encontra seu destino." },
  { title: "Alice no País das Maravilhas", year: 1951, type: "Filme Disney", description: "Alice descobre um mundo fantástico e cheio de surpresas." },
  { title: "Peter Pan", year: 1953, type: "Filme Disney", description: "Uma aventura na Terra do Nunca com Peter Pan e Sininho." },
  { title: "A Dama e o Vagabundo", year: 1955, type: "Filme Disney", description: "Uma história de amor entre dois cães de mundos diferentes." },
  { title: "A Bela Adormecida", year: 1959, type: "Filme Disney", description: "Uma princesa enfrenta uma antiga maldição." },
  { title: "101 Dálmatas", year: 1961, type: "Filme Disney", description: "Uma família de dálmatas enfrenta os planos de Cruella." },
  { title: "A Espada Era a Lei", year: 1963, type: "Filme Disney", description: "A história do jovem Arthur e sua jornada para se tornar rei." },
  { title: "Mogli: O Menino Lobo", year: 1967, type: "Filme Disney", description: "Mogli cresce na selva ao lado de seus amigos animais." },
  { title: "Aristogatas", year: 1970, type: "Filme Disney", description: "Uma família de gatos vive uma aventura pelas ruas de Paris." },
  { title: "Robin Hood", year: 1973, type: "Filme Disney", description: "Uma aventura divertida protagonizada por animais." },
  { title: "Bernardo e Bianca", year: 1977, type: "Filme Disney", description: "Dois ratinhos embarcam em uma missão de resgate." },
  { title: "O Cão e a Raposa", year: 1981, type: "Filme Disney", description: "Uma amizade que supera as diferenças." },
  { title: "O Caldeirão Mágico", year: 1985, type: "Filme Disney", description: "Um jovem tenta impedir que um poderoso caldeirão caia nas mãos do mal." },
  { title: "As Peripécias do Ratinho Detetive", year: 1986, type: "Filme Disney", description: "Um pequeno detetive enfrenta um grande mistério em Londres." },
  { title: "Oliver e Sua Turma", year: 1988, type: "Filme Disney", description: "Um gatinho órfão encontra uma família inesperada em Nova York." },
  { title: "A Pequena Sereia", year: 1989, type: "Filme Disney", description: "Ariel sonha em conhecer o mundo dos humanos." },
  { title: "A Bela e a Fera", year: 1991, type: "Filme Disney", description: "Bela descobre que a verdadeira beleza está no interior." },
  { title: "Aladdin", year: 1992, type: "Filme Disney", description: "Um jovem encontra uma lâmpada mágica e conhece um gênio extraordinário." },
  { title: "O Rei Leão", year: 1994, type: "Filme Disney", description: "Simba precisa enfrentar seu passado e assumir seu lugar como rei." },
  { title: "Pocahontas", year: 1995, type: "Filme Disney", description: "Uma jovem vive uma história de encontros e descobertas." },
  { title: "O Corcunda de Notre Dame", year: 1996, type: "Filme Disney", description: "Quasímodo vive uma jornada de amizade e aceitação em Paris." },
  { title: "Hércules", year: 1997, type: "Filme Disney", description: "O filho de Zeus busca provar que é um verdadeiro herói." },
  { title: "Mulan", year: 1998, type: "Filme Disney", description: "Uma jovem assume uma identidade secreta para proteger sua família." },
  { title: "Tarzan", year: 1999, type: "Filme Disney", description: "Criado na selva, Tarzan descobre suas origens e seu lugar no mundo." },
  { title: "A Nova Onda do Imperador", year: 2000, type: "Filme Disney", description: "Um imperador é transformado em lhama e vive uma aventura inesperada." },
  { title: "Atlantis: O Reino Perdido", year: 2001, type: "Filme Disney", description: "Uma expedição parte em busca da lendária cidade de Atlântida." },
  { title: "Lilo & Stitch", year: 2002, type: "Filme Disney", description: "Uma menina havaiana faz amizade com um extraterrestre muito especial." },
  { title: "Irmão Urso", year: 2003, type: "Filme Disney", description: "Um jovem é transformado em urso e aprende importantes lições." },
  { title: "Nem Que a Vaca Tussa", year: 2004, type: "Filme Disney", description: "Três vacas embarcam em uma aventura para salvar sua fazenda." },
  { title: "O Galinho Chicken Little", year: 2005, type: "Filme Disney", description: "Um pequeno galinho tenta provar que o céu está caindo." },
  { title: "Bolt: Supercão", year: 2008, type: "Filme Disney", description: "Um cachorro que acredita ter superpoderes descobre o mundo real." },
  { title: "A Princesa e o Sapo", year: 2009, type: "Filme Disney", description: "Tiana sonha em abrir seu próprio restaurante em Nova Orleans." },
  { title: "Enrolados", year: 2010, type: "Filme Disney", description: "Rapunzel deixa sua torre e descobre um mundo cheio de aventuras." },
  { title: "O Ursinho Pooh", year: 2011, type: "Filme Disney", description: "Pooh e seus amigos vivem novas aventuras no Bosque dos Cem Acres." },
  { title: "Detona Ralph", year: 2012, type: "Filme Disney", description: "Um vilão de videogame deseja provar que também pode ser um herói." },
  { title: "Frozen: Uma Aventura Congelante", year: 2013, type: "Filme Disney", description: "Anna parte em uma jornada para encontrar sua irmã Elsa." },
  { title: "Operação Big Hero", year: 2014, type: "Filme Disney", description: "Hiro e o robô Baymax formam uma equipe para proteger sua cidade." },
  { title: "Zootopia: Essa Cidade é o Bicho", year: 2016, type: "Filme Disney", description: "Uma coelha policial e uma raposa investigam um grande mistério." },
  { title: "Moana: Um Mar de Aventuras", year: 2016, type: "Filme Disney", description: "Moana atravessa o oceano para salvar seu povo." },
  { title: "WiFi Ralph", year: 2018, type: "Filme Disney", description: "Ralph e Vanellope exploram o universo da internet." },
  { title: "Frozen 2", year: 2019, type: "Filme Disney", description: "Elsa e Anna partem em uma jornada para descobrir os segredos do passado." },
  { title: "Raya e o Último Dragão", year: 2021, type: "Filme Disney", description: "Raya procura o último dragão para restaurar a união de seu reino." },
  { title: "Encanto", year: 2021, type: "Filme Disney", description: "Mirabel tenta descobrir o segredo de sua família extraordinária." },
  { title: "Mundo Estranho", year: 2022, type: "Filme Disney", description: "Uma família de exploradores descobre um mundo misterioso." },
  { title: "Wish: O Poder dos Desejos", year: 2023, type: "Filme Disney", description: "Asha faz um pedido às estrelas e descobre o poder dos desejos." },
  { title: "Moana 2", year: 2024, type: "Filme Disney", description: "Moana embarca em uma nova aventura pelos mares da Oceania." },
  { title: "Zootopia 2", year: 2025, type: "Filme Disney", description: "Judy Hopps e Nick Wilde retornam para uma nova investigação em Zootopia." }
];

// Elementos
const timelineContent = document.getElementById("timelineContent");
const searchInput = document.getElementById("searchInput");
const decadeFilter = document.getElementById("decadeFilter");
const emptyMessage = document.getElementById("emptyMessage");

const movieModal = document.getElementById("movieModal");
const movieDetails = document.getElementById("movieDetails");
const closeModal = document.getElementById("closeModal");

let previousCard = null;

// Remove apenas registros com mesmo título e ano
const seen = new Set();

const cleanMovies = movies.filter(movie => {
  const key = `${movie.title.trim().toLocaleLowerCase("pt-BR")}|${movie.year}`;

  if (seen.has(key)) return false;

  seen.add(key);
  return true;
});

movies.splice(0, movies.length, ...cleanMovies);

// Década
function getDecade(year) {
  return Math.floor(year / 10) * 10;
}

// Proteção de texto
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

// Preencher filtro
function populateDecadeFilter() {
  const decades = [...new Set(
    movies.map(movie => getDecade(movie.year))
  )].sort((a, b) => a - b);

  decadeFilter.innerHTML =
    '<option value="all">Todas as décadas</option>';

  decades.forEach(decade => {
    const option = document.createElement("option");
    option.value = decade;
    option.textContent = `${decade}s`;
    decadeFilter.appendChild(option);
  });
}

// Renderizar catálogo
function renderTimeline() {
  const searchTerm = searchInput.value
    .trim()
    .toLocaleLowerCase("pt-BR");

  const selectedDecade = decadeFilter.value;

  const filteredMovies = movies
    .filter(movie => {
      const matchesSearch =
        movie.title.toLocaleLowerCase("pt-BR").includes(searchTerm) ||
        movie.description.toLocaleLowerCase("pt-BR").includes(searchTerm) ||
        String(movie.year).includes(searchTerm);

      const matchesDecade =
        selectedDecade === "all" ||
        String(getDecade(movie.year)) === selectedDecade;

      return matchesSearch && matchesDecade;
    })
    .sort((a, b) => a.year - b.year);

  const grouped = {};

  filteredMovies.forEach(movie => {
    const decade = getDecade(movie.year);
    if (!grouped[decade]) grouped[decade] = [];
    grouped[decade].push(movie);
  });

  timelineContent.innerHTML = "";

  Object.entries(grouped).forEach(([decade, decadeMovies]) => {
    const section = document.createElement("section");
    section.className = "decade-section";

    const heading = document.createElement("div");
    heading.className = "decade-heading";

    const title = document.createElement("h3");
    title.textContent = `${decade}s`;

    const count = document.createElement("span");
    count.textContent =
      `${decadeMovies.length} ${decadeMovies.length === 1 ? "filme" : "filmes"}`;

    heading.append(title, count);

    const grid = document.createElement("div");
    grid.className = "items-grid";

    decadeMovies.forEach(movie => {
      const index = movies.indexOf(movie);

      const card = document.createElement("article");
      card.className = "media-card";
      card.dataset.index = index;
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Ver detalhes de ${movie.title}`);

      card.innerHTML = `
        <div class="media-info">
          <span class="media-type">${escapeHTML(movie.type)}</span>
          <h4>${escapeHTML(movie.title)}</h4>
          <p>${movie.year}</p>
          <span class="open-label">VER DETALHES →</span>
        </div>
      `;

      grid.appendChild(card);
    });

    section.append(heading, grid);
    timelineContent.appendChild(section);
  });

  emptyMessage.hidden = filteredMovies.length !== 0;
}

// Abrir detalhes
function openMovie(index) {
  const movie = movies[index];
  if (!movie) return;

  previousCard = timelineContent.querySelector(
    `.media-card[data-index="${index}"]`
  );

  movieDetails.innerHTML = `
    <div class="detail-layout">
      <div class="detail-info">
        <span class="media-type">${escapeHTML(movie.type)}</span>
        <h2>${escapeHTML(movie.title)}</h2>
        <span class="detail-year">${movie.year}</span>
        <p>${escapeHTML(movie.description)}</p>
      </div>
    </div>
  `;

  movieModal.classList.add("active");
  movieModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  closeModal.focus();
}

// Fechar detalhes
function hideModal() {
  movieModal.classList.remove("active");
  movieModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (previousCard && previousCard.isConnected) {
    previousCard.focus();
  }
}

// Eventos
searchInput.addEventListener("input", renderTimeline);
decadeFilter.addEventListener("change", renderTimeline);

timelineContent.addEventListener("click", event => {
  const card = event.target.closest(".media-card");
  if (card) openMovie(Number(card.dataset.index));
});

timelineContent.addEventListener("keydown", event => {
  const card = event.target.closest(".media-card");

  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openMovie(Number(card.dataset.index));
  }
});

closeModal.addEventListener("click", hideModal);

movieModal.addEventListener("click", event => {
  if (event.target === movieModal) hideModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && movieModal.classList.contains("active")) {
    hideModal();
  }
});

// Inicialização
populateDecadeFilter();
renderTimeline();
