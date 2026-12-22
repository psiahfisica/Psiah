# Psiah Física — Ensino Médio

Portal estático da Psiah para publicar materiais didáticos em PDF, organizado por **série → matéria → conteúdo**. Cada conteúdo tem duas áreas: conteúdo teórico (apostilas, resumos etc.) e listas de exercícios. A identidade visual usa a logomarca e a mascote oficiais fornecidas pela responsável pelo projeto, com preto e rose gold.

## Navegação

- 1ª série: Introdução à Física, Cinemática, Dinâmica, Trabalho e Energia, Gravitação e Hidrostática.
- 2ª série: Termologia, Termodinâmica, Óptica e Ondulatória.
- 3ª série: Eletrostática, Eletrodinâmica, Eletromagnetismo e Física Moderna.

A organização inicial é uma sugestão editável, não uma grade curricular oficial. Pode ser ajustada em `catalogo.js`.

## Como adicionar um PDF

1. Abra a pasta `materiais` e entre na série, matéria e conteúdo desejados.
2. Escolha a pasta `conteudo` (apostilas e resumos) ou `exercicios` (listas de questões).
3. Adicione o PDF com um nome reconhecível, como `Resumo - Movimento Uniforme.pdf`.
4. Faça o commit/push na branch `main`. A automação atualiza o índice e publica o portal; não é necessário editar os links manualmente.

Exemplos:

```
materiais/1-ano/cinematica/movimento-uniforme/conteudo/Resumo - Movimento Uniforme.pdf
materiais/1-ano/cinematica/movimento-uniforme/exercicios/Lista 01 - Movimento Uniforme.pdf
```

Os nomes de arquivos aparecem no portal sem a extensão `.pdf`. Use apenas materiais que você tem autorização para publicar, pois o site e seus PDFs serão públicos.

## Como alterar séries, matérias e conteúdos

Edite `catalogo.js`. Mantenha cada `id` único dentro de sua respectiva série/matéria, sem acentos, espaços ou barras. Cada conteúdo é representado por `[id, título]`. O ID corresponde exatamente à pasta dos PDFs. Depois de editar o catálogo, execute `node scripts/preparar_pastas.cjs` para criar as novas pastas. Se alterar um ID já utilizado, mova os PDFs existentes para o novo caminho.

## Prévia local

Abra `index.html` em seu navegador. Para atualizar os arquivos disponíveis localmente depois de colocar/remover PDFs, execute `python scripts/gerar_indice.py` ou `python3 scripts/gerar_indice.py`.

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
