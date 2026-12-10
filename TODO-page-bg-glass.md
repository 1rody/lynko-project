# TODO: bg da página + bg do card + vidro on/off

Três coisas separadas:
- **bg da página** (atrás de tudo)
- **bg do card do lynko** (já existe: `theme.background` + `backgroundImage`)
- **vidro on/off** no card

## 1. `src/types/lynko.ts`
- No `LynkoTheme`: `page: string;`
- No `Lynko`: `pageImage?: string;` e `glass: boolean;`

## 2. `src/data/defaultLynko.ts`
- `page: "#f5f5f5"` dentro do theme, `glass: false` no lynko.
- Os temas prontos também precisam do `page`, senão o TS reclama.

## 3. `src/context/LynkoContext.tsx` (useEffect que lê o localStorage)
O lynko salvo antigo não tem os campos novos. Trocar por:
```ts
if (saved) setLynko({ ...defaultLynko, ...JSON.parse(saved) });
```
Não precisa de função nova: `setField("glass", ...)`, `setField("pageImage", ...)` e `setColor("page", ...)` já resolvem.

## 4. `src/components/lynko/Model.tsx`
- `<section>` de fora (h-screen): `style` com `backgroundColor: theme.page` + `backgroundImage` de `lynko.pageImage` (mesma lógica do card).
- `#lynk-model`, se glass, cor com transparência + blur:
```tsx
className={`... ${lynko.glass ? "backdrop-blur-xl" : ""}`}
backgroundColor: lynko.glass ? `${theme.background}55` : theme.background,
```
`55` no fim do hex = alpha. Só funciona com hex de 6 dígitos (o color input devolve assim).

## 5. `src/components/layout/SideBar.tsx`
- Handler de upload (hoje grava fixo em `"backgroundImage"`): fazer receber a chave (`"backgroundImage" | "pageImage"`) e reusar nos dois uploads, sem copiar a função.
- Seção nova "Page": color input de `page` + upload/remove de `pageImage` (copiar o bloco do Background e **trocar as chaves**).
- Checkbox do vidro:
```tsx
<input type="checkbox" checked={lynko.glass} onChange={(e) => setField("glass", e.target.checked)} />
```

## 6. `src/lib/downloadLynko.ts`
- `body` está com `background: #f5f5f5` fixo: trocar por `theme.page` / `pageImage`.
- No `.card`, mesma regra do vidro: cor com `55` + `backdrop-filter: blur(24px)`.

Depois: `bun run build`.
