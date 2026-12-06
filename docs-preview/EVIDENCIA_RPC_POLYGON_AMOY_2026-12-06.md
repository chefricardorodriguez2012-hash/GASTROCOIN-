# GASTROCOIN — EVIDENCIA RPC Y CONCILIACIÓN DE SALDOS

**Fecha:** 6 de diciembre de 2026  
**Última lectura directa:** 07:54:26 UTC  
**Bloque de consulta:** 54720841  
**Red:** Polygon Amoy TESTNET · Chain ID 80002  
**Contrato:** `0xf876969b2cA284b7185e656A62b03ad27fDd235a`

## Lecturas directas de solo lectura
- `eth_chainId`: `0x13882` (80002).
- `name()`: GASTROCOIN.
- `symbol()`: GASTROCOIN.
- `decimals()`: 18.
- `totalSupply()`: 1,000,000,000 × 10^18 unidades mínimas.
- `eth_getCode`: 3.727 bytes.
- Receipt del despliegue: status `0x1`.
- Transacción de despliegue: `0xe58fb5c42f73f98ae3a76e9ce2bd64842ec69479299215ab74b983c7d29c9142`.
- Bloque de despliegue: 52604152.
- Receptor inicial/desplegador: `0xda52fd5e7fef7b8d410da117c6bd5ba0b15f9ef4`.

## Sourcify
- `match=exact_match`.
- `creationMatch=exact_match`.
- `runtimeMatch=exact_match`.
- `verifiedAt=2026-11-11T21:16:37Z`.
- [Registro de verificación](https://sourcify.dev/server/v2/contract/80002/0xf876969b2cA284b7185e656A62b03ad27fDd235a).

## Historial de eventos Transfer
Se consultaron todos los eventos `Transfer` desde el bloque 52604152 hasta 54720841. Se encontraron tres eventos:
1. Bloque 52604152 — emisión de 1,000,000,000 desde la dirección cero al receptor inicial `0xda52fd5e7fef7b8d410da117c6bd5ba0b15f9ef4`. Tx: [despliegue](https://amoy.polygonscan.com/tx/0xe58fb5c42f73f98ae3a76e9ce2bd64842ec69479299215ab74b983c7d29c9142).
2. Bloque 52612119 — transferencia de 1 token desde `0xda52fd5e7fef7b8d410da117c6bd5ba0b15f9ef4` a `0xb97403fcc539c6524c0bf922f507932640800417`. Tx: [transferencia](https://amoy.polygonscan.com/tx/0x6b3da38956ed38859b640ae6474892dd4c2b1140cac6dd9e933f5ea8441ae2f5).
3. Bloque 54594429 — transferencia de 999,999,999 tokens desde `0xda52fd5e7fef7b8d410da117c6bd5ba0b15f9ef4` a `0x6707c8b20432e05f4fb5e272e295dc2cbee31b4d`. Tx: [transferencia](https://amoy.polygonscan.com/tx/0x05f977c38a4c8daad16f77990851318a183e26f56621c3bf0cd1eeac605b0c40).

Una consulta incremental de eventos desde el bloque 54720293 hasta 54720841 encontró cero eventos adicionales.

## Balances actuales consultados mediante balanceOf
En el bloque 54720841:
- `0x6707c8b20432e05f4fb5e272e295dc2cbee31b4d`: 999,999,999 GASTROCOIN (99.9999999%).
- `0xb97403fcc539c6524c0bf922f507932640800417`: 1 GASTROCOIN (0.0000001%).
- `0xda52fd5e7fef7b8d410da117c6bd5ba0b15f9ef4`: 0.
- Suma: 1,000,000,000 GASTROCOIN, igual a `totalSupply()`.

Las direcciones se identifican únicamente como titulares on-chain. No se acredita identidad/control, ni se asignan etiquetas de equipo, tesorería, comunidad o liquidez. No se declara suministro circulante, vesting ni bloqueos.

**Seguridad operacional:** todas las consultas anteriores fueron de solo lectura. No se firmó ni envió ninguna transacción; no se desplegó ni transfirió ningún token.
