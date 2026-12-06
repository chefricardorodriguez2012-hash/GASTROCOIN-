# GASTROCOIN — TOKENOMICS Y ESTADO DE DISTRIBUCIÓN

## Parámetros técnicos y registros históricos de Polygon Amoy
- Nombre ERC-20 leído por RPC: GASTROCOIN.
- Símbolo ERC-20 de la instancia: pendiente de revalidación por discrepancia documental.
- Estándar: ERC-20.
- Decimales leídos por RPC: 18.
- Suministro total leído por RPC: 1.000.000.000 GASTROCOIN.
- Red documentada para el despliegue existente: Polygon Amoy testnet, chain ID 80002.
- Contrato registrado: 0xf876969b2cA284b7185e656A62b03ad27fDd235a.

**Advertencia de consistencia:** el registro RPC histórico del 11–12 nov 2026 reportó name=GASTROCOIN, symbol=GASTROCOIN, decimals=18 y totalSupply=1.000.000.000. Sin embargo, `GASTROCOIN-verificacion.json` contiene un constructor `ERC20("GASTROCOIN", "GASTRO")`, distinto del archivo Solidity actual. Por ello, el símbolo desplegado está pendiente de revalidación y reconciliación con el bytecode. Transacción de despliegue registrada: `0xe58fb5c42f73f98ae3a76e9ce2bd64842ec69479299215ab74b983c7d29c9142`, bloque 52604152.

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
El contrato ERC-20 actualmente presente en el repositorio define un suministro fijo y acuña el suministro completo al titular inicial indicado durante el despliegue. No incorpora por sí mismo la distribución porcentual de la tabla anterior ni acredita contratos de vesting o bloqueo.

## Datos no certificados
- Suministro circulante: no determinado.
- Distribución por direcciones: requiere lectura y conciliación on-chain.
- Tokens bloqueados/vesting: no acreditados.
- Asignación real a liquidez: no acreditada.
- Dirección de tesorería: no confirmada.
- Capitalización/valor de mercado: no aplicable sin mercado y circulación verificables.

No presentar la tabla propuesta como tokenomics ejecutada. No afirmar tokens bloqueados, liquidez depositada, circulación definida o wallets asignadas sin transacciones y direcciones verificables.