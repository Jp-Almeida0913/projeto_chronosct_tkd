from pathlib import Path
from threading import Lock

import webview


class ChronosAPI:
    def __init__(self, arquivo_exibicao=None):
        self.arquivo_exibicao = Path(arquivo_exibicao) if arquivo_exibicao else None
        self.janela_exibicao = None
        self.estado_exibicao = {
            "tempo": "01:30",
            "round": 1,
            "roundsAzul": 0,
            "roundsVermelho": 0,
            "pontosAzul": 0,
            "pontosVermelho": 0,
            "faltasAzul": "Kyong-go: 0 | Gam-jeom: 0",
            "faltasVermelho": "Kyong-go: 0 | Gam-jeom: 0",
            "cronometroEstado": "neutro"
        }
        self._lock = Lock()

    def verificar_conexao(self):
        return {
            "sucesso": True,
            "mensagem": "Python conectado ao ChronosCT TKD!",
            "monitores": self.obter_quantidade_monitores()
        }

    def obter_quantidade_monitores(self):
        try:
            return len(webview.screens)
        except Exception:
            return 1

    def verificar_segunda_tela(self):
        try:
            telas = webview.screens
            return {
                "disponivel": len(telas) >= 2,
                "quantidade": len(telas),
                "mensagem": "Segundo monitor detectado." if len(telas) >= 2
                    else "Conecte um segundo monitor para ativar a exibição."
            }
        except Exception:
            return {
                "disponivel": False,
                "quantidade": 1,
                "mensagem": "Não foi possível identificar os monitores conectados."
            }

    def abrir_exibicao(self):
        """Abre o placar limpo em tela cheia no segundo monitor."""
        if self.janela_exibicao is not None:
            try:
                self.janela_exibicao.show()
                return {"sucesso": True, "mensagem": "Exibição já está aberta."}
            except Exception:
                self.janela_exibicao = None

        try:
            telas = webview.screens
            if len(telas) < 2:
                return {
                    "sucesso": False,
                    "mensagem": "Segundo monitor não encontrado. Conecte-o antes de iniciar a luta."
                }
            if self.arquivo_exibicao is None or not self.arquivo_exibicao.exists():
                return {"sucesso": False, "mensagem": "Arquivo da segunda tela não encontrado."}

            self.janela_exibicao = webview.create_window(
                title="ChronosCT TKD - Exibição",
                url=str(self.arquivo_exibicao),
                js_api=self,
                screen=telas[1],
                fullscreen=True,
                resizable=False,
                on_top=True,
                background_color="#080a16"
            )
            self.janela_exibicao.events.closed += self._ao_fechar_exibicao
            return {"sucesso": True, "mensagem": "Exibição aberta no segundo monitor."}
        except Exception as erro:
            self.janela_exibicao = None
            return {
                "sucesso": False,
                "mensagem": f"Não foi possível abrir a segunda tela: {erro}"
            }

    def _ao_fechar_exibicao(self):
        self.janela_exibicao = None

    def fechar_exibicao(self):
        janela = self.janela_exibicao
        self.janela_exibicao = None
        if janela is not None:
            try:
                janela.destroy()
            except Exception:
                pass
        return {"sucesso": True}

    def atualizar_estado_exibicao(self, estado):
        if isinstance(estado, dict):
            with self._lock:
                self.estado_exibicao.update(estado)
        return {"sucesso": True}

    def obter_estado_exibicao(self):
        with self._lock:
            return dict(self.estado_exibicao)

    def criar_luta(self, minutos, segundos):
        try:
            minutos = int(minutos)
            segundos = int(segundos)
        except (ValueError, TypeError):
            return {"sucesso": False, "mensagem": "Informe um tempo válido."}

        if minutos < 0 or minutos > 59:
            return {"sucesso": False, "mensagem": "Os minutos devem estar entre 0 e 59."}
        if segundos < 0 or segundos > 59:
            return {"sucesso": False, "mensagem": "Os segundos devem estar entre 0 e 59."}

        tempo_total = (minutos * 60) + segundos
        if tempo_total == 0:
            return {"sucesso": False, "mensagem": "A duração da luta precisa ser maior que zero."}

        return {
            "sucesso": True,
            "mensagem": "Luta configurada com sucesso!",
            "minutos": minutos,
            "segundos": segundos,
            "tempo_total": tempo_total
        }
