# FICHA OFICIAL — GASTROCOIN

Estado: proyecto en desarrollo; implementación documentada en testnet.  
Responsable/fundador declarado: Ricardo Rodríguez.  
Sitio oficial: https://chefricardorodriguez2012-hash.github.io/GASTROCOIN-/

## Identidad del activo
- Nombre ERC-20 leído directamente: GASTROCOIN.
- Símbolo ERC-20 leído directamente: GASTROCOIN.
- Estándar: ERC-20.
- Decimales: 18.
- Suministro total: 1.000.000.000 GASTROCOIN.

## Implementación y verificación
- Red: Polygon Amoy — TESTNET.
- Chain ID: 80002.
- Contrato: 0xf876969b2cA284b7185e656A62b03ad27fDd235a.
- Explorador: https://amoy.polygonscan.com/address/0xf876969b2cA284b7185e656A62b03ad27fDd235a
- Consulta RPC directa: 6-dic-2026 07:46:55 UTC, bloque 54720390.
- Lecturas: name=GASTROCOIN, symbol=GASTROCOIN, decimals=18, totalSupply=1.000.000.000 × 10^18.
- Bytecode observado: 3.727 bytes.
- Sourcify: coincidencia exacta de creación y runtime (`exact_match`), verificada 11-nov-2026 21:16:37 UTC: https://sourcify.dev/server/v2/contract/80002/0xf876969b2cA284b7185e656A62b03ad27fDd235a
- Transacción de despliegue: https://amoy.polygonscan.com/tx/0xe58fb5c42f73f98ae3a76e9ce2bd64842ec69479299215ab74b983c7d29c9142 (bloque 52604152).
- Mainnet/contrato de producción: no confirmado.
- TGE: no definido.
- Mercado/exchange activo: no acreditado.
- Suministro circulante: no declarado.
- Auditoría independiente: no acreditada.

## Distribución on-chain observada
La lectura de eventos `Transfer` desde el despliegue hasta el bloque 54720292 encontró tres eventos: emisión inicial de 1.000.000.000 al receptor inicial, transferencia de 1 token a `0xb97403fcc539c6524c0bf922f507932640800417` (bloque 52612119), y transferencia de 999.999.999 a `0x6707c8b20432e05f4fb5e272e295dc2cbee31b4d` (bloque 54594429).

Los balances directos `balanceOf` consultados en el bloque 54720390 fueron:
- `0x6707c8b20432e05f4fb5e272e295dc2cbee31b4d`: 999.999.999 GASTROCOIN.
- `0xb97403fcc539c6524c0bf922f507932640800417`: 1 GASTROCOIN.
- Receptor inicial/desplegador `0xda52fd5e7fef7b8d410da117c6bd5ba0b15f9ef4`: 0 GASTROCOIN.
- Total: 1.000.000.000 GASTROCOIN.

Las direcciones son titulares on-chain; no se atribuye su propiedad o control a personas ni a categorías de tokenomics sin evidencia independiente. La propuesta porcentual histórica de tokenomics no es la distribución ejecutada. La suma de balances no determina por sí sola el suministro circulante.

## Descripción
GASTROCOIN es un proyecto que busca desarrollar un ecosistema digital vinculado al sector gastronómico y la innovación blockchain, con documentación pública y divulgación transparente de sus características técnicas.

## Advertencias
La implementación descrita corresponde exclusivamente a Polygon Amoy testnet. No representa Polygon Mainnet ni un token disponible en mercados activos. No se afirma cotización, liquidez, valor, rentabilidad, auditoría independiente ni aprobación/listado de CoinGecko. La información de balances es una lectura de testnet con fecha y bloque expresos.
