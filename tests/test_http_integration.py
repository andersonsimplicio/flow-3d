"""Testes de integração HTTP local (127.0.0.1) validando entrega estática e tratamento de 404."""

from __future__ import annotations

import csv
import functools
import io
import re
import threading
import unittest
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.error import HTTPError
from urllib.request import urlopen

from tests.helpers import EXPECTED_CSV_COLUMNS, PROJECT_ROOT


class _QuietHandler(SimpleHTTPRequestHandler):
    """Handler HTTP estático silencioso para manter a saída dos testes limpa."""

    def log_message(self, format: str, *args: object) -> None:  # noqa: A002
        return


class TestLocalHttpIntegration(unittest.TestCase):
    """Sobe um servidor HTTP estático isolado em porta efêmera para validar rotas e assets reais."""

    server: ThreadingHTTPServer
    thread: threading.Thread
    base_url: str

    @classmethod
    def setUpClass(cls) -> None:
        handler = functools.partial(_QuietHandler, directory=str(PROJECT_ROOT))
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
        port = cls.server.server_address[1]
        cls.base_url = f"http://127.0.0.1:{port}"
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls) -> None:
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join(timeout=2)

    def _get(self, path: str) -> tuple[int, str, bytes]:
        with urlopen(f"{self.base_url}{path}", timeout=5) as resp:
            return resp.status, resp.headers.get("Content-Type", ""), resp.read()

    def test_todas_paginas_html_retornam_200_com_conteudo_valido(self) -> None:
        # Arrange
        routes = [
            "/index.html",
            "/pages/colaboracao.html",
            "/pages/inovacao.html",
            "/pages/integracao.html",
            "/pages/planejamento.html",
            "/pages/resultados.html",
        ]

        # Act & Assert
        for route in routes:
            with self.subTest(route=route):
                status, content_type, body = self._get(route)
                self.assertEqual(status, 200)
                self.assertIn("text/html", content_type)
                self.assertIn(b"<!DOCTYPE html>", body)

    def test_csv_servido_via_http_contem_cabecalho_e_250_registros(self) -> None:
        # Arrange
        csv_route = "/data/escola_integradora_dados_compilados_final.csv"

        # Act
        status, _, body = self._get(csv_route)
        reader = csv.DictReader(io.StringIO(body.decode("utf-8-sig")))
        rows = list(reader)

        # Assert
        self.assertEqual(status, 200)
        self.assertEqual(list(reader.fieldnames or []), EXPECTED_CSV_COLUMNS)
        self.assertEqual(len(rows), 250)

    def test_midias_principais_e_imagens_de_inovacao_retornam_200(self) -> None:
        # Arrange
        js_inovacao = (PROJECT_ROOT / "assets" / "js" / "pages" / "inovacao.js").read_text(encoding="utf-8")
        ev_srcs = re.findall(r"src:\s*'\.\./([^']+)'", js_inovacao)
        media_routes = [
            "/assets/audio/choral-chambers.mp3",
            "/assets/video/video_1.mp4",
            "/assets/img/logo.png",
            "/assets/img/planejamento/layout-eletrico-laboratorio-alimentos.png",
            "/assets/img/planejamento/distribuicao-divisao-circuitos.png",
            "/assets/js/global.js",
            "/assets/js/ambient-audio.js",
        ] + [f"/{src}" for src in ev_srcs]

        # Act & Assert
        for route in media_routes:
            with self.subTest(route=route):
                status, _, body = self._get(route)
                self.assertEqual(status, 200)
                self.assertGreater(len(body), 0)

    def test_rotas_inexistentes_retornam_erro_404(self) -> None:
        # Arrange
        missing_routes = [
            "/pages/pagina_inexistente.html",
            "/assets/img/nao_existe.png",
            "/data/base_inexistente.csv",
        ]

        # Act & Assert
        for route in missing_routes:
            with self.subTest(route=route):
                with self.assertRaises(HTTPError) as ctx:
                    self._get(route)
                self.assertEqual(ctx.exception.code, 404)


if __name__ == "__main__":
    unittest.main()
