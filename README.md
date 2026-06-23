# PasswordGenerator Pro

Extensão para Chrome/Edge/Brave que gera senhas usando `window.crypto.getRandomValues`
com rejection sampling para eliminar modulo bias — sem rede, sem telemetria, sem dependências de runtime.

## Segurança

| Mecanismo | Implementação |
|---|---|
| Fonte de entropia | `Web Crypto API` — CSPRNG nativo do browser |
| Distribuição uniforme | Fisher-Yates shuffle sobre array de caracteres |
| Bias de módulo | Rejection sampling com `Uint16` (rejeição < 0,15% para qualquer charset ASCII) |
| Superfície de ataque | Zero permissões de rede — geração 100% local |

O bias de módulo é o problema silencioso da maioria dos geradores: `Math.random() % charsetSize`
ou mesmo `Uint32 % charsetSize` favorece os primeiros `(2³² % N)` caracteres com probabilidade
ligeiramente maior. Esta implementação elimina isso via rejection sampling.

## Conjuntos de caracteres

- Maiúsculas: `A–Z` + `Ñ`
- Minúsculas: `a–z` + `ñ`
- Números: `0–9`
- Símbolos: `@#$%^&*()_+~\`|}{[]:;><,./-=¬^"°¿?¡!`

## Instalação

### Usuário final

> Aguardando publicação na Chrome Web Store.

### Build local

Requer Node.js 18+.

```bash
git clone https://github.com/bruceskills/password-generator-pro
cd password-generator-pro
npm install
npm run build
```

1. Abra `chrome://extensions`
2. Ative **Developer mode**
3. Clique em **Load unpacked** e selecione a pasta `dist/`

## Stack

- TypeScript + Vite + crxjs
- Web Crypto API
- Manifest V3

## Licença

MIT — veja [LICENSE](./LICENSE).

---

Desenvolvido por [BRUCESKILLS™](https://github.com/bruceskills)