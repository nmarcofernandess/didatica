# Check

Indicador de estado circular: feito, rodando, na fila ou bloqueado.

**Quando usar:** no fim de uma linha, num nó ou no centro de um estado vazio (`--lg`).

**O que você fornece:** `.dm-check` + `--ok` (com o SVG de check), `--muted` (feito, mas fora de foco), `--running` (adicione `.dm-anim` para girar), `--pending`, `--blocked` (com o ícone proibido). `.dm-check--lg` para 56px.

**Faça:** ligue o check ao fim de uma barra: ele aparece quando ela completa.
**Evite:** usar verde sem o desenho do check.
