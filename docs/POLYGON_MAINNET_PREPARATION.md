# GASTROCOIN — preparación técnica para Polygon Mainnet

Estado: PREPARACIÓN; no desplegado. Esta rama no cambia el contrato histórico de Amoy.

## Redes separadas

- Polygon Amoy: chain ID 80002; RPC mediante `AMOY_RPC_URL`; explorador https://amoy.polygonscan.com/.
- Polygon PoS Mainnet: chain ID 137; RPC mediante `POLYGON_MAINNET_RPC_URL`; gas nativo POL; explorador https://polygonscan.com/.
- Hardhat conserva el alias histórico `polygon` apuntando exclusivamente a Amoy para no romper el flujo de pruebas. Añade `polygonAmoy` explícito.
- Las claves de firma están separadas: `AMOY_PRIVATE_KEY` (o el nombre histórico `PRIVATE_KEY`) solo para Amoy y `MAINNET_DEPLOYER_PRIVATE_KEY` exclusivamente para Mainnet. Mainnet nunca hereda la clave de Amoy.
- La red `polygonMainnet` solo se registra cuando existe `POLYGON_MAINNET_RPC_URL`. No hay fallback al RPC de Amoy.

## Límites de seguridad

1. No usar ni modificar la dirección del contrato Amoy existente: `0xf876969b2cA284b7185e656A62b03ad27fDd235a`.
2. No transferir, quemar, bloquear ni alterar los tokens del contrato Amoy durante esta preparación.
3. No desplegar Mainnet hasta cerrar y aprobar tokenomics, distribución, titularidad/custodia, código final, pruebas y revisión independiente.
4. No reutilizar una clave privada de una wallet que custodie activos importantes. Usar una wallet desplegadora nueva y separada; Mainnet usa `MAINNET_DEPLOYER_PRIVATE_KEY`, sin fallback a la clave de Amoy. La clave solo se almacena localmente en `.env`, que nunca se versiona.
5. Esta rama no contiene un script de despliegue Mainnet habilitado: el contrato actual acuña el 100% del suministro a un único titular y la distribución de Mainnet aún no ha sido aprobada.
6. No afirmar que los 999.999.999 tokens están protegidos o en una wallet concreta hasta verificar el balance y el titular directamente en Amoy.

## Procedencia del contrato y compilación

- El archivo actual `contracts/GastroCoin.sol` usa pragma `^0.8.24`, OpenZeppelin ERC20, nombre/símbolo `GASTROCOIN`, 18 decimales y un suministro fijo de 1.000.000.000 acuñado al titular inicial.
- El artefacto `GASTROCOIN-verificacion.json` del repositorio contiene un bloque de fuentes cuyo constructor también declara `GASTROCOIN` / `GASTROCOIN`, y ajustes `evmVersion: paris` y optimizador desactivado (runs 200).
- La configuración Hardhat del repositorio usa Solidity `0.8.24`. Aún falta comparar el artefacto bytecode/metadata con el bytecode real del contrato Amoy y con la evidencia del explorador antes de declarar coincidencia exacta. No cambiar parámetros de compilación del contrato histórico basándose solo en recuerdos o documentación antigua.
- El artefacto de verificación del repositorio no sustituye una verificación independiente del bytecode desplegado.

## Pendientes antes de un despliegue

- Identificar la dirección titular real del contrato Amoy y leer `totalSupply`, `balanceOf`, `name`, `symbol` y `decimals` directamente en chain ID 80002.
- Conciliar el suministro histórico con transferencias y balances actuales.
- Confirmar dirección de recepción y modelo de custodia con el propietario, sin compartir claves.
- Aprobar distribución que sume exactamente 1.000.000.000 GASTROCOIN (18 decimales).
- Ejecutar localmente `npm test` y `npm run compile`. Se añadió una primera suite de regresión para metadata, supply fijo, holder inicial, rechazo de dirección cero y transferencias ERC-20.
- Se configuró GitHub Actions para ejecutar pruebas y compilación también al hacer push a esta rama. A la última consulta de estado aún no aparecía una ejecución asociada; no marcar las pruebas como aprobadas hasta obtener un resultado verde.
- Diseñar y probar el contrato final, análisis estático y auditoría externa.
- Verificar fuente y metadatos del despliegue después de la autorización explícita.

## Importante

Los tokens de Amoy y los tokens de un contrato nuevo en Mainnet son activos distintos en redes distintas. Un nuevo despliegue no migra automáticamente los tokens de prueba ni los convierte en tokens Mainnet.
