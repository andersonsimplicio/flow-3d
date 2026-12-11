"""Testes automatizados de integridade estrutural, assets, links e acessibilidade HTML."""

from __future__ import annotations

import tempfile
import unittest
from collections import Counter
from pathlib import Path

from tests.helpers import (
    ACTIVE_HTML_PAGES,
    PROJECT_ROOT,
    is_within_project,
    parse_html_file,
    resolve_local_reference,
)


class TestHtmlIntegrity(unittest.TestCase):
    """Valida estrutura HTML5, assets locais, navegação e acessibilidade das páginas ativas."""

    def test_todas_paginas_ativas_existem_no_repositorio(self) -> None:
        # Arrange
        expected_pages = ACTIVE_HTML_PAGES

        # Act
        missing = [p for p in expected_pages if not p.is_file()]

        # Assert
        self.assertEqual(missing, [], f"Páginas HTML obrigatórias ausentes: {missing}")

    def test_paginas_possuem_estrutura_html5_e_metadados_obrigatorios(self) -> None:
        for page in ACTIVE_HTML_PAGES:
            with self.subTest(page=page.relative_to(PROJECT_ROOT).as_posix()):
                # Arrange & Act
                parsed = parse_html_file(page)
                has_utf8 = any(
                    (m.get("charset") or "").upper() == "UTF-8" for m in parsed.metas
                )
                has_viewport = any(
                    (m.get("name") or "").lower() == "viewport" for m in parsed.metas
                )

                # Assert
                self.assertTrue(parsed.has_doctype, "Falta declaração <!DOCTYPE html>")
                self.assertEqual(parsed.html_attrs.get("lang"), "pt-BR")
                self.assertTrue(has_utf8, "Falta <meta charset='UTF-8'>")
                self.assertTrue(has_viewport, "Falta <meta name='viewport'>")
                self.assertTrue(parsed.title.strip(), "Tag <title> está vazia")
                self.assertIn("main", parsed.tags, "Falta elemento semântico <main>")

    def test_paginas_nao_possuem_ids_duplicados(self) -> None:
        for page in ACTIVE_HTML_PAGES:
            with self.subTest(page=page.relative_to(PROJECT_ROOT).as_posix()):
                # Arrange & Act
                parsed = parse_html_file(page)
                duplicates = {
                    elem_id: count
                    for elem_id, count in Counter(parsed.ids).items()
                    if count > 1
                }

                # Assert
                self.assertEqual(
                    duplicates,
                    {},
                    f"IDs duplicados encontrados em {page.name}: {duplicates}",
                )

    def test_scripts_estilos_imagens_e_links_internos_apontam_para_arquivos_existentes(self) -> None:
        for page in ACTIVE_HTML_PAGES:
            with self.subTest(page=page.relative_to(PROJECT_ROOT).as_posix()):
                # Arrange
                parsed = parse_html_file(page)
                references: list[tuple[str, str]] = []
                references.extend(("script", src) for src in parsed.scripts)
                references.extend(("stylesheet", href) for href in parsed.stylesheets)
                references.extend(
                    ("img", img.get("src") or "")
                    for img in parsed.images
                    if (img.get("src") or "").strip()
                )
                references.extend(("link", href) for href in parsed.links)

                # Act
                broken: list[str] = []
                for kind, ref in references:
                    resolved = resolve_local_reference(page, ref)
                    if resolved is None:
                        continue
                    if not is_within_project(resolved) or not resolved.is_file():
                        broken.append(f"{kind}='{ref}'")

                # Assert
                self.assertEqual(
                    broken,
                    [],
                    f"Referências locais quebradas em {page.name}: {broken}",
                )

    def test_navegacao_bidirecional_entre_hub_e_paginas_de_pilares(self) -> None:
        # Arrange
        index_path = PROJECT_ROOT / "index.html"
        pillar_pages = [p for p in ACTIVE_HTML_PAGES if p != index_path]

        # Act
        index_parsed = parse_html_file(index_path)
        index_targets = {
            resolve_local_reference(index_path, href) for href in index_parsed.links
        }

        # Assert — index.html alcança todas as 5 páginas de pilares
        for pillar_page in pillar_pages:
            self.assertIn(
                pillar_page.resolve(),
                index_targets,
                f"index.html não possui link para {pillar_page.name}",
            )

        # Assert — cada página de pilar retorna ao index.html
        for pillar_page in pillar_pages:
            with self.subTest(page=pillar_page.name):
                parsed = parse_html_file(pillar_page)
                targets = {
                    resolve_local_reference(pillar_page, href) for href in parsed.links
                }
                self.assertIn(
                    index_path.resolve(),
                    targets,
                    f"{pillar_page.name} não possui link de retorno para index.html",
                )

    def test_acessibilidade_basica_imagens_botoes_e_modais(self) -> None:
        for page in ACTIVE_HTML_PAGES:
            with self.subTest(page=page.relative_to(PROJECT_ROOT).as_posix()):
                # Arrange & Act
                parsed = parse_html_file(page)

                # Assert — toda imagem possui atributo alt (mesmo que vazio para decorativas)
                imgs_without_alt = [
                    img.get("src") for img in parsed.images if "alt" not in img
                ]
                self.assertEqual(
                    imgs_without_alt,
                    [],
                    f"Imagens sem atributo alt em {page.name}: {imgs_without_alt}",
                )

                # Assert — todo botão possui texto visível ou aria-label
                unlabeled_buttons = [
                    btn["attrs"].get("id") or btn["attrs"]
                    for btn in parsed.buttons
                    if not btn["text"].strip() and not (btn["attrs"].get("aria-label") or "").strip()
                ]
                self.assertEqual(
                    unlabeled_buttons,
                    [],
                    f"Botões sem texto ou aria-label em {page.name}: {unlabeled_buttons}",
                )

                # Assert — todo modal role='dialog' declara aria-modal='true'
                for dialog in parsed.dialogs:
                    self.assertEqual(
                        dialog.get("aria-modal"),
                        "true",
                        f"Modal sem aria-modal='true' em {page.name}: {dialog.get('id')}",
                    )


class TestHtmlParserHelpersEdgeCases(unittest.TestCase):
    """Cobre casos de borda e tratamento de erros dos utilitários de inspeção HTML."""

    def test_resolve_local_reference_ignora_urls_externas_ancoras_e_vazias(self) -> None:
        # Arrange
        base = PROJECT_ROOT / "index.html"
        non_local_refs = [
            "",
            "   ",
            "#secao",
            "https://example.com/lib.js",
            "http://localhost:8080/page",
            "mailto:contato@senai.br",
            "data:image/png;base64,AAA",
            "javascript:void(0)",
        ]

        # Act & Assert
        for ref in non_local_refs:
            with self.subTest(ref=ref):
                self.assertIsNone(resolve_local_reference(base, ref))

    def test_resolve_local_reference_remove_querystring_e_fragmento(self) -> None:
        # Arrange
        base = PROJECT_ROOT / "pages" / "resultados.html"

        # Act
        resolved = resolve_local_reference(base, "../index.html?view=hub#top")

        # Assert
        self.assertEqual(resolved, (PROJECT_ROOT / "index.html").resolve())

    def test_parse_html_file_com_arquivo_inexistente_lanca_file_not_found(self) -> None:
        # Arrange
        missing_path = PROJECT_ROOT / "pages" / "nao_existe_999.html"

        # Act & Assert
        with self.assertRaises(FileNotFoundError):
            parse_html_file(missing_path)

    def test_parse_html_file_com_html_vazio_retorna_estrutura_segura(self) -> None:
        # Arrange
        with tempfile.TemporaryDirectory() as tmpdir:
            empty_html = Path(tmpdir) / "empty.html"
            empty_html.write_text("", encoding="utf-8")

            # Act
            parsed = parse_html_file(empty_html)

            # Assert
            self.assertFalse(parsed.has_doctype)
            self.assertEqual(parsed.title, "")
            self.assertEqual(parsed.ids, [])
            self.assertEqual(parsed.links, [])


if __name__ == "__main__":
    unittest.main()
