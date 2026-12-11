"""Testes automatizados da base CSV e das regras de cálculo de resultados."""

from __future__ import annotations

import math
import re
import unittest
from pathlib import Path

from tests.helpers import (
    CSV_DATASET_PATH,
    EXPECTED_CSV_COLUMNS,
    PROJECT_ROOT,
    compute_resultados_metrics,
    is_within_project,
    load_csv_rows,
    parse_html_file,
    parse_number,
    resolve_local_reference,
    to_bool_flag,
)

RESULTADOS_JS_PATH = PROJECT_ROOT / "assets" / "js" / "pages" / "resultados.js"
RESULTADOS_HTML_PATH = PROJECT_ROOT / "pages" / "resultados.html"


class TestCsvDatasetIntegrity(unittest.TestCase):
    """Valida integridade estrutural, volumetria e domínio dos dados no CSV compilado."""

    def test_csv_existe_e_possui_todas_colunas_esperadas(self) -> None:
        # Arrange & Act
        self.assertTrue(CSV_DATASET_PATH.is_file(), "Arquivo CSV compilado não encontrado")
        headers, rows = load_csv_rows(CSV_DATASET_PATH)

        # Assert
        self.assertEqual(headers, EXPECTED_CSV_COLUMNS)
        self.assertEqual(len(rows), 250)

    def test_csv_possui_volumetria_esperada_de_respostas_pareadas_e_pos_piloto(self) -> None:
        # Arrange
        _, rows = load_csv_rows(CSV_DATASET_PATH)

        # Act
        f1_pareadas = [
            r
            for r in rows
            if r["etapa_formulario"].startswith("1º")
            and r["participou_piloto_2_form"].strip() == "Sim"
        ]
        f2_pos_piloto = [r for r in rows if r["etapa_formulario"].startswith("2º")]

        # Assert
        self.assertEqual(len(f1_pareadas), 113)
        self.assertEqual(len(f2_pos_piloto), 55)

    def test_csv_notas_e_flags_estao_dentro_dos_dominios_validos(self) -> None:
        # Arrange
        _, rows = load_csv_rows(CSV_DATASET_PATH)
        hab_cols = [
            "hab_trabalho_equipe",
            "hab_comunicacao_interdisciplinar",
            "hab_resolucao_problemas",
            "hab_gestao_conflitos",
            "hab_negociacao_lideranca",
            "hab_visao_processo_industrial",
        ]
        expected_cursos = {"Alimentos", "Confeitaria Noite", "Eletrotécnica", "Panificação"}

        # Act & Assert
        cursos_f2: set[str] = set()
        for row in rows:
            nivel = parse_number(row["nivel_integracao_1_a_5"])
            self.assertFalse(math.isnan(nivel), f"Nível inválido em {row['id_resposta']}")
            self.assertGreaterEqual(nivel, 1.0)
            self.assertLessEqual(nivel, 5.0)

            for col in hab_cols:
                self.assertIn(row[col].strip(), {"0", "1", ""})

            if row["etapa_formulario"].startswith("2º"):
                cursos_f2.add(row["curso"].strip())
                sat = parse_number(row["satisfacao_geral_1_a_5"])
                self.assertFalse(math.isnan(sat), f"Satisfação ausente em {row['id_resposta']}")
                self.assertGreaterEqual(sat, 1.0)
                self.assertLessEqual(sat, 5.0)

        self.assertEqual(cursos_f2, expected_cursos)


class TestResultadosAggregationLogic(unittest.TestCase):
    """Testa caminho feliz, casos de borda e erros da lógica de cálculo de resultados.js."""

    def test_fallback_data_em_resultados_js_corresponde_aos_calculos_do_csv_real(self) -> None:
        # Arrange
        _, rows = load_csv_rows(CSV_DATASET_PATH)
        js_source = RESULTADOS_JS_PATH.read_text(encoding="utf-8")

        # Act
        metrics = compute_resultados_metrics(rows, course_filter="ALL")

        # Assert — valores consolidados conferem com FALLBACK_DATA de resultados.js
        self.assertIn(f"intAntes: {metrics['intAntes']}", js_source)
        self.assertIn(f"intDepois: {metrics['intDepois']}", js_source)
        self.assertIn(f"satisfacaoPct: {metrics['satisfacaoPct']}", js_source)
        self.assertIn(f"satisfacaoMedia: {metrics['satisfacaoMedia']}", js_source)
        self.assertEqual(metrics["intAntes"], 3.39)
        self.assertEqual(metrics["intDepois"], 3.95)
        self.assertEqual(metrics["satisfacaoPct"], 74.5)
        self.assertEqual(metrics["satisfacaoMedia"], 4.04)
        self.assertEqual(metrics["integracaoGrupos"]["antes"], [21.2, 31.9, 46.9])
        self.assertEqual(metrics["integracaoGrupos"]["depois"], [12.7, 20.0, 67.3])
        self.assertEqual(metrics["habilidades"][0]["name"], "Trabalho em Equipe")
        self.assertEqual(metrics["habilidades"][0]["pct"], 81.8)
        self.assertEqual(
            [m["value"] for m in metrics["melhoriasSlices"]],
            [52.7, 18.2, 14.5, 12.7, 1.8],
        )
        for slice_item in metrics["melhoriasSlices"]:
            self.assertIn(f"value: {slice_item['value']}", js_source)

    def test_compute_resultados_filtra_por_curso_especifico_corretamente(self) -> None:
        # Arrange
        _, rows = load_csv_rows(CSV_DATASET_PATH)

        # Act
        eletro = compute_resultados_metrics(rows, course_filter="Eletrotécnica")
        alimentos = compute_resultados_metrics(rows, course_filter="Alimentos")

        # Assert
        self.assertNotIn("is_fallback", eletro)
        self.assertNotIn("is_fallback", alimentos)
        self.assertGreater(eletro["intDepois"], 0)
        self.assertGreater(alimentos["intDepois"], 0)
        self.assertEqual(
            [h["pct"] for h in eletro["habilidades"]],
            sorted([h["pct"] for h in eletro["habilidades"]], reverse=True),
        )

    def test_compute_resultados_retorna_fallback_para_lista_vazia_ou_curso_inexistente(self) -> None:
        # Arrange
        _, rows = load_csv_rows(CSV_DATASET_PATH)
        sentinel = {"fallback": True}

        # Act
        empty_result = compute_resultados_metrics([], course_filter="ALL", fallback=sentinel)
        unknown_course = compute_resultados_metrics(rows, course_filter="Curso Inexistente", fallback=sentinel)

        # Assert
        self.assertIs(empty_result, sentinel)
        self.assertIs(unknown_course, sentinel)

    def test_parse_number_trata_virgula_decimal_nulos_e_strings_invalidas(self) -> None:
        # Arrange & Act & Assert
        self.assertEqual(parse_number("4,5"), 4.5)
        self.assertEqual(parse_number("3.95"), 3.95)
        self.assertEqual(parse_number(5), 5.0)
        self.assertTrue(math.isnan(parse_number(None)))
        self.assertTrue(math.isnan(parse_number("")))
        self.assertTrue(math.isnan(parse_number("texto_invalido")))

    def test_to_bool_flag_reconhece_variacoes_verdadeiras_e_falsas(self) -> None:
        # Arrange
        truthy_values = [True, 1, "1", "true", "TRUE", "Sim", " sim ", "yes"]
        falsy_values = [False, 0, 2, None, "", "0", "false", "nao", "no"]

        # Act & Assert
        for value in truthy_values:
            with self.subTest(truthy=value):
                self.assertTrue(to_bool_flag(value))

        for value in falsy_values:
            with self.subTest(falsy=value):
                self.assertFalse(to_bool_flag(value))

    def test_load_csv_rows_com_caminho_inexistente_lanca_file_not_found(self) -> None:
        # Arrange
        missing_csv = Path(PROJECT_ROOT / "data" / "inexistente.csv")

        # Act & Assert
        with self.assertRaises(FileNotFoundError):
            load_csv_rows(missing_csv)


class TestResultadosRegressions(unittest.TestCase):
    """Testes de regressão garantindo integridade do CSV, fallback e títulos em resultados."""

    def test_resultados_js_csv_path_aponta_para_arquivo_existente(self) -> None:
        # Arrange
        js_source = RESULTADOS_JS_PATH.read_text(encoding="utf-8")
        match = re.search(r"Papa\.parse\(\s*['\"]([^'\"]+)['\"]", js_source)
        self.assertIsNotNone(match, "Chamada Papa.parse() não encontrada")

        # Act
        resolved = resolve_local_reference(RESULTADOS_HTML_PATH, match.group(1))

        # Assert
        self.assertIsNotNone(resolved)
        self.assertTrue(is_within_project(resolved))
        self.assertTrue(
            resolved.is_file(),
            f"Caminho CSV em resultados.js não existe: {match.group(1)}",
        )

    def test_resultados_numeracao_titulos_spotlight_corresponde_ao_html(self) -> None:
        # Arrange
        html_text = RESULTADOS_HTML_PATH.read_text(encoding="utf-8")
        js_source = RESULTADOS_JS_PATH.read_text(encoding="utf-8")
        expected_order = [
            ("c1", "1. Percepção de Integração: Antes vs. Depois", "chart-integracao-barras"),
            ("c2", "2. Habilidades Desenvolvidas na Prática (%)", "chart-habilidades-barras"),
            ("c3", "3. Satisfação Geral com a Experiência", "chart-satisfacao-pizza"),
            ("c4", "4. Necessidades de Melhoria (%)", "chart-melhorias-pizza"),
        ]

        # Act
        html_cards = re.findall(
            r'data-chart-key="(c\d)".*?<h2[^>]*>([^<]+)</h2>.*?<div id="([^"]+)" class="chart-box">',
            html_text,
            re.S,
        )

        # Assert — ordem e IDs no HTML
        self.assertEqual(
            [(k, t.strip(), div_id) for k, t, div_id in html_cards],
            expected_order,
        )

        # Assert — títulos no CHART_META de resultados.js batem com o HTML
        for key, title, _ in expected_order:
            js_match = re.search(rf"{key}:\s*\{{\s*title:\s*'([^']+)'", js_source)
            self.assertIsNotNone(js_match, f"Metadado {key} ausente em CHART_META")
            self.assertEqual(js_match.group(1).strip(), title)

    def test_fallback_data_integracao_depois_sincronizado_com_csv(self) -> None:
        # Arrange
        _, rows = load_csv_rows(CSV_DATASET_PATH)
        js_source = RESULTADOS_JS_PATH.read_text(encoding="utf-8")

        # Act
        metrics = compute_resultados_metrics(rows, course_filter="ALL")
        expected_literal = f"depois: {metrics['integracaoGrupos']['depois']}"

        # Assert
        self.assertIn(expected_literal, js_source)


if __name__ == "__main__":
    unittest.main()
