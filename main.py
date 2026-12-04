import sys
from pathlib import Path

import webview

from backend.app import ChronosAPI


def obter_caminho_recurso(caminho):
    """Localiza arquivos durante o desenvolvimento e no executável."""
    if getattr(sys, "frozen", False):
        pasta_base = Path(sys._MEIPASS)
    else:
        pasta_base = Path(__file__).resolve().parent
    return pasta_base / caminho


def main():
    pasta_frontend = obter_caminho_recurso(Path("frontend"))
    arquivo_html = pasta_frontend / "index.html"
    arquivo_exibicao = pasta_frontend / "exibicao.html"

    if not arquivo_html.exists():
        raise FileNotFoundError(f"Arquivo da interface não encontrado: {arquivo_html}")
    if not arquivo_exibicao.exists():
        raise FileNotFoundError(f"Arquivo de exibição não encontrado: {arquivo_exibicao}")

    api = ChronosAPI(arquivo_exibicao)

    webview.create_window(
        title="ChronosCT TKD",
        url=str(arquivo_html),
        js_api=api,
        width=1100,
        height=700,
        min_size=(360, 480),
        resizable=True,
        background_color="#101522"
    )

    modo_debug = not getattr(sys, "frozen", False)
    webview.start(debug=modo_debug)


if __name__ == "__main__":
    main()
