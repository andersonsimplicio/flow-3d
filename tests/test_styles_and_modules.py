"""Testes unitários de módulos JS adicionais, CSS, configuração Tailwind e balanceamento sintático."""

from __future__ import annotations

import re
import unittest
from collections import Counter
from pathlib import Path

from tests.helpers import PROJECT_ROOT, parse_html_file, resolve_local_reference

AUTHOR_JS_FILES = [
    PROJECT_ROOT / "assets" / "js" / "global.js",
    PROJECT_ROOT / "assets" / "js" / "ambient-audio.js",
    PROJECT_ROOT / "assets" / "js" / "libs" / "tailwind-config.js",
    PROJECT_ROOT / "assets" / "js" / "pages" / "prezi-hub.js",
    PROJECT_ROOT / "assets" / "js" / "pages" / "intro-disc.js",
    PROJECT_ROOT / "assets" / "js" / "pages" / "colaboracao.js",
    PROJECT_ROOT / "assets" / "js" / "pages" / "inovacao.js",
    PROJECT_ROOT / "assets" / "js" / "pages" / "integracao.js",
    PROJECT_ROOT / "assets" / "js" / "pages" / "planejamento.js",
    PROJECT_ROOT / "assets" / "js" / "pages" / "resultados.js",
]

CSS_FILES = sorted((PROJECT_ROOT / "assets" / "css").rglob("*.css"))


def check_balanced_delimiters(source: str, pairs: dict[str, str], strip_line_comments: bool = True) -> list[str]:
    """Verifica delimitadores balanceados ignorando comentários e literais de string."""
    closing_to_opening = {v: k for k, v in pairs.items()}
    stack: list[tuple[str, int]] = []
    errors: list[str] = []

    i = 0
    n = len(source)
    line = 1
    in_single = False
    in_double = False
    in_line_comment = False
    in_block_comment = False

    while i < n:
        ch = source[i]
        nxt = source[i + 1] if i + 1 < n else ""

        if ch == "\n":
            line += 1
            in_line_comment = False
            i += 1
            continue

        if in_line_comment:
            i += 1
            continue

        if in_block_comment:
            if ch == "*" and nxt == "/":
                in_block_comment = False
                i += 2
            else:
                i += 1
            continue

        if in_single:
            if ch == "\\":
                i += 2
                continue
            if ch == "'":
                in_single = False
            i += 1
            continue

        if in_double:
            if ch == "\\":
                i += 2
                continue
            if ch == '"':
                in_double = False
            i += 1
            continue

        if strip_line_comments and ch == "/" and nxt == "/":
            in_line_comment = True
            i += 2
            continue
        if ch == "/" and nxt == "*":
            in_block_comment = True
            i += 2
            continue
        if ch == "'":
            in_single = True
            i += 1
            continue
        if ch == '"':
            in_double = True
            i += 1
            continue

        if ch in pairs:
            stack.append((ch, line))
        elif ch in closing_to_opening:
            expected_open = closing_to_opening[ch]
            if not stack or stack[-1][0] != expected_open:
                errors.append(f"Fechamento inesperado '{ch}' na linha {line}")
            else:
                stack.pop()
        i += 1

    for open_ch, open_line in stack:
        errors.append(f"Delimitador '{open_ch}' aberto na linha {open_line} sem fechamento")

    return errors


class TestSyntaxAndStyles(unittest.TestCase):
    """Valida integridade sintática básica de todos os arquivos JS autorais e CSS."""

    def test_todos_scripts_autorais_possuem_delimitadores_balanceados(self) -> None:
        # Arrange
        pairs = {"{": "}", "(": ")", "[": "]"}

        # Act & Assert
        for js_path in AUTHOR_JS_FILES:
            with self.subTest(script=js_path.relative_to(PROJECT_ROOT).as_posix()):
                content = js_path.read_text(encoding="utf-8")
                errors = check_balanced_delimiters(content, pairs, strip_line_comments=True)
                self.assertEqual(errors, [], f"Delimitadores desbalanceados em {js_path.name}: {errors}")

    def test_todos_arquivos_css_possuem_chaves_balanceadas_e_urls_validas(self) -> None:
        # Arrange
        self.assertGreaterEqual(len(CSS_FILES), 8)

        # Act & Assert
        for css_path in CSS_FILES:
            with self.subTest(css=css_path.relative_to(PROJECT_ROOT).as_posix()):
                content = css_path.read_text(encoding="utf-8")
                self.assertTrue(content.strip(), f"Arquivo CSS vazio: {css_path.name}")
                errors = check_balanced_delimiters(content, {"{": "}"}, strip_line_comments=False)
                self.assertEqual(errors, [], f"Chaves desbalanceadas em {css_path.name}: {errors}")

                urls = re.findall(r"url\(\s*['\"]?([^)'\"]+)['\"]?\s*\)", content)
                for ref in urls:
                    resolved = resolve_local_reference(css_path, ref)
                    if resolved is not None:
                        self.assertTrue(resolved.is_file(), f"Asset CSS ausente em {css_path.name}: {ref}")

    def test_tailwind_config_define_tokens_de_tema_obrigatorios(self) -> None:
        # Arrange
        config_path = PROJECT_ROOT / "assets" / "js" / "libs" / "tailwind-config.js"
        required_tokens = [
            "darkMode: 'class'",
            "'dark-primary'",
            "'dark-secondary'",
            "'dark-tertiary'",
            "'dark-surface'",
            "'dark-on-surface'",
            "'dark-outline-variant'",
        ]

        # Act
        content = config_path.read_text(encoding="utf-8")

        # Assert
        for token in required_tokens:
            with self.subTest(token=token):
                self.assertIn(token, content)

    def test_check_balanced_delimiters_detecta_erro_em_entrada_malformada(self) -> None:
        # Arrange
        malformed_js = "function broken() { if (true) { return [1, 2; } }"

        # Act
        errors = check_balanced_delimiters(malformed_js, {"{": "}", "(": ")", "[": "]"})

        # Assert
        self.assertTrue(len(errors) > 0, "Deve reportar delimitadores desbalanceados")


class TestDedicatedJsModules(unittest.TestCase):
    """Cobre contratos específicos de intro-disc.js, ambient-audio.js, planejamento.js, inovacao.js e global.js."""

    def test_intro_disc_define_5_pecas_72_graus_acessibilidade_e_protecao_storage(self) -> None:
        # Arrange
        js_path = PROJECT_ROOT / "assets" / "js" / "pages" / "intro-disc.js"
        js_source = js_path.read_text(encoding="utf-8")

        # Act
        angles = sorted(int(a) for a in re.findall(r"centerAngle:\s*(-?\d+)", js_source))
        diffs = [angles[i + 1] - angles[i] for i in range(len(angles) - 1)]
        logo_match = re.search(r'<img src="([^"]+)"', js_source)

        # Assert
        self.assertEqual(len(angles), 5)
        self.assertEqual(diffs, [72, 72, 72, 72])
        self.assertIn("sessionStorage.getItem(STORAGE_KEY)", js_source)
        self.assertIn("try {", js_source)
        self.assertIn("overlay.setAttribute('role', 'dialog')", js_source)
        self.assertIn("overlay.setAttribute('aria-modal', 'true')", js_source)
        self.assertIsNotNone(logo_match)
        logo_resolved = resolve_local_reference(PROJECT_ROOT / "index.html", logo_match.group(1))
        self.assertIsNotNone(logo_resolved)
        self.assertTrue(logo_resolved.is_file())

    def test_ambient_audio_expoe_api_global_protege_inputs_e_tem_botao_no_index(self) -> None:
        # Arrange
        js_source = (PROJECT_ROOT / "assets" / "js" / "ambient-audio.js").read_text(encoding="utf-8")
        index_parsed = parse_html_file(PROJECT_ROOT / "index.html")

        # Act & Assert
        self.assertIn("btn-ambient-audio", index_parsed.ids)
        self.assertIn("window.AmbientAudio", js_source)
        self.assertIn("toggle: toggle", js_source)
        self.assertIn("start: start", js_source)
        self.assertIn("stop: stop", js_source)
        self.assertIn("tag !== 'input' && tag !== 'textarea'", js_source)
        self.assertIn("Math.max(0, Math.min(1,", js_source)

    def test_planejamento_cargas_eletricas_estao_consistentes_com_filtros_e_totais(self) -> None:
        # Arrange
        js_source = (PROJECT_ROOT / "assets" / "js" / "pages" / "planejamento.js").read_text(encoding="utf-8")
        html_parsed = parse_html_file(PROJECT_ROOT / "pages" / "planejamento.html")
        block = re.search(r"var QUADRO_CARGAS_DATA = \[(.*?)\];", js_source, re.S)
        self.assertIsNotNone(block)

        # Act
        rows = re.findall(
            r"item:\s*'(\d+)'.*?cat:\s*'([^']+)'.*?potTotal:\s*'([^']+)'.*?potCorr:\s*'([^']+)'",
            block.group(1),
        )
        html_filters = {
            btn["attrs"].get("data-carga-filter")
            for btn in html_parsed.buttons
            if btn["attrs"].get("data-carga-filter")
        }
        stage_ids = [f"plan-stage-{idx}" for idx in range(4)]

        # Assert
        self.assertEqual(len(rows), 19)
        self.assertEqual([r[0] for r in rows], [f"{i:02d}" for i in range(1, 20)])

        sum_total = 0.0
        sum_corr = 0.0
        for item, cat, pot_total_str, pot_corr_str in rows:
            pot_total = float(pot_total_str.replace(",", "."))
            pot_corr = float(pot_corr_str.replace(",", "."))
            self.assertIn(cat, html_filters, f"Categoria {cat} do item {item} sem botão de filtro")
            self.assertLessEqual(
                pot_corr,
                pot_total,
                f"Item {item}: potCorr ({pot_corr}) não pode exceder potTotal ({pot_total})",
            )
            sum_total += pot_total
            sum_corr += pot_corr

        self.assertEqual(round(sum_total, 2), 98.42)
        self.assertEqual(round(sum_corr, 2), 87.62)
        self.assertIn("Math.max(0.75, Math.min(2.25,", js_source)
        for stage_id in stage_ids:
            self.assertIn(stage_id, html_parsed.ids)

    def test_inovacao_distribuicao_evidencias_por_etapa_e_navegacao_circular_lightbox(self) -> None:
        # Arrange
        js_source = (PROJECT_ROOT / "assets" / "js" / "pages" / "inovacao.js").read_text(encoding="utf-8")
        block = re.search(r"var EVIDENCIAS = \[(.*?)\];", js_source, re.S)
        self.assertIsNotNone(block)

        # Act
        stages = Counter(re.findall(r"stage:\s*'([^']+)'", block.group(1)))

        # Assert
        self.assertEqual(sum(stages.values()), 12)
        self.assertEqual(stages["DIAGNOSTICO"], 5)
        self.assertEqual(stages["CARGAS"], 3)
        self.assertEqual(stages["NECESSIDADES"], 4)
        self.assertIn("(index + items.length) % items.length", js_source)

    def test_global_js_geometria_star_destroyer_e_rotulos_laterais_star_trek(self) -> None:
        # Arrange
        js_source = (PROJECT_ROOT / "assets" / "js" / "global.js").read_text(encoding="utf-8")
        hull_match = re.search(r"var hullVerts = new Float32Array\(\[(.*?)\]\);", js_source, re.S)
        self.assertIsNotNone(hull_match)

        # Act — 6 triângulos = 18 vértices = 54 coordenadas (cada linha v...[0], v...[1], v...[2] é 1 vértice)
        vertex_lines = re.findall(r"v\w+\[0\],\s*v\w+\[1\],\s*v\w+\[2\]", hull_match.group(1))

        # Assert
        self.assertEqual(len(vertex_lines), 18)
        self.assertEqual(len(vertex_lines) % 3, 0)
        self.assertIn("rightLabel.rotation.y = Math.PI / 2;", js_source)
        self.assertIn("leftLabel.rotation.y = -Math.PI / 2;", js_source)


if __name__ == "__main__":
    unittest.main()
