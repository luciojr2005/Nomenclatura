# Nomenclatura DNIT

Aplicacao local para gerar e validar nomes de arquivos conforme o padrao:

```text
FASE_TIPO_DISCIPLINA_RODOVIA_TRECHO_VERSAO
```

Exemplo:

```text
PE_IMP_PAV_BR-020-BA_km30-km150_V2
```

## Como executar

No Windows, de dois cliques no arquivo executavel:

```text
Nomenclatura-DNIT.exe
```

Se preferir usar o lancador em lote, tambem existe:

```text
Nomenclatura-DNIT.bat
```

Ele inicia o servidor local e abre automaticamente:

```text
http://127.0.0.1:4173
```

Tambem e possivel executar pelo terminal:

```bash
npm start
```

## Funcionalidades

- Geracao automatica da nomenclatura.
- Validacao de fase, tipo de intervencao, disciplina, rodovia, UF, trecho e versao.
- Validacao de nomes existentes.
- Botao para copiar o nome gerado.

## Observacao

Este lancador depende de Node.js. No computador atual, ele tenta usar primeiro o Node incluido no ambiente do Codex; se nao encontrar, tenta usar o comando `node` instalado no Windows.

TESTE