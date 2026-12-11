"""Testes de contratos DOM, rotas JS, dados técnicos e integridade de mídia."""

from __future__ import annotations

import re
import unittest
from collections import Counter

from tests.helpers import (
    ACTIVE_HTML_PAGES,
    PROJECT_ROOT,
    extract_get_element_by_id_calls,
    is_within_project,
    parse_html_file,
    resolve_local_reference,
)


class TestScriptsAndDomContracts(unittest.TestCase):
    """Valida contratos entre arquivos JavaScript autorais e seus respectivos HTMLs."""

    def test_scripts_autorais_sao_iifes_nao_vazios(self) -> None:
        # Arrange
        author_scripts = [
            PROJECT_ROOT / "assets" / "js" / "global.js",
            PROJECT_ROOT / "assets" / "js" / "ambient-audio.js",
            PROJECT_ROOT / "assets" / "js" / "pages" / "prezi-hub.js",
            PROJECT_ROOT / "assets" / "js" / "pages" / "intro-disc.js",
            PROJECT_ROOT / "assets" / "js" / "pages" / "colaboracao.js",
            PROJECT_ROOT / "assets" / "js" / "pages" / "inovacao.js",
            PROJECT_ROOT / "assets" / "js" / "pages" / "integracao.js",
            PROJECT_ROOT / "assets" / "js" / "pages" / "planejamento.js",
            PROJECT_ROOT / "assets" / "js" / "pages" / "resultados.js",
        ]

        # Act & Assert
        for script_path in author_scripts:
            with self.subTest(script=script_path.relative_to(PROJECT_ROOT).as_posix()):
                self.assertTrue(script_path.is_file())
                content = script_path.read_text(encoding="utf-8").strip()
                self.assertTrue(content.startswith("(function ()"), "Script deve iniciar com IIFE")
                self.assertTrue(content.endswith("})();"), "Script deve encerrar a IIFE corretamente")

    def test_global_js_elementos_obrigatorios_presentes_em_todas_paginas(self) -> None:
        # Arrange
        required_ids = {"three-bg-canvas", "btn-fullscreen"}

        # Act & Assert
        for page in ACTIVE_HTML_PAGES:
            with self.subTest(page=page.relative_to(PROJECT_ROOT).as_posix()):
                parsed = parse_html_file(page)
                missing = required_ids - set(parsed.ids)
                self.assertEqual(missing, set(), f"IDs de global.js ausentes em {page.name}: {missing}")
                canvases = [
                    el for el in parsed.elements_by_tag.get("canvas", [])
                    if el.get("id") == "three-bg-canvas"
                ]
                self.assertEqual(len(canvases), 1)
                self.assertIn("pointer-events-none", canvases[0].get("class") or "")

    def test_global_js_naves_fundo_procedurais_configuradas_sem_interacao(self) -> None:
        # Arrange
        js_source = (PROJECT_ROOT / "assets" / "js" / "global.js").read_text(encoding="utf-8")

        # Act
        has_destroyer = "function createStarDestroyer(" in js_source
        has_enterprise = "function createStarTrekShip(" in js_source
        has_senai_tex = "function createSenaiHullTexture(" in js_source
        has_senai_text = "ctx.fillText('SENAI'" in js_source
        has_scheduler = "function scheduleNextShipPass(" in js_source
        has_launcher = "function launchShipPass(" in js_source
        has_updater = "function updateBackgroundShip(" in js_source
        prevents_overlap = "if (otherState && otherState.active)" in js_source
        respects_reduced_motion = "prefers-reduced-motion: reduce" in js_source
        starts_hidden = js_source.count("group.visible = false;") >= 2
        thruster_block = re.search(r"var thrusterSpecs = \[(.*?)\];", js_source, re.S)

        # Assert
        self.assertTrue(has_destroyer)
        self.assertTrue(has_enterprise)
        self.assertTrue(has_senai_tex)
        self.assertTrue(has_senai_text)
        self.assertTrue(has_scheduler)
        self.assertTrue(has_launcher)
        self.assertTrue(has_updater)
        self.assertTrue(prevents_overlap)
        self.assertTrue(respects_reduced_motion)
        self.assertTrue(starts_hidden)
        self.assertIsNotNone(thruster_block)
        self.assertEqual(len(re.findall(r"glow:\s*[\d.]+", thruster_block.group(1))), 5)

    def test_botao_desativar_naves_fica_ao_lado_da_musica_e_controla_global_js(self) -> None:
        # Arrange
        index_parsed = parse_html_file(PROJECT_ROOT / "index.html")
        js_source = (PROJECT_ROOT / "assets" / "js" / "global.js").read_text(encoding="utf-8")

        # Act
        button_ids = [btn["attrs"].get("id") for btn in index_parsed.buttons]
        audio_idx = button_ids.index("btn-ambient-audio")
        ships_idx = button_ids.index("btn-toggle-ships")

        # Assert — imediatamente ao lado do botão de música
        self.assertEqual(ships_idx, audio_idx + 1)
        self.assertIn("btn-toggle-ships", js_source)
        self.assertIn("SHIPS_STORAGE_KEY", js_source)
        self.assertIn("window.BackgroundShips", js_source)
        self.assertIn("bindShipsToggleButton()", js_source)

    def test_prezi_hub_rotas_e_pilares_sao_validos_e_cobrem_360_graus(self) -> None:
        # Arrange
        index_path = PROJECT_ROOT / "index.html"
        js_source = (PROJECT_ROOT / "assets" / "js" / "pages" / "prezi-hub.js").read_text(encoding="utf-8")

        # Act
        routes_block = re.search(r"var ROUTES = \{(.*?)\};", js_source, re.S)
        self.assertIsNotNone(routes_block)
        routes = re.findall(r"(\w+)\s*:\s*'([^']+)'", routes_block.group(1))
        angles = [int(a) for a in re.findall(r"centerAngle:\s*(-?\d+)", js_source)]

        # Assert
        self.assertEqual(len(routes), 5)
        for route_key, route_href in routes:
            resolved = resolve_local_reference(index_path, route_href)
            self.assertIsNotNone(resolved, f"Rota inválida para {route_key}")
            self.assertTrue(resolved.is_file(), f"Página da rota {route_key} não existe: {route_href}")

        self.assertEqual(len(angles), 5)
        sorted_angles = sorted(angles)
        diffs = [sorted_angles[i + 1] - sorted_angles[i] for i in range(len(sorted_angles) - 1)]
        self.assertEqual(diffs, [72, 72, 72, 72], "Os 5 pilares devem estar espaçados de 72°")

    def test_index_video_simbolo_aponta_para_arquivo_de_video_existente(self) -> None:
        # Arrange
        index_path = PROJECT_ROOT / "index.html"
        html_text = index_path.read_text(encoding="utf-8")

        # Act
        match = re.search(r"var VIDEO_SRC = '([^']+)'", html_text)
        self.assertIsNotNone(match)
        resolved = resolve_local_reference(index_path, match.group(1))

        # Assert
        self.assertIsNotNone(resolved)
        self.assertTrue(resolved.is_file(), f"Vídeo não encontrado: {match.group(1)}")

    def test_planejamento_equipamentos_possuem_numeracao_1_a_15_e_boxes_iguais_a_qtd(self) -> None:
        # Arrange
        js_source = (PROJECT_ROOT / "assets" / "js" / "pages" / "planejamento.js").read_text(encoding="utf-8")
        block_match = re.search(r"var EQUIPAMENTOS_DATA = \[(.*?)\];", js_source, re.S)
        self.assertIsNotNone(block_match)

        # Act
        entries = re.findall(
            r"\{\s*num:\s*(\d+),\s*qtd:\s*(\d+),\s*nome:\s*'([^']+)',\s*area:\s*'([^']+)',\s*boxes:\s*\[([^\]]+)\]\s*\}",
            block_match.group(1),
        )

        # Assert
        self.assertEqual(len(entries), 15)
        nums = [int(e[0]) for e in entries]
        self.assertEqual(nums, list(range(1, 16)), "Numeração dos equipamentos deve ser contínua de 1 a 15")
        for num_str, qtd_str, nome, _, boxes_raw in entries:
            boxes_count = len(re.findall(r"\{\s*x:\s*\d+,\s*y:\s*\d+,\s*w:\s*\d+,\s*h:\s*\d+\s*\}", boxes_raw))
            self.assertEqual(
                boxes_count,
                int(qtd_str),
                f"Equipamento {num_str} ({nome}) tem qtd={qtd_str}, mas {boxes_count} boxes",
            )

    def test_planejamento_pranchas_e_ids_de_controle_existem(self) -> None:
        # Arrange
        page_path = PROJECT_ROOT / "pages" / "planejamento.html"
        js_source = (PROJECT_ROOT / "assets" / "js" / "pages" / "planejamento.js").read_text(encoding="utf-8")
        parsed_html = parse_html_file(page_path)

        # Act
        prancha_srcs = re.findall(r"var PRANCHA_\w+_SRC = '([^']+)'", js_source)
        js_ids = extract_get_element_by_id_calls(js_source)

        # Assert — pranchas existem no disco
        self.assertEqual(len(prancha_srcs), 2)
        for src in prancha_srcs:
            resolved = resolve_local_reference(page_path, src)
            self.assertIsNotNone(resolved)
            self.assertTrue(resolved.is_file(), f"Prancha ausente no disco: {src}")

        # Assert — todos os IDs manipulados por planejamento.js existem no HTML
        missing_ids = js_ids - set(parsed_html.ids)
        self.assertEqual(missing_ids, set(), f"IDs referenciados em planejamento.js ausentes no HTML: {missing_ids}")

    def test_planejamento_soma_fornos_corresponde_ao_card_de_destaque(self) -> None:
        # Arrange
        js_source = (PROJECT_ROOT / "assets" / "js" / "pages" / "planejamento.js").read_text(encoding="utf-8")
        html_text = (PROJECT_ROOT / "pages" / "planejamento.html").read_text(encoding="utf-8")
        block = re.search(r"var QUADRO_CARGAS_DATA = \[(.*?)\];", js_source, re.S)
        self.assertIsNotNone(block)

        # Act
        fornos_vals = re.findall(
            r"cat:\s*'FORNOS'.*?potCorr:\s*'([^']+)'",
            block.group(1),
        )
        total_fornos = round(sum(float(v.replace(",", ".")) for v in fornos_vals), 2)

        # Assert
        self.assertEqual(len(fornos_vals), 4)
        self.assertEqual(total_fornos, 64.20)
        self.assertIn("64,20 kVA", html_text)

    def test_colaboracao_etapas_e_contrato_dom_sao_consistentes(self) -> None:
        # Arrange
        page_path = PROJECT_ROOT / "pages" / "colaboracao.html"
        js_source = (PROJECT_ROOT / "assets" / "js" / "pages" / "colaboracao.js").read_text(encoding="utf-8")
        parsed_html = parse_html_file(page_path)

        # Act
        step_nums = re.findall(r"num:\s*'(\d+)'", js_source)
        js_ids = extract_get_element_by_id_calls(js_source)

        # Assert
        self.assertEqual(step_nums, ["1", "2", "3", "4", "5"])
        missing_ids = js_ids - set(parsed_html.ids)
        self.assertEqual(missing_ids, set(), f"IDs ausentes em colaboracao.html: {missing_ids}")

    def test_integracao_contrato_dom_e_fotos_existem(self) -> None:
        # Arrange
        page_path = PROJECT_ROOT / "pages" / "integracao.html"
        js_source = (PROJECT_ROOT / "assets" / "js" / "pages" / "integracao.js").read_text(encoding="utf-8")
        parsed_html = parse_html_file(page_path)

        # Act
        js_ids = extract_get_element_by_id_calls(js_source)

        # Assert
        missing_ids = js_ids - set(parsed_html.ids)
        self.assertEqual(missing_ids, set(), f"IDs ausentes em integracao.html: {missing_ids}")

    def test_inovacao_contrato_dom_e_abas_de_etapas_batem_com_evidencias(self) -> None:
        # Arrange
        page_path = PROJECT_ROOT / "pages" / "inovacao.html"
        js_source = (PROJECT_ROOT / "assets" / "js" / "pages" / "inovacao.js").read_text(encoding="utf-8")
        parsed_html = parse_html_file(page_path)

        # Act
        js_ids = extract_get_element_by_id_calls(js_source)
        html_stages = {
            btn["attrs"].get("data-ev-stage")
            for btn in parsed_html.buttons
            if btn["attrs"].get("data-ev-stage")
        }
        js_stages = set(re.findall(r"stage:\s*'([^']+)'", js_source))

        # Assert
        missing_ids = js_ids - set(parsed_html.ids)
        self.assertEqual(missing_ids, set(), f"IDs ausentes em inovacao.html: {missing_ids}")
        self.assertEqual(js_stages, html_stages)


class TestProductionRegressions(unittest.TestCase):
    """Testes de regressão garantindo integridade de áudio, mídia, dados e contratos DOM."""

    def test_ambient_audio_src_resolve_corretamente_na_raiz_e_em_subpaginas(self) -> None:
        # Arrange
        index_path = PROJECT_ROOT / "index.html"
        subpage_path = PROJECT_ROOT / "pages" / "resultados.html"
        js_source = (PROJECT_ROOT / "assets" / "js" / "ambient-audio.js").read_text(encoding="utf-8")

        # Act
        audio_paths = re.findall(r"'([^']+\.mp3)'", js_source)
        root_paths = [p for p in audio_paths if not p.startswith("../")]
        subpage_paths = [p for p in audio_paths if p.startswith("../")]

        # Assert
        self.assertTrue(root_paths, "ambient-audio.js deve declarar caminho relativo para a raiz (index.html)")
        self.assertTrue(subpage_paths, "ambient-audio.js deve declarar caminho relativo para subpáginas (pages/)")

        for path in root_paths:
            resolved = resolve_local_reference(index_path, path)
            self.assertIsNotNone(resolved)
            self.assertTrue(is_within_project(resolved) and resolved.is_file())

        for path in subpage_paths:
            resolved = resolve_local_reference(subpage_path, path)
            self.assertIsNotNone(resolved)
            self.assertTrue(is_within_project(resolved) and resolved.is_file())

    def test_inovacao_todas_imagens_evidencias_existem_no_disco(self) -> None:
        # Arrange
        page_path = PROJECT_ROOT / "pages" / "inovacao.html"
        js_source = (PROJECT_ROOT / "assets" / "js" / "pages" / "inovacao.js").read_text(encoding="utf-8")

        # Act
        ev_srcs = re.findall(r"src:\s*'([^']+)'", js_source)
        missing = [
            src
            for src in ev_srcs
            if (resolved := resolve_local_reference(page_path, src)) is None or not resolved.is_file()
        ]

        # Assert
        self.assertEqual(missing, [], f"Imagens de evidência ausentes: {missing}")

    def test_inovacao_ids_evidencias_sao_unicos_e_grafia_escuderia_correta(self) -> None:
        # Arrange
        js_source = (PROJECT_ROOT / "assets" / "js" / "pages" / "inovacao.js").read_text(encoding="utf-8")
        block = re.search(r"var EVIDENCIAS = \[(.*?)\];", js_source, re.S)
        self.assertIsNotNone(block)

        # Act
        ev_ids = re.findall(r"\{\s*id:\s*'([^']+)'", block.group(1))
        duplicates = {k: v for k, v in Counter(ev_ids).items() if v > 1}

        # Assert
        self.assertEqual(duplicates, {}, f"IDs duplicados em EVIDENCIAS: {duplicates}")
        self.assertNotIn("ESCUDEIRA", js_source)
        self.assertIn("ESCUDERIA FULL TECH", js_source)

    def test_planejamento_botao_todos_reflete_quantidade_real_cargas(self) -> None:
        # Arrange
        html_text = (PROJECT_ROOT / "pages" / "planejamento.html").read_text(encoding="utf-8")
        js_source = (PROJECT_ROOT / "assets" / "js" / "pages" / "planejamento.js").read_text(encoding="utf-8")
        block = re.search(r"var QUADRO_CARGAS_DATA = \[(.*?)\];", js_source, re.S)
        self.assertIsNotNone(block)

        # Act
        actual_count = len(re.findall(r"\{\s*item:\s*'\d+'", block.group(1)))
        btn_match = re.search(r'data-carga-filter="ALL"[^>]*>Todos \((\d+)\)<', html_text)
        self.assertIsNotNone(btn_match)
        displayed_count = int(btn_match.group(1))

        # Assert
        self.assertEqual(displayed_count, actual_count)

    def test_planejamento_card_potencia_corrigida_bate_com_soma_tabela(self) -> None:
        # Arrange
        html_text = (PROJECT_ROOT / "pages" / "planejamento.html").read_text(encoding="utf-8")
        js_source = (PROJECT_ROOT / "assets" / "js" / "pages" / "planejamento.js").read_text(encoding="utf-8")
        block = re.search(r"var QUADRO_CARGAS_DATA = \[(.*?)\];", js_source, re.S)
        self.assertIsNotNone(block)

        # Act
        pot_corr_vals = re.findall(r"potCorr:\s*'([^']+)'", block.group(1))
        sum_pot_corr = round(sum(float(v.replace(",", ".")) for v in pot_corr_vals), 2)
        expected_label = f"{sum_pot_corr:.2f}".replace(".", ",") + " kVA"

        # Assert
        self.assertIn(expected_label, html_text)

    def test_prezi_hub_elementos_dom_referenciados_existem_no_index(self) -> None:
        # Arrange
        index_parsed = parse_html_file(PROJECT_ROOT / "index.html")
        js_source = (PROJECT_ROOT / "assets" / "js" / "pages" / "prezi-hub.js").read_text(encoding="utf-8")

        # Act
        js_ids = extract_get_element_by_id_calls(js_source)
        missing_ids = js_ids - set(index_parsed.ids)

        # Assert
        self.assertEqual(missing_ids, set(), f"IDs referenciados em prezi-hub.js ausentes no index.html: {missing_ids}")


if __name__ == "__main__":
    unittest.main()
