#!/usr/bin/env python3
"""Gera arquivos.js a partir dos arquivos PDF e Word presentes em materiais/."""
import hashlib
import json
import re
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
BASE = ROOT / "materiais"


def nome_legivel(path):
    return re.sub(r"\s+", " ", path.stem.replace("_", " ").replace("-", " ")).strip()


def chave_natural(path):
    return [[0, int(part)] if part.isdigit() else [1, part.casefold()]
            for part in re.split(r"(\d+)", path.name)]


def versao_arquivo(path):
    hash_arquivo = hashlib.sha256()
    with path.open("rb") as arquivo:
        for bloco in iter(lambda: arquivo.read(1024 * 1024), b""):
            hash_arquivo.update(bloco)
    return hash_arquivo.hexdigest()[:16]


def gerar_indice():
    indice = {}
    for arquivo in sorted((p for p in BASE.rglob("*") if p.is_file() and p.suffix.lower() in {".pdf", ".docx", ".doc"}), key=lambda p: (p.parent.as_posix().casefold(), chave_natural(p), p.name)):
        if arquivo.name.startswith(("~$", ".")) or arquivo.stat().st_size == 0:
            print(f"AVISO: ignorado, arquivo temporário, oculto ou vazio: {arquivo.relative_to(ROOT)}")
            continue
        partes = arquivo.relative_to(BASE).parts
        if len(partes) != 5 or partes[3] not in ("conteudo", "exercicios", "planos-de-aula", "testes", "avaliacoes"):
            print(f"AVISO: ignorado, estrutura incorreta: {arquivo.relative_to(ROOT)}")
            continue
        url = "/".join(quote(parte, safe="") for parte in arquivo.relative_to(ROOT).parts)
        url += "?v=" + versao_arquivo(arquivo)
        chave = "/".join(partes[:-1])
        indice.setdefault(chave, []).append({"titulo": nome_legivel(arquivo), "url": url, "formato": arquivo.suffix[1:].upper()})
    indice_js = (
        "// Gerado automaticamente por scripts/gerar_indice.py. Não edite à mão.\n"
        + "const ARQUIVOS = " + json.dumps(indice, ensure_ascii=False, indent=2) + ";\n"
    )
    (ROOT / "arquivos.js").write_text(indice_js, encoding="utf-8")

    # Cada mudança de catálogo de arquivos gera uma nova URL para o índice,
    # evitando que o navegador continue utilizando o índice da publicação anterior.
    versao = hashlib.sha256(indice_js.encode("utf-8")).hexdigest()[:16]
    html_path = ROOT / "index.html"
    if html_path.is_file():
        html = html_path.read_text(encoding="utf-8")
        atualizado, total = re.subn(
            r'(<script\s+src=")arquivos\.js(?:\?[^"]*)?(")',
            lambda m: f"{m.group(1)}arquivos.js?v={versao}{m.group(2)}",
            html,
        )
        if total == 1:
            html_path.write_text(atualizado, encoding="utf-8")
        else:
            raise RuntimeError("Não foi possível localizar a referência única ao índice de arquivos.")
    print(f"{sum(map(len, indice.values()))} arquivo(s) indexado(s).")


if __name__ == "__main__":
    gerar_indice()
