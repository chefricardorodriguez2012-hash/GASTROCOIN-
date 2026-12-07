# GASTROCOIN — registro de hallazgos y puertas de salida a Mainnet

Fecha de revisión: 2026-12-07
Rama: preparacion/polygon-mainnet-separada-20261207
Estado: BLOQUEADO PARA DESPLIEGUE; preparación documental y técnica en curso.

Este documento registra hallazgos verificables del repositorio. No constituye auditoría de seguridad, asesoría legal ni autorización para mover activos.

## Hallazgos que deben cerrarse

### H-01 — Diferencia de símbolo entre fuentes
- El archivo actual `contracts/GastroCoin.sol` declara nombre y símbolo `GASTROCOIN`.
- El documento `COINGECKO_ACTIVE_LISTING_READINESS.md` recoge que el artefacto histórico `GASTROCOIN-verificacion.json` incluye un constructor con símbolo `GASTRO`.
- La lectura histórica de getters en Amoy informa `GASTROCOIN`, pero debe repetirse directamente en chain ID 80002 y contrastarse con la verificación del explorador.
- Acción: recuperar la fuente verificada y los parámetros exactos del despliegue Amoy; comparar metadata/bytecode y registrar evidencia. No modificar el contrato Amoy.

### H-02 — Distribución de Mainnet no aprobada
- El prototipo acuña el 100% del suministro a un único titular inicial.
- No existe una distribución final aprobada para tesorería, comunidad, equipo, recompensas, liquidez, vesting u otras categorías.
- Acción: obtener aprobación expresa de la distribución completa, porcentajes, direcciones receptoras, bloqueos/vesting y tratamiento de tokens no circulantes antes de diseñar el contrato de producción.

### H-03 — Titularidad y balances Amoy pendientes de reconciliación
- No se debe afirmar que una wallet concreta conserva 999.999.999 GASTROCOIN sin una lectura actual de `balanceOf` y revisión de transferencias.
- La dirección Phantom indicada para una prueba de 1 token no debe tratarse como tesorería principal.
- Acción: leer el contrato histórico en Amoy, confirmar el titular y conciliar balances/transferencias. No solicitar ni compartir claves privadas.

### H-04 — Pruebas aún no acreditadas
- Existe una suite inicial de pruebas y CI configurado para esta rama.
- Hasta que exista un resultado verde visible de CI y una ejecución reproducible de compilación/pruebas, el estado será PENDIENTE.
- Acción: ejecutar `npm ci`, `npm test` y `npm run compile`; guardar logs/versiones y corregir fallos.

### H-05 — Auditoría y revisión de producción
- El contrato prototipo no tiene auditoría independiente.
- Acción: cerrar diseño, análisis estático, pruebas de integración y auditoría independiente antes de desplegar.

## Puertas obligatorias para desplegar Polygon Mainnet

1. Reconciliación on-chain del contrato Amoy y documentación de la diferencia de símbolo.
2. Tokenomics y distribución aprobadas por el propietario y sumando exactamente 1.000.000.000 tokens.
3. Diseño del contrato Mainnet final revisado, con decisiones explícitas sobre inmutabilidad, titularidad, vesting y administración.
4. Pruebas automatizadas y CI en verde, más revisión independiente.
5. Wallet desplegadora nueva, separada de la tesorería y de wallets con activos importantes; dirección receptora aprobada.
6. RPC y clave Mainnet configurados localmente, nunca almacenados en Git ni enviados por chat.
7. Simulación final del despliegue y revisión de chain ID 137, constructor, suministro, receptor y coste de gas.
8. Confirmación de la autorización operativa inmediatamente antes de firmar y transmitir la transacción.
9. Tras desplegar: verificar getters, suministro, balances, bytecode y fuente exacta en Polygonscan; archivar hash de transacción, bloque, dirección y parámetros.

## Reglas de preservación

- El contrato Amoy `0xf876969b2cA284b7185e656A62b03ad27fDd235a` permanece intacto.
- Amoy (80002) y Polygon PoS Mainnet (137) son redes distintas; sus tokens no son intercambiables automáticamente.
- La wallet Phantom de prueba `0xb97403fcc539c6524c0bf922f507932640800417` no se designa como tesorería.
- La dirección candidata `0x6707c8b20432e05f4FB5e272e295DC2cBEE31B4D` no se considera titular confirmada hasta verificación on-chain.
- No publicar TGE, exchange, liquidez, circulación ni asociación con CoinGecko sin evidencia.
- No se garantiza la inclusión en CoinGecko.

## Criterio de estado

El proyecto solo podrá marcarse como **LISTO PARA DESPLIEGUE MAINNET** cuando todas las puertas anteriores estén cerradas con evidencia. La autorización del propietario no sustituye las verificaciones técnicas ni las aprobaciones de tokenomics.
