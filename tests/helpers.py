"""Utilitários determinísticos para parsing de HTML, JS e CSV nos testes."""

from __future__ import annotations

import csv
import math
import re
from html.parser import HTMLParser
from pathlib import Path
from typing import Any

PROJECT_ROOT = Path(__file__).resolve().parent.parent

ACTIVE_HTML_PAGES = [
    PROJECT_ROOT / "index.html",
    PROJECT_ROOT / "pages" / "colaboracao.html",
    PROJECT_ROOT / "pages" / "inovacao.html",
    PROJECT_ROOT / "pages" / "integracao.html",
    PROJECT_ROOT / "pages" / "planejamento.html",
    PROJECT_ROOT / "pages" / "resultados.html",
]

CSV_DATASET_PATH = PROJECT_ROOT / "data" / "escola_integradora_dados_compilados_final.csv"

EXPECTED_CSV_COLUMNS = [
    "id_resposta",
    "etapa_formulario",
    "data_hora",
    "curso",
    "participou_piloto_2_form",
    "papel_turma",
    "nivel_integracao_1_a_5",
    "infraestrutura_1_a_5",
    "dificuldade_esperada_1_form",
    "dificuldade_real_vs_esperada_2_form",
    "duracao_ideal_1_form",
    "avaliacao_duracao_2_form",
    "hab_trabalho_equipe",
    "hab_comunicacao_interdisciplinar",
    "hab_resolucao_problemas",
    "hab_gestao_conflitos",
    "hab_negociacao_lideranca",
    "hab_visao_processo_industrial",
    "nivel_preparo_1_a_10",
    "areas_interesse_colaboracao",
    "imp_apoio_coordenacao",
    "imp_clareza_objetivos",
    "imp_disponibilidade_tempo",
    "imp_recursos_materiais",
    "sup_clareza_os_2_form",
    "sup_tempo_grade_2_form",
    "sup_infra_materiais_2_form",
    "recursos_positivos_texto",
    "maior_gargalo_desafio",
    "necessidade_melhorias",
    "satisfacao_geral_1_a_5",
]


class PageStructureParser(HTMLParser):
    """Parser leve baseado na stdlib para inspecionar estrutura, IDs e assets HTML."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.has_doctype: bool = False
        self.html_attrs: dict[str, str | None] = {}
        self.metas: list[dict[str, str | None]] = []
        self.title: str = ""
        self._in_title: bool = False
        self.tags: list[str] = []
        self.ids: list[str] = []
        self.scripts: list[str] = []
        self.stylesheets: list[str] = []
        self.images: list[dict[str, str | None]] = []
        self.links: list[str] = []
        self.buttons: list[dict[str, Any]] = []
        self.dialogs: list[dict[str, str | None]] = []
        self.elements_by_tag: dict[str, list[dict[str, str | None]]] = {}
        self._current_button: dict[str, Any] | None = None

    def handle_decl(self, decl: str) -> None:
        if decl.strip().lower().startswith("doctype html"):
            self.has_doctype = True

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = dict(attrs)
        self.tags.append(tag)
        self.elements_by_tag.setdefault(tag, []).append(attr_map)

        elem_id = attr_map.get("id")
        if elem_id is not None:
            self.ids.append(elem_id)

        if tag == "html":
            self.html_attrs = attr_map
        elif tag == "meta":
            self.metas.append(attr_map)
        elif tag == "title":
            self._in_title = True
        elif tag == "script" and attr_map.get("src"):
            self.scripts.append(attr_map["src"] or "")
        elif tag == "link" and attr_map.get("rel") == "stylesheet" and attr_map.get("href"):
            self.stylesheets.append(attr_map["href"] or "")
        elif tag == "img":
            self.images.append(attr_map)
        elif tag == "a" and attr_map.get("href"):
            self.links.append(attr_map["href"] or "")
        elif tag == "button":
            self._current_button = {"attrs": attr_map, "text": ""}
            self.buttons.append(self._current_button)

        if attr_map.get("role") == "dialog":
            self.dialogs.append(attr_map)

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self._in_title = False
        elif tag == "button":
            self._current_button = None

    def handle_data(self, data: str) -> None:
        if self._in_title:
            self.title += data
        if self._current_button is not None:
            self._current_button["text"] += data


def parse_html_file(path: Path) -> PageStructureParser:
    """Lê e analisa um arquivo HTML a partir do disco."""
    content = path.read_text(encoding="utf-8")
    parser = PageStructureParser()
    parser.feed(content)
    parser.close()
    return parser


def resolve_local_reference(base_file: Path, reference: str) -> Path | None:
    """Resolve uma referência relativa local; retorna None para URLs externas, âncoras ou vazias."""
    ref = (reference or "").strip()
    if not ref or ref.startswith(("#", "http://", "https://", "mailto:", "tel:", "data:", "javascript:")):
        return None
    clean_ref = ref.split("?", 1)[0].split("#", 1)[0]
    if not clean_ref:
        return None
    return (base_file.parent / clean_ref).resolve()


def is_within_project(path: Path) -> bool:
    """Verifica se o caminho resolvido permanece dentro do diretório raiz do projeto."""
    try:
        path.resolve().relative_to(PROJECT_ROOT.resolve())
        return True
    except ValueError:
        return False


def load_csv_rows(csv_path: Path = CSV_DATASET_PATH) -> tuple[list[str], list[dict[str, str]]]:
    """Carrega cabeçalhos e linhas do CSV com suporte a BOM UTF-8."""
    with csv_path.open("r", encoding="utf-8-sig", newline="") as handle:
        reader = csv.DictReader(handle)
        headers = list(reader.fieldnames or [])
        rows = list(reader)
    return headers, rows


def to_bool_flag(val: Any) -> bool:
    """Espelha a lógica de toBoolFlag() em assets/js/pages/resultados.js."""
    if isinstance(val, bool):
        return val
    if isinstance(val, (int, float)):
        return val == 1
    if not val:
        return False
    normalized = str(val).strip().lower()
    return normalized in {"1", "true", "sim", "yes"}


def parse_number(val: Any) -> float:
    """Espelha a lógica de parseNumber() em assets/js/pages/resultados.js."""
    if val is None or val == "":
        return float("nan")
    try:
        number = float(str(val).strip().replace(",", "."))
    except ValueError:
        return float("nan")
    return float("nan") if math.isnan(number) else number


def compute_resultados_metrics(
    rows: list[dict[str, Any]],
    course_filter: str = "ALL",
    fallback: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """Espelha computeFromRows() de assets/js/pages/resultados.js para validação determinística."""
    default_fallback: dict[str, Any] = fallback if fallback is not None else {"is_fallback": True}
    if not rows:
        return default_fallback

    f1 = [
        r
        for r in rows
        if str(r.get("etapa_formulario") or "").startswith("1º")
        and str(r.get("participou_piloto_2_form") or "").strip() == "Sim"
        and (course_filter == "ALL" or str(r.get("curso") or "").strip() == course_filter)
    ]
    f2 = [
        r
        for r in rows
        if str(r.get("etapa_formulario") or "").startswith("2º")
        and (course_filter == "ALL" or str(r.get("curso") or "").strip() == course_filter)
    ]

    if not f1 or not f2:
        return default_fallback

    def avg_col(arr: list[dict[str, Any]], col: str) -> float:
        nums = [parse_number(r.get(col)) for r in arr]
        valid = [n for n in nums if not math.isnan(n)]
        if not valid:
            return 0.0
        return sum(valid) / len(valid)

    def pct_col(arr: list[dict[str, Any]], predicate: Any) -> float:
        if not arr:
            return 0.0
        return round((sum(1 for item in arr if predicate(item)) / len(arr)) * 100.0, 1)

    int_antes = round(avg_col(f1, "nivel_integracao_1_a_5"), 2)
    int_depois = round(avg_col(f2, "nivel_integracao_1_a_5"), 2)
    satisfacao_media = round(avg_col(f2, "satisfacao_geral_1_a_5"), 2)

    sat_alta = pct_col(f2, lambda r: parse_number(r.get("satisfacao_geral_1_a_5")) >= 4)
    sat_neutra = pct_col(
        f2,
        lambda r: not math.isnan(parse_number(r.get("satisfacao_geral_1_a_5")))
        and round(parse_number(r.get("satisfacao_geral_1_a_5"))) == 3,
    )
    sat_baixa = pct_col(f2, lambda r: parse_number(r.get("satisfacao_geral_1_a_5")) <= 2)

    int_baixa_antes = pct_col(f1, lambda r: parse_number(r.get("nivel_integracao_1_a_5")) <= 2)
    int_neutra_antes = pct_col(
        f1,
        lambda r: not math.isnan(parse_number(r.get("nivel_integracao_1_a_5")))
        and round(parse_number(r.get("nivel_integracao_1_a_5"))) == 3,
    )
    int_alta_antes = pct_col(f1, lambda r: parse_number(r.get("nivel_integracao_1_a_5")) >= 4)

    int_baixa_depois = pct_col(f2, lambda r: parse_number(r.get("nivel_integracao_1_a_5")) <= 2)
    int_neutra_depois = pct_col(
        f2,
        lambda r: not math.isnan(parse_number(r.get("nivel_integracao_1_a_5")))
        and round(parse_number(r.get("nivel_integracao_1_a_5"))) == 3,
    )
    int_alta_depois = pct_col(f2, lambda r: parse_number(r.get("nivel_integracao_1_a_5")) >= 4)

    hab_map = [
        ("Trabalho em Equipe", "hab_trabalho_equipe"),
        ("Comunicação Interdisciplinar", "hab_comunicacao_interdisciplinar"),
        ("Resolução de Problemas", "hab_resolucao_problemas"),
        ("Gestão de Conflitos", "hab_gestao_conflitos"),
        ("Negociação e Liderança", "hab_negociacao_lideranca"),
    ]
    habilidades = sorted(
        [
            {"name": name, "pct": pct_col(f2, lambda r, c=col: to_bool_flag(r.get(c)))}
            for name, col in hab_map
        ],
        key=lambda item: item["pct"],
        reverse=True,
    )

    melhoria_categorias = [
        ("Pequenos ajustes melhoram", "Pequenos ajustes"),
        ("Não tenho opinião formada", "Não tenho opinião formada"),
        ("Sem melhorias significativas", "Não há necessidade de melhorias"),
        ("Melhorias importantes", "melhorias importantes"),
        ("Mais tempo para fazer", "Mais tempo"),
    ]
    melhorias_slices = [
        {
            "name": label,
            "value": pct_col(
                f2,
                lambda r, m=match: m in str(r.get("necessidade_melhorias") or ""),
            ),
        }
        for label, match in melhoria_categorias
    ]
    melhorias_slices = [m for m in melhorias_slices if m["value"] > 0]

    return {
        "intAntes": int_antes,
        "intDepois": int_depois,
        "satisfacaoPct": sat_alta,
        "satisfacaoMedia": satisfacao_media,
        "satisfacaoSlices": [
            s
            for s in [
                {"name": "Satisfeitos (Notas 4 e 5)", "value": sat_alta},
                {"name": "Neutros (Nota 3)", "value": sat_neutra},
                {"name": "Insatisfeitos (Notas 1 e 2)", "value": sat_baixa},
            ]
            if s["value"] > 0
        ],
        "integracaoGrupos": {
            "antes": [int_baixa_antes, int_neutra_antes, int_alta_antes],
            "depois": [int_baixa_depois, int_neutra_depois, int_alta_depois],
        },
        "habilidades": habilidades,
        "melhoriasSlices": melhorias_slices,
    }


def extract_get_element_by_id_calls(js_source: str) -> set[str]:
    """Extrai todos os IDs literais consultados via document.getElementById('...')."""
    return set(re.findall(r"document\.getElementById\(\s*['\"]([^'\"]+)['\"]\s*\)", js_source))
