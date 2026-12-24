# Empacotamento como *skill*

Para quem usa um agente de IA com suporte a *skills*. É conveniência: todo o conteúdo está em [`metodo/`](../metodo/) e [`acervos/`](../acervos/) como markdown comum e se lê sem ferramenta nenhuma.

`SKILL.md` é o ponto de entrada. As referências que ele cita não ficam versionadas aqui — seriam cópia do que já está em `metodo/` e `acervos/`, e duas cópias divergem. O script monta o pacote a partir dos arquivos canônicos:

```
./build-skill.sh
```

Gera `genealogia-luso-brasileira.skill` na raiz do repositório (um zip), com `SKILL.md`, as referências copiadas e o gerador.

O nome interno do *skill* é `genealogia-luso-brasileira`, sem o "ítalo" do nome do repositório, por compatibilidade com instalações existentes.
