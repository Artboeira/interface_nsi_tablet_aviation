# JHSF | Aviation Show — Interface Tablet

Interface touchscreen para tablet (Galaxy Tab S10, 2560×1600, paisagem)
servida pelo web server do Resolume Arena (porta 8080). Cada toque
dispara uma coluna do Arena, que toca o pacote vídeo + áudio + DMX
sincronizado no painel de LED.

Mesma arquitetura das interfaces _São Paulo Surf Club_ e _Santa Helena_:
HTML/CSS/JS estáticos, sem build, sem framework. O visual segue
exclusivamente o conteúdo do storyboard fornecido (PDF anexo na pasta
`JHSF | Aviation Show | Storyboard iPad/`).

> **Nota:** o fundo preto, a pill "STORYBOARD" e as labels dos cantos
> que aparecem no PDF eram apenas a apresentação dos slides — não
> fazem parte da interface. A interface real é o retângulo olivado
> preenchendo a tela inteira.

## Estrutura

```
interface_tablet/
├── index.html         ← Home: cartão JHSF + INICIAR VÍDEO / DEMAIS VÍDEOS
├── videos.html        ← Grade 4×2 das 8 marcas + VOLTAR
├── css/
│   └── main.css       ← Todos os estilos, lidos do storyboard
├── js/
│   ├── config.js      ← IP do Arena + mapa de colunas (editar por deploy)
│   ├── resolume-api.js  ← Wrapper REST do Arena
│   └── navigation.js    ← Controller de toque, inatividade e disparos
└── assets/
    ├── brands/        ← PNG/SVG dos 8 logotipos de marca
    ├── buttons/       ← (opcional) imagens de botão extraídas do storyboard
    └── backgrounds/   ← (opcional) backgrounds extraídos do storyboard
```

## Fluxo de telas

```
index.html ──(INICIAR VÍDEO)──→ dispara coluna 2 (vídeo principal)
           ──(DEMAIS VÍDEOS)──→ videos.html
                                 ↳ toque em uma marca → coluna 3–10
                                 ↳ VOLTAR → index.html
```

A home dispara `standby` (coluna 1) automaticamente ao carregar, e o
timer de inatividade (11 min) reabre a home + standby em qualquer tela.

## Mapeamento de colunas no Resolume

Editar em [js/config.js](js/config.js):

| Conteúdo                                       | Coluna |
|------------------------------------------------|:------:|
| Vídeo de espera (standby)                      |   1    |
| Vídeo institucional JHSF (INICIAR VÍDEO)       |   2    |
| Boa Vista Estates                              |   3    |
| Fazenda Santa Helena                           |   4    |
| Reserva Cidade Jardim                          |   5    |
| São Paulo Surf Club Residences                 |   6    |
| JHSF Fasano Sardegna                           |   7    |
| Boa Vista Village                              |   8    |
| Fasano Las Piedras                             |   9    |
| JHSF Clubs                                     |   10   |

Cada coluna do Arena empilha todas as camadas necessárias (vídeo,
áudio, DMX) — disparar a coluna conecta todos os clips daquela coluna
simultaneamente.

## Tokens visuais (lidos do storyboard)

Definidos em `css/main.css` na regra `:root`:

| Token         | Valor                    | Uso                          |
|---------------|--------------------------|------------------------------|
| `--card-bg`   | `#91824F`                | Fundo da tela (olivado)      |
| `--card-fg`   | `#EDE5D3`                | Texto e logos                |
| `--rule`      | `rgba(237,229,211,0.55)` | Hairlines e separadores      |

Quando o cliente entregar o swatch oficial JHSF, basta atualizar
`--card-bg` aqui.

## Tipografia

Por ora o CSS usa fallbacks de sistema (`Helvetica Neue`/`Helvetica`/
`Arial` para display, monospace nativo para labels). Se o cliente
fornecer as famílias específicas usadas no storyboard:

1. Coloque os arquivos em `css/fonts/` (criar a pasta).
2. Adicione `@font-face` no topo de `main.css`.
3. Substitua os valores em `--font-display` e `--font-mono`.

## Configuração por deploy

1. Em `js/config.js`:
   - `server.ip` — IP da máquina rodando o Resolume Arena
   - colunas em `clips.standby`, `clips.videoPrincipal`, `brands.*.column`
   - `ui.inactivityTimeout` — milissegundos antes de voltar ao standby
2. Substituir os logos em `assets/brands/` por PNGs/SVGs monocromáticos
   (preferencialmente SVG com `fill="currentColor"`; ver nota abaixo).
3. Copiar a pasta inteira para o diretório de web root configurado no
   Resolume Arena (`Preferences → Web Server → Document Root`).
4. Acessar `http://[IP_DO_ARENA]:8080/` pelo tablet em modo quiosque.

## Assets de marca

Os logotipos vêm em PNG monocromático cream sobre transparente, já
prontos para sobrepor o fundo olivado. Os arquivos esperados em
`assets/brands/` (já presentes):

| PNG                              | Marca                                   |
|----------------------------------|------------------------------------------|
| `JHSF.png`                       | Logo principal (título das duas telas)  |
| `estates.png`                    | Boa Vista Estates                       |
| `santa-helena.png`               | Fazenda Santa Helena                    |
| `reserva-cidade-jardim.png`      | Reserva Cidade Jardim                   |
| `surf-club-residences.png`       | São Paulo Surf Club Residences          |
| `fasano-sardegna.png`            | JHSF Fasano Sardegna                    |
| `boa-vista-village.png`          | Boa Vista Village                       |
| `fasano-las-piedras.png`         | Fasano Las Piedras                      |
| `clubs.png`                      | JHSF Clubs                              |

Outros PNGs presentes na pasta (`residencia-alemanha.png`,
`sp-surf-club.png`, `fasano-tennis-club.png`) não entram na grade da
v1 — ficam disponíveis para uma eventual expansão futura.

## Desenvolvimento local

Sem build. Abrir o `index.html` direto no navegador para iterar no
visual. Para testar disparos no Arena, servir os arquivos pelo
próprio Arena (ou via `python3 -m http.server`) e ajustar `server.ip`
no config para apontar para o Arena na rede.

```bash
open index.html

# teste de conectividade com Arena rodando
curl http://localhost:8080/api/v1/product
```

## Pendências aguardando assets do cliente

- [ ] PNGs / SVGs dos 8 logotipos de marca em `assets/brands/`.
- [ ] Swatch oficial do tom olivado JHSF (para substituir `--card-bg`).
- [ ] Famílias tipográficas oficiais usadas no storyboard.
- [ ] Eventuais imagens de botão (raster) em `assets/buttons/`, caso
      o cliente queira substituir o estilo CSS atual.
