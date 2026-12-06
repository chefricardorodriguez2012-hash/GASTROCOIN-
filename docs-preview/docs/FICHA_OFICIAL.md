# FICHA OFICIAL — GASTROCOIN

Estado: proyecto en desarrollo; implementación documentada en testnet.  
Responsable/fundador declarado: Ricardo Rodríguez.  
Sitio oficial: https://chefricardorodriguez2012-hash.github.io/GASTROCOIN-/

## Identidad del activo
- Nombre ERC-20: GASTROCOIN.
- Símbolo ERC-20 en el código fuente actualizado: GASTROCOIN.
- Estándar: ERC-20.
- Decimales: 18 según la implementación fuente.
- Suministro máximo definido por el código fuente: 1.000.000.000 tokens.

## Implementación documentada
- Red: Polygon Amoy — TESTNET.
- Chain ID: 80002.
- Contrato registrado: 0xf876969b2cA284b7185e656A62b03ad27fDd235a.
- Explorador: https://amoy.polygonscan.com/address/0xf876969b2cA284b7185e656A62b03ad27fDd235a
- Mainnet/contrato de producción: no confirmado.
- TGE: no definido.
- Mercado/exchange activo: no acreditado.
- Suministro circulante: no determinado con evidencia suficiente.
- Auditoría independiente: no acreditada.

## Descripción
GASTROCOIN es un proyecto que busca desarrollar un ecosistema digital vinculado al sector gastronómico y la innovación blockchain, con documentación pública y divulgación transparente de sus características técnicas.

## Advertencia importante sobre el contrato desplegado
El cambio de nombre y símbolo en `contracts/GastroCoin.sol` actualiza el código fuente del repositorio para futuras compilaciones/despliegues. **No modifica el contrato que ya está desplegado** en Polygon Amoy en la dirección indicada. El nombre y símbolo efectivos de ese contrato existente solo cambian mediante un nuevo despliegue (o mecanismos que el propio contrato soporte; este ERC-20 no ofrece esa función). Por tanto, antes de una solicitud externa, consultar directamente name(), symbol(), decimals() y totalSupply() en la dirección registrada. No presentar el contrato actual como si ya tuviera el nuevo símbolo hasta comprobarlo.