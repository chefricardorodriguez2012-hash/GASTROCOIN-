# GASTROCOIN — TOKENOMICS Y ESTADO DE DISTRIBUCIÓN

## Parámetros técnicos verificados en Polygon Amoy
**Consulta de solo lectura:** 6 de diciembre de 2026, 07:54:26 UTC.  
**Bloque de lectura:** 54720841.

- Nombre ERC-20: GASTROCOIN.
- Símbolo ERC-20: GASTROCOIN.
- Estándar: ERC-20.
- Decimales: 18.
- Suministro total: 1.000.000.000 GASTROCOIN (1.000.000.000 × 10^18 unidades mínimas).
- Chain ID: 80002 — Polygon Amoy testnet.
- Contrato: `0xf876969b2cA284b7185e656A62b03ad27fDd235a`.
- Bytecode consultado: 3.727 bytes.
- Sourcify: `exact_match` (runtimeMatch `exact_match`), verificado el 11-nov-2026 21:16:37 UTC.
- Transacción de despliegue: `0xe58fb5c42f73f98ae3a76e9ce2bd64842ec69479299215ab74b983c7d29c9142`, bloque 52604152.
- Receptor inicial (argumento del constructor): `0xda52fd5e7fef7b8d410da117c6bd5ba0b15f9ef4`.

Registro: [Sourcify — contrato en Polygon Amoy](https://sourcify.dev/server/v2/contract/80002/0xf876969b2cA284b7185e656A62b03ad27fDd235a) · [Contrato en PolygonScan Amoy](https://amoy.polygonscan.com/address/0xf876969b2cA284b7185e656A62b03ad27fDd235a).

## Conciliación de eventos y saldos on-chain

Se consultaron los eventos ERC-20 `Transfer` desde el bloque de despliegue 52604152 hasta el bloque 54720841. Se encontraron tres eventos. Una consulta incremental posterior, desde el bloque 54720293 hasta 54720841, encontró cero eventos adicionales:

| Bloque | Movimiento | Cantidad | Transacción |
|---:|---|---:|---|
| 52604152 | Emisión desde `0x000…0000` al receptor inicial `0xda52…f9ef4` | 1.000.000.000 | [Despliegue](https://amoy.polygonscan.com/tx/0xe58fb5c42f73f98ae3a76e9ce2bd64842ec69479299215ab74b983c7d29c9142) |
| 52612119 | `0xda52…f9ef4` → `0xb974…00417` | 1 | [Transferencia](https://amoy.polygonscan.com/tx/0x6b3da38956ed38859b640ae6474892dd4c2b1140cac6dd9e933f5ea8441ae2f5) |
| 54594429 | `0xda52…f9ef4` → `0x6707…31b4d` | 999.999.999 | [Transferencia](https://amoy.polygonscan.com/tx/0x05f977c38a4c8daad16f77990851318a183e26f56621c3bf0cd1eeac605b0c40) |

**Balances consultados directamente con `balanceOf` en el bloque 54720841:**

| Dirección titular on-chain | Saldo GASTROCOIN | Porcentaje del total |
|---|---:|---:|
| [`0x6707c8b20432e05f4fb5e272e295dc2cbee31b4d`](https://amoy.polygonscan.com/address/0x6707c8b20432e05f4fb5e272e295dc2cbee31b4d) | 999.999.999 | 99,9999999% |
| [`0xb97403fcc539c6524c0bf922f507932640800417`](https://amoy.polygonscan.com/address/0xb97403fcc539c6524c0bf922f507932640800417) | 1 | 0,0000001% |
| [`0xda52fd5e7fef7b8d410da117c6bd5ba0b15f9ef4`](https://amoy.polygonscan.com/address/0xda52fd5e7fef7b8d410da117c6bd5ba0b15f9ef4) — receptor inicial/desplegador | 0 | 0% |
| **Total conciliado** | **1.000.000.000** | **100%** |

La suma de los saldos consultados coincide exactamente con `totalSupply()`. Las direcciones se describen solo como titulares de tokens en cadena. No se ha verificado la identidad ni la relación de sus controladores con el fundador, equipo, tesorería, comunidad o terceros.

## Distribución propuesta — NO EJECUTADA
La siguiente tabla es únicamente una propuesta histórica de planificación. No constituye asignación on-chain, titularidad separada, bloqueo, vesting, circulación ni compromiso definitivo.

| Destino propuesto | Porcentaje propuesto | Cantidad propuesta |
|---|---:|---:|
| Comunidad y ecosistema | 30% | 300.000.000 |
| Liquidez | 20% | 200.000.000 |
| Tesorería | 15% | 150.000.000 |
| Equipo y colaboradores | 15% | 150.000.000 |
| Alianzas estratégicas | 10% | 100.000.000 |
| Reserva estratégica | 10% | 100.000.000 |
| **Total propuesto** | **100%** | **1.000.000.000** |

## Lo que indica el contrato fuente
El contrato ERC-20 define un suministro fijo y acuña el suministro completo al titular inicial indicado durante el despliegue. No incorpora por sí mismo la distribución porcentual de la tabla anterior ni acredita contratos de vesting o bloqueo.

## Datos no certificados
- Suministro circulante: no declarado; requiere metodología y clasificación de saldos.
- Identidad/control de las direcciones titulares: no verificados.
- Tokens bloqueados/vesting: no acreditados.
- Asignación real a liquidez: no acreditada.
- Dirección de tesorería: no confirmada.
- Capitalización/valor de mercado: no aplicable sin mercado y circulación verificables.

No presentar la tabla propuesta como tokenomics ejecutada. No afirmar tokens bloqueados, liquidez depositada, circulación definida o wallets asignadas sin pruebas adicionales. La conciliación anterior es de Polygon Amoy testnet, no de Polygon Mainnet.
