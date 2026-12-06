# ARQUITECTURA TÉCNICA — GASTROCOIN

## Despliegue comprobado

- Estándar: ERC-20.
- Nombre: GASTROCOIN.
- Símbolo: GASTROCOIN.
- Decimales: 18.
- Suministro máximo/total: 1.000.000.000.
- Red: Polygon Amoy testnet.
- Chain ID: 80002.
- Contrato: 0xf876969b2cA284b7185e656A62b03ad27fDd235a.
- Explorador: https://amoy.polygonscan.com/address/0xf876969b2cA284b7185e656A62b03ad27fDd235a.

## Verificación del código

Sourcify API v2 reporta `exact_match` para creation y runtime bytecode.  
Fecha de verificación registrada: 2026-11-11T21:16:37Z.  
Compilador: solc 0.8.20+commit.a1b79de6.  
EVM target: Paris.  
Optimizer: desactivado (runs configurado: 200).

Fuente verificada: `contracts/GastroCoin.sol`. El archivo `GASTROCOIN-verificacion.json` se alinea con los fuentes recuperados de Sourcify.

## Comportamiento

- Suministro fijo acuñado al titular inicial durante el constructor.
- Sin función adicional de mint.
- Sin impuesto de transferencia.
- La distribución conceptual de tokenomics no está implementada por este contrato.

## Límites

Polygon Amoy es una red de pruebas y no equivale a Polygon Mainnet. No se afirma disponibilidad comercial, liquidez, precio de mercado, listado o auditoría independiente. No ejecutar despliegues ni transacciones sin autorización expresa.
