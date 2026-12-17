# Portal SENAI DS

Site do curso **Técnico em Desenvolvimento de Sistemas** do SENAI-SP: 1.200 horas,
4 semestres, 17 unidades curriculares, numa trilha única em JavaScript — do Visualg
ao Node/Express com MVC, PostgreSQL, React, React Native e ESP32.

Esta é a **estrutura inicial**: página principal com os 4 semestres, cards das
unidades, busca/filtro e a matriz do curso, mais uma página por unidade curricular
com ementa, tópicos, capacidades e o mapa das 20 semanas. O
[plano de curso oficial (PDF)](Plano_de_Curso_TDS_2024-2025__1.PDF) fica na raiz
do repositório e está ligado na página principal e em cada unidade. A persona do portal é o **Mini Craque SENAI** (assets em `assets/`), que aparece na
página principal e em cada unidade com uma pose diferente. Slides e apostilas ainda **não**
estão ligados: cada página de unidade tem a seção de material marcada como
"em breve", pronta para receber os links.

## Estrutura

```
portal-senai-ds/
├── Plano_de_Curso_TDS_2024-2025__1.PDF  # plano de curso oficial do SENAI-SP (fonte da matriz e das capacidades)
├── index.html          # página principal: curso, semestres, busca e matriz
├── unidades/           # uma página por unidade curricular (17)
│   ├── logica-de-programacao.html
│   ├── sistemas-operacionais.html
│   ├── ...             # (semestres 1 a 4; partes 1/2/3 indicadas no título)
│   └── projetos-de-software-3.html
├── assets/             # persona Mini Craque SENAI (hero, poses por unidade, folha de referência)
├── css/
│   └── style.css       # visual compartilhado: papel quente, tinta, vermelhão
└── js/
    └── main.js         # busca e filtro por semestre na página principal
```

HTML, CSS e JavaScript puros, sem framework e sem etapa de build. Tipografia:
Fraunces (títulos), Literata (texto), Inter (rótulos e menus) e JetBrains Mono
(código), via Google Fonts.

## Como rodar localmente

Qualquer servidor estático serve. Na pasta do projeto:

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

Abrir o `index.html` direto no navegador também funciona.

## A matriz em resumo

| Semestre | Unidades | Carga |
|---|---|---|
| 1º | Lógica de Programação e Algoritmos (75h) · Sistemas Operacionais (90h) · Levantamento de Requisitos (60h) · Arquitetura de Redes com IoT (75h) | 300h |
| 2º | Banco de Dados (75h) · Linguagem de Marcação (75h) · Back-End parte 1 (105h) · Projetos de Software parte 1 (45h) | 300h |
| 3º | Back-End parte 2 (120h) · Front-End parte 1 (75h) · Dispositivos Móveis parte 1 (60h) · Projetos de Software parte 2 (45h) | 300h |
| 4º | Front-End parte 2 (75h) · Dispositivos Móveis parte 2 (60h) · Internet das Coisas (75h) · Teste de Software (45h) · Projetos de Software parte 3 (45h) | 300h |
| **Total** | **17 registros de unidade (12 matérias juntando as partes)** | **1.200h** |

Os títulos das 20 semanas dos semestres 1 a 3 vêm das apostilas do curso.
O 4º semestre está marcado como "em construção" até a apostila dele existir.

## Publicar

Por ser estático, publica em qualquer hospedagem de site estático. Na Vercel,
basta importar este repositório sem comando de build e com a pasta raiz como
diretório de saída.

## Próximos passos

1. Ligar slides e apostilas na seção "Material da unidade" de cada página.
2. Preencher o conteúdo detalhado unidade a unidade.
3. Detalhar as 20 semanas do 4º semestre quando a apostila dele for gerada.
