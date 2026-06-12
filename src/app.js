// ─────────────────────────────────────────────────────────────────────────────
// CONTRATOS — edite aqui para adicionar ou remover contratos.
// Apenas os campos fixos do contrato: br, uf, kmInicial, kmFinal.
// Fase, tipo, disciplina e versao sao escolhidos livremente pelo usuario.
// ─────────────────────────────────────────────────────────────────────────────
const projetos = {
  pav020ba: {
    label: "Pavimentacao - BR-020/BA",
    br: "020",
    uf: "BA",
    kmInicial: "30",
    kmFinal: "150"
  },
  dre101rj: {
    label: "Drenagem e OAC - BR-101/RJ",
    br: "101",
    uf: "RJ",
    kmInicial: "0",
    kmFinal: "80"
  },
  gmt116mg: {
    label: "Geometrico - BR-116/MG",
    br: "116",
    uf: "MG",
    kmInicial: "10",
    kmFinal: "95"
  },
  orc230pb: {
    label: "Orcamento - BR-230/PB",
    br: "230",
    uf: "PB",
    kmInicial: "50",
    kmFinal: "120"
  },
  personalizado: {
    label: "Personalizado"
  }
};

const fases = {
  FP: "Fase Preliminar",
  PB: "Projeto Basico",
  PE: "Projeto Executivo"
};

const tipos = {
  MNT: "Manutencao",
  RST: "Restauracao",
  IMP: "Implantacao",
  ADQ: "Adequacao"
};

const disciplinas = {
  GEO: "Estudo Geologico",
  GTC: "Estudo Geotecnico",
  HID: "Estudo Hidrologico",
  TOP: "Estudo Topografico",
  TRF: "Estudo de Trafego",
  TRC: "Estudo de Tracado",
  CCA: "Caracterizacao e Cadastro Ambiental",
  GMT: "Projeto Geometrico",
  TER: "Projeto de Terraplenagem",
  CAM: "Projeto de Componente Ambiental e Paisagismo",
  DRE: "Projeto de Drenagem e OAC",
  PAV: "Projeto de Pavimentacao",
  ILU: "Projeto de Iluminacao",
  SIN: "Projeto de Sinalizacao",
  OCP: "Projeto de Obras Complementares",
  CON: "Projeto de Contencoes",
  OAE: "Projeto de OAE",
  PAS: "Projeto de Passarelas",
  ORC: "Orcamento e Plano de Execucao",
  DES: "Estudo Preliminar de Desapropriacao",
  REA: "Estudos Previos para Programas de Remocao e Reassentamento"
};

const ufs = new Set([
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG",
  "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"
]);

const fields = {
  projeto: document.querySelector("#projeto"),
  fase: document.querySelector("#fase"),
  tipo: document.querySelector("#tipo"),
  disciplina: document.querySelector("#disciplina"),
  br: document.querySelector("#br"),
  uf: document.querySelector("#uf"),
  kmInicial: document.querySelector("#kmInicial"),
  kmFinal: document.querySelector("#kmFinal"),
  versao: document.querySelector("#versao")
};

const generatedName = document.querySelector("#generatedName");
const generatorFeedback = document.querySelector("#generatorFeedback");
const copyButton = document.querySelector("#copyButton");
const clearButton = document.querySelector("#clearButton");
const nameToValidate = document.querySelector("#nameToValidate");
const validateButton = document.querySelector("#validateButton");
const validationResult = document.querySelector("#validationResult");

function fillSelect(select, options) {
  Object.entries(options).forEach(([code, optionData]) => {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = typeof optionData === "string" ? `${code} - ${optionData}` : optionData.label;
    select.appendChild(option);
  });
}

function onlyDigits(value) {
  return value.replace(/\D/g, "");
}

function normalizeKm(value) {
  return value.trim().replace(",", ".");
}

function normalizeVersion(value) {
  const number = onlyDigits(value);
  return number ? `V${Number(number)}` : "";
}

function buildName() {
  const br = onlyDigits(fields.br.value).padStart(3, "0").slice(0, 3);
  const uf = fields.uf.value.trim().toUpperCase();
  const kmInicial = normalizeKm(fields.kmInicial.value);
  const kmFinal = normalizeKm(fields.kmFinal.value);
  const versao = normalizeVersion(fields.versao.value);

  return `${fields.fase.value}_${fields.tipo.value}_${fields.disciplina.value}_BR-${br}-${uf}_km${kmInicial}-km${kmFinal}_${versao}`;
}

function validateParts({ fase, tipo, disciplina, br, uf, kmInicial, kmFinal, versao }) {
  const errors = [];

  if (!fases[fase]) errors.push("Fase invalida.");
  if (!tipos[tipo]) errors.push("Tipo de intervencao invalido.");
  if (!disciplinas[disciplina]) errors.push("Disciplina invalida.");
  if (!/^\d{3}$/.test(br)) errors.push("A BR deve ter 3 digitos.");
  if (!ufs.has(uf)) errors.push("A UF deve ser uma sigla valida do Brasil.");
  if (!/^\d+(\.\d+)?$/.test(kmInicial)) errors.push("Km inicial deve ser numerico.");
  if (!/^\d+(\.\d+)?$/.test(kmFinal)) errors.push("Km final deve ser numerico.");
  if (Number(kmFinal) <= Number(kmInicial)) errors.push("Km final deve ser maior que o km inicial.");
  if (!/^V\d+$/.test(versao)) errors.push("Versao deve seguir o formato V1, V2, V3...");

  return errors;
}

function parseName(name) {
  const pattern = /^([A-Z]{2})_([A-Z]{3})_([A-Z]{3})_BR-(\d{3})-([A-Z]{2})_km(\d+(?:\.\d+)?)-km(\d+(?:\.\d+)?)_(V\d+)$/;
  const match = name.trim().toUpperCase().match(pattern);

  if (!match) {
    return {
      errors: ["Formato esperado: PE_IMP_PAV_BR-020-BA_km30-km150_V2"]
    };
  }

  const [, fase, tipo, disciplina, br, uf, kmInicial, kmFinal, versao] = match;
  const errors = validateParts({ fase, tipo, disciplina, br, uf, kmInicial, kmFinal, versao });

  return {
    errors,
    data: { fase, tipo, disciplina, br, uf, kmInicial, kmFinal, versao }
  };
}

function updateGeneratedName() {
  fields.br.value = onlyDigits(fields.br.value).slice(0, 3);
  fields.uf.value = fields.uf.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 2);
  fields.versao.value = onlyDigits(fields.versao.value);

  const name = buildName();
  generatedName.value = name;
  generatedName.textContent = name;

  const parsed = parseName(name);
  generatorFeedback.className = parsed.errors.length ? "feedback is-error" : "feedback is-success";
  generatorFeedback.textContent = parsed.errors.length ? parsed.errors.join(" ") : "Nome valido e pronto para uso.";
}

function applySelectedProject() {
  const selectedProject = projetos[fields.projeto.value];

  if (!selectedProject || fields.projeto.value === "personalizado") {
    updateGeneratedName();
    return;
  }

  // Preenche apenas os campos fixos do contrato; fase, tipo, disciplina e
  // versao ficam com os valores que o usuario ja escolheu (ou os defaults).
  fields.br.value = selectedProject.br;
  fields.uf.value = selectedProject.uf;
  fields.kmInicial.value = selectedProject.kmInicial;
  fields.kmFinal.value = selectedProject.kmFinal;
  updateGeneratedName();
}

function renderValidation() {
  const parsed = parseName(nameToValidate.value);

  if (parsed.errors.length) {
    validationResult.className = "validation-result is-error";
    validationResult.innerHTML = `<strong>Nome invalido</strong><ul>${parsed.errors.map((error) => `<li>${error}</li>`).join("")}</ul>`;
    return;
  }

  const { fase, tipo, disciplina, br, uf, kmInicial, kmFinal, versao } = parsed.data;
  validationResult.className = "validation-result is-success";
  validationResult.innerHTML = `
    <strong>Nome valido</strong>
    <dl>
      <div><dt>Fase</dt><dd>${fase} - ${fases[fase]}</dd></div>
      <div><dt>Intervencao</dt><dd>${tipo} - ${tipos[tipo]}</dd></div>
      <div><dt>Disciplina</dt><dd>${disciplina} - ${disciplinas[disciplina]}</dd></div>
      <div><dt>Rodovia</dt><dd>BR-${br}-${uf}</dd></div>
      <div><dt>Trecho</dt><dd>km${kmInicial}-km${kmFinal}</dd></div>
      <div><dt>Versao</dt><dd>${versao}</dd></div>
    </dl>
  `;
}

function resetForm() {
  fields.projeto.value = "pav020ba";
  applySelectedProject();
}

fillSelect(fields.projeto, projetos);
fillSelect(fields.fase, fases);
fillSelect(fields.tipo, tipos);
fillSelect(fields.disciplina, disciplinas);
resetForm();

fields.projeto.addEventListener("change", applySelectedProject);

[fields.fase, fields.tipo, fields.disciplina, fields.br, fields.uf, fields.kmInicial, fields.kmFinal, fields.versao].forEach((field) => {
  field.addEventListener("input", () => {
    fields.projeto.value = "personalizado";
    updateGeneratedName();
  });
  field.addEventListener("change", () => {
    if (document.activeElement !== fields.projeto) {
      fields.projeto.value = "personalizado";
    }
    updateGeneratedName();
  });
});

copyButton.addEventListener("click", async () => {
  await navigator.clipboard.writeText(generatedName.textContent);
  copyButton.textContent = "Copiado";
  setTimeout(() => {
    copyButton.textContent = "Copiar";
  }, 1400);
});

clearButton.addEventListener("click", resetForm);
validateButton.addEventListener("click", renderValidation);
nameToValidate.addEventListener("keydown", (event) => {
  if (event.key === "Enter") renderValidation();
});

// ─────────────────────────────────────────────────────────────────────────────
// NUMERO DO CONTRATO
// ─────────────────────────────────────────────────────────────────────────────

const contractNumber    = document.querySelector("#contractNumber");
const contractApplyButton = document.querySelector("#contractApplyButton");
const uploadFeedback    = document.querySelector("#uploadFeedback");
const uploadBadge       = document.querySelector("#uploadBadge");

function setContractFeedback(state, message) {
  uploadFeedback.className = "feedback" + (state === "is-done" ? " is-success" : state === "is-error" ? " is-error" : "");
  uploadFeedback.textContent = message || "";
}

function applyContractNumber() {
  const value = contractNumber.value.trim();

  if (!value) {
    setContractFeedback("is-error", "Digite o numero do contrato.");
    return;
  }

  uploadBadge.textContent = `Contrato ${value}`;
  uploadBadge.classList.add("visible");
  setContractFeedback("is-done", `Contrato ${value} registrado.`);
}

contractApplyButton.addEventListener("click", applyContractNumber);

contractNumber.addEventListener("keydown", (e) => {
  if (e.key === "Enter") applyContractNumber();
});