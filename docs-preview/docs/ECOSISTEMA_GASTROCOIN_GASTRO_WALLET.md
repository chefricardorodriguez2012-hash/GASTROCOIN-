# GASTROCOIN Y GASTRO WALLET — RELACIÓN DEL ECOSISTEMA

**Estado de esta ficha:** documentación pública de alcance y estado; 6 de diciembre de 2026.

## 1. Dos componentes con funciones distintas

**GASTROCOIN** es el activo digital ERC-20 del proyecto. Su propósito institucional es explorar herramientas digitales y blockchain vinculadas al sector gastronómico, el emprendimiento y la innovación. El proyecto continúa en desarrollo y no se presenta como una inversión, un activo de mainnet ni un token con mercado activo.

**GASTRO WALLET** es el componente de billetera digital complementario. Su diseño de producto contempla que las claves se generen y descifren en el navegador del usuario y que el servidor conserve únicamente un archivo cifrado. El prototipo de trabajo documentado utiliza Polygon Amoy (chain ID 80002).

## 2. Cómo se relacionan

La relación prevista es de ecosistema: GASTROCOIN es el token y GASTRO WALLET es una interfaz de autocustodia pensada para que el usuario pueda gestionar una billetera compatible con la red de pruebas.

Esta relación de producto no significa que:
- exista una integración de producción ya auditada;
- la billetera haya sido publicada como servicio público de producción;
- el token esté disponible en Polygon Mainnet;
- GASTRO WALLET garantice valor, liquidez, rendimiento o seguridad absoluta;
- existan comercios que acepten GASTROCOIN o pagos gastronómicos activos.

No se afirma que la billetera sea custodial: el diseño previsto mantiene la generación y el descifrado de claves en el navegador. Este diseño requiere revisión de seguridad independiente antes de cualquier uso con activos de valor.

## 3. Red y contrato documentados

- Red: Polygon Amoy — TESTNET.
- Chain ID: 80002.
- Contrato: `0xf876969b2cA284b7185e656A62b03ad27fDd235a`.
- Explorador: https://amoy.polygonscan.com/address/0xf876969b2cA284b7185e656A62b03ad27fDd235a
- Nombre leído de la instancia: GASTROCOIN.
- Símbolo de la instancia: pendiente de revalidación por discrepancia entre el registro RPC histórico y el artefacto de código verificado.
- Decimales leídos: 18.
- Suministro total leído: 1,000,000,000 GASTROCOIN.

**Evidencia histórica y discrepancia:** consulta RPC de solo lectura registrada el 11–12 de noviembre de 2026 reportó name=GASTROCOIN, symbol=GASTROCOIN, decimals=18 y suministro=1.000.000.000. Sin embargo, el artefacto `GASTROCOIN-verificacion.json` incluye un constructor con símbolo `GASTRO`, mientras que el Solidity actual usa `GASTROCOIN`. El símbolo desplegado no se considera confirmado hasta repetir `symbol()` y reconciliar el bytecode. Transacción de despliegue registrada: `0xe58fb5c42f73f98ae3a76e9ce2bd64842ec69479299215ab74b983c7d29c9142`; bloque registrado: `52604152`. La transacción de despliegue no es una transacción de lanzamiento en mainnet. La ficha debe volver a contrastarse con el explorador antes de cualquier solicitud externa.

## 4. Tokenomics: qué está implementado y qué no

El contrato ERC-20 de suministro fijo define 1,000,000,000 unidades con 18 decimales y acuña el total al titular inicial indicado al desplegar el contrato. El contrato fuente no ejecuta por sí mismo una asignación porcentual a comunidad, liquidez, tesorería, equipo o alianzas, y no implementa vesting ni bloqueo de esos porcentajes.

La tabla de asignaciones porcentuales que aparece en documentos históricos es una **propuesta de planificación no ejecutada y no debe interpretarse como distribución real**. La distribución efectiva por direcciones y el suministro circulante requieren una conciliación actualizada de saldos y eventos on-chain.

## 5. Seguridad y estado operativo

- No hay auditoría independiente acreditada.
- La billetera debe considerarse prototipo hasta completar auditoría/revisión de seguridad y pruebas.
- Durante diciembre de 2026 no se realizarán transacciones, despliegues, transferencias ni firmas/envíos on-chain.
- No se debe introducir una frase semilla ni clave privada en páginas, chats o formularios de soporte.
- Polygon Amoy es una red de pruebas; POL de testnet no tiene valor monetario.

## 6. Enlaces y disponibilidad

- Sitio del proyecto: https://chefricardorodriguez2012-hash.github.io/GASTROCOIN-/
- Repositorio público: https://github.com/chefricardorodriguez2012-hash/GASTROCOIN-
- Explorador Amoy: https://amoy.polygonscan.com/address/0xf876969b2cA284b7185e656A62b03ad27fDd235a
- GASTRO WALLET: la documentación interna identifica el prototipo local, pero no hay una URL pública de producción verificada en este expediente. No publicar un enlace de billetera hasta verificar el despliegue y su dominio oficial.
- X: https://x.com/Gastrocoin12 (cuenta referenciada por el proyecto; completar verificación de titularidad y enlace recíproco).
- Facebook: identificador gastrocoin mencionado en materiales del proyecto; URL y titularidad pendientes de verificación.
- Instagram, Telegram y correo institucional: no confirmados.

## 7. Declaración para usuarios y plataformas

GASTROCOIN y GASTRO WALLET son componentes relacionados de un proyecto en desarrollo. GASTROCOIN es el token ERC-20 experimental documentado en Polygon Amoy; GASTRO WALLET es el prototipo de billetera digital complementario. No se afirma disponibilidad en mainnet, integración de producción auditada, negociación activa, liquidez, aceptación comercial ni aprobación por CoinGecko u otra plataforma.
