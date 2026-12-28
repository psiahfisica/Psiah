# Psiah Física — Ensino Médio

Portal estático da Psiah para publicar materiais didáticos em PDF (.pdf) e Word (.docx, .doc), organizado por **ano → matéria → conteúdo**. Cada conteúdo possui cinco áreas de materiais: conteúdo teórico, listas de exercícios, planos de aula, testes e avaliações. A identidade visual usa a logomarca e a mascote oficiais fornecidas pela responsável pelo projeto, com preto e rose gold.

## Navegação

- 1º Ano: Introdução à Física, Cinemática, Dinâmica, Trabalho e Energia, Gravitação e Hidrostática.
- 2º Ano: Termologia, Termodinâmica, Óptica e Ondulatória.
- 3º Ano: Eletrostática, Eletrodinâmica, Eletromagnetismo e Física Moderna.

A organização inicial é uma sugestão editável, não uma grade curricular oficial. Pode ser ajustada em `catalogo.js`.

## Como adicionar um PDF ou Word

1. Abra a pasta `materiais` e selecione o ano, a matéria e o conteúdo desejados.
2. Escolha uma das cinco pastas: `conteudo` (apostilas e resumos), `exercicios` (listas de questões), `planos-de-aula`, `testes` ou `avaliacoes`.
3. Adicione o arquivo PDF ou Word com um nome reconhecível, como `Resumo - Movimento Uniforme.pdf` ou `Resumo - Movimento Uniforme.docx`. É possível disponibilizar os dois formatos na mesma pasta.
4. Faça o commit/push na branch `main`. A automação atualiza o índice e publica o portal; não é necessário editar os links manualmente. Se o material ainda não aparecer, confira se a publicação terminou em Actions. O índice e os links dos arquivos recebem uma versão nova quando os materiais são alterados, inclusive quando um arquivo é substituído sem mudar de nome.

Exemplos:

```
materiais/1-ano/cinematica/movimento-uniforme/conteudo/Resumo - Movimento Uniforme.pdf
materiais/1-ano/cinematica/movimento-uniforme/conteudo/Resumo - Movimento Uniforme.docx
materiais/1-ano/cinematica/movimento-uniforme/exercicios/Lista 01 - Movimento Uniforme.pdf
materiais/1-ano/cinematica/movimento-uniforme/planos-de-aula/Plano de Aula.pdf
materiais/1-ano/cinematica/movimento-uniforme/testes/Teste.pdf
materiais/1-ano/cinematica/movimento-uniforme/avaliacoes/Avaliacao.pdf
```

Os nomes de arquivos aparecem no portal sem a extensão, nas áreas separadas PDF e Word (DOCX ou DOC). Arquivos temporários do Word, ocultos e vazios são ignorados. PDFs podem ser abertos no navegador e baixados; documentos Word podem ser baixados para abrir em um editor compatível. Use apenas materiais que você tem autorização para publicar, pois o site e todos os arquivos serão públicos.

## Como alterar anos, matérias e conteúdos

Edite `catalogo.js`. Mantenha cada `id` único dentro do ano ou da matéria correspondente, sem acentos, espaços ou barras. Cada conteúdo é representado por `[id, título]`. O ID corresponde exatamente à pasta dos materiais. Depois de editar o catálogo, execute `node scripts/preparar_pastas.cjs` para criar as novas pastas. Se alterar um ID já utilizado, mova os arquivos existentes para o novo caminho.

## Prévia local

Abra `index.html` em seu navegador. Para atualizar os arquivos disponíveis localmente depois de colocar/remover materiais, execute `python scripts/gerar_indice.py` ou `python3 scripts/gerar_indice.py`.

## Publicar no GitHub Pages

1. Entre na conta GitHub que será proprietária do portal.
2. Use o repositório público `psiahfisica/Psiah`, com branch `main`.
3. Envie todos os arquivos e pastas deste projeto para a raiz do repositório, incluindo a pasta oculta `.github`.
4. No GitHub, abra **Settings → Pages** e selecione **GitHub Actions** como fonte de publicação.
5. Em **Actions**, execute `Publicar portal de Física` manualmente uma vez se o primeiro envio não tiver iniciado a publicação depois de configurar Pages.
6. Após a publicação, o endereço será `https://psiahfisica.github.io/Psiah/`.

Para executar localmente o primeiro envio com Git, use os comandos abaixo **somente depois de criar o repositório na conta correta** e substituir `<usuario>` pelo login confirmado. A página do GitHub mostrará a URL correta do repositório.

```bash
git init -b main
git add .
git commit -m "Cria portal de Física para o Ensino Médio"
git remote add origin https://github.com/psiahfisica/Psiah.git
git push -u origin main
```

O portal não usa servidor próprio, banco de dados nem bibliotecas externas. Os arquivos são servidos pelo GitHub Pages.
