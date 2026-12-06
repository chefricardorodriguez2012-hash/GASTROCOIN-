# FICHA OFICIAL — GASTROCOIN

Estado: proyecto en desarrollo; implementación documentada en testnet.  
Responsable/fundador declarado: Ricardo Rodríguez.  
Sitio oficial: https://chefricardorodriguez2012-hash.github.io/GASTROCOIN-/

## Identidad del activo
- Nombre ERC-20: GASTROCOIN.
- Símbolo ERC-20 de la instancia desplegada: pendiente de revalidación por discrepancia documental.
- Estándar: ERC-20.
- Decimales leídos en la instancia: 18.
- Suministro total leído en la instancia: 1.000.000.000 GASTROCOIN.

## Implementación documentada
- Red: Polygon Amoy — TESTNET.
- Chain ID: 80002.
- Contrato registrado: 0xf876969b2cA284b7185e656A62b03ad27fDd235a.
- Explorador: https://amoy.polygonscan.com/address/0xf876969b2cA284b7185e656A62b03ad27fDd235a
- Registro RPC histórico (11–12 nov 2026): name=GASTROCOIN, symbol=GASTROCOIN, decimals=18, totalSupply=1.000.000.000. No tratar el símbolo como definitivo: el artefacto de verificación del repositorio contiene un constructor con símbolo GASTRO.
- Transacción de despliegue registrada: https://amoy.polygonscan.com/tx/0xe58fb5c42f73f98ae3a76e9ce2bd64842ec69479299215ab74b983c7d29c9142 (bloque 52604152).
- Mainnet/contrato de producción: no confirmado.
- TGE: no definido.
- Mercado/exchange activo: no acreditado.
- Suministro circulante: no determinado con evidencia suficiente.
- Auditoría independiente: no acreditada.

## Descripción
GASTROCOIN es un proyecto que busca desarrollar un ecosistema digital vinculado al sector gastronómico y la innovación blockchain, con documentación pública y divulgación transparente de sus características técnicas.

## Advertencia de consistencia entre fuente, artefacto e instancia
**Advertencia de consistencia:** existen registros históricos de RPC de solo lectura del 11–12 de noviembre de 2026 que reportaron name=GASTROCOIN, symbol=GASTROCOIN, decimals=18 y totalSupply=1.000.000.000. Sin embargo, el artefacto `GASTROCOIN-verificacion.json` del repositorio contiene un código fuente verificado cuyo constructor declara `ERC20("GASTROCOIN", "GASTRO")`, mientras que el archivo Solidity actual declara `ERC20("GASTROCOIN", "GASTROCOIN")`. Como el símbolo ERC-20 se fija al desplegar y no cambia por editar el repositorio, **el símbolo de la instancia desplegada debe considerarse pendiente de revalidación** hasta repetir `symbol()` directamente en la dirección exacta y reconciliar el artefacto con el bytecode. No usar el símbolo histórico RPC como dato definitivo todavía. Repetir la lectura y guardar evidencia fechada, y reconciliar el bytecode con el artefacto de verificación antes de cualquier solicitud externa.