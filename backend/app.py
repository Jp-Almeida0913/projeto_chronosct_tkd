class ChronosAPI:

    def verificar_conexao(self):
        return {
            "sucesso": True,
            "mensagem" : "Python conectado ao ChronosCT TKD!"
        }

    def criar_luta(seld, minutos, segundos):

        try:
            minutos = int(minutos)
            segundos = int(segundos)

        except (ValueError, TypeError):
            return {
                "sucesso" : False,
                "mensagem" : "Informe um tempo válido."
            }

        if minutos < 0 or minutos > 59:
            return {
                "sucesso": False,
                "mensagem" : "Os minutos devem estar entre 0 e 59."
            }

        if  segundos < 0 or segundos > 59:
            return{
                "sucesso" : False,
                "mensagem" : "Os segundos devem estar entre 0 e 59."
            }

        tempo_total = (minutos * 60) + segundos

        if tempo_total == 0:
            return {
                "sucesso" : False,
                "mensagem" : "A duração da luta precisa ser maior que zero."
            }

        return {
            "sucesso" : True,
            "mensagem" : "Luta configurada com sucesso!",
            "minutos" : minutos,
            "segundos" : segundos,
            "tempo_total" : tempo_total
        }
