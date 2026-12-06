# GASTROCOIN — EXPEDIENTE PREPARATORIO COINGECKO PREVIEW LISTING

Versión 1.2 — 6 de diciembre de 2026  
Responsable declarado: Ricardo Rodríguez  
Estado: BORRADOR INTERNO — NO PRESENTADO  
Modalidad objetivo: Preview Listing, no Active Listing.

Este expediente separa hechos conocidos, datos pendientes y planes. No afirma aprobación, listado, disponibilidad comercial, auditoría ni rentabilidad.

## 1. Identidad del proyecto
- Nombre: GASTROCOIN.
- Responsable/fundador declarado: Ricardo Rodríguez.
- Web: https://chefricardorodriguez2012-hash.github.io/GASTROCOIN-/
- X: @Gastrocoin12 (confirmar enlace y titularidad).
- Facebook: gastrocoin (confirmar enlace y titularidad).
- Objetivo declarado: desarrollar un ecosistema digital vinculado a gastronomía e innovación blockchain.
- Estado: en desarrollo; no presentarlo como activo de mainnet ni con mercado activo.

## 2. Descripción institucional para CoinGecko
**English draft**

GASTROCOIN is a digital-asset project led by Ricardo Rodríguez, exploring the intersection of gastronomy and blockchain technology. The project is preparing its public documentation, technical disclosures and ecosystem materials. Its currently documented token deployment is on the Polygon Amoy testnet and is for testing purposes only. GASTROCOIN is not represented here as a mainnet asset, an actively traded token, or an approved/listed asset. Production network details, launch timing, token distribution and market arrangements will be disclosed only after they are formally confirmed and independently verifiable.

**Versión en español**

GASTROCOIN es un proyecto de activo digital liderado por Ricardo Rodríguez que explora la relación entre gastronomía y tecnología blockchain. El proyecto prepara su documentación pública, información técnica y materiales de ecosistema. La implementación documentada actualmente corresponde a Polygon Amoy, una red de pruebas. No se presenta como activo desplegado en mainnet, negociado activamente ni aprobado/listado por CoinGecko. La red de producción, fecha de lanzamiento, distribución y acuerdos de mercado se comunicarán únicamente cuando estén confirmados y puedan verificarse.

## 3. Ficha técnica y consistencia del contrato
- Nombre: GASTROCOIN.
- Símbolo en el código Solidity actual del repositorio: GASTROCOIN. Un registro RPC histórico de solo lectura del 11–12 de noviembre de 2026 reportó name=GASTROCOIN, symbol=GASTROCOIN, decimals=18 y totalSupply=1.000.000.000. El 6 de diciembre de 2026 se corrigió `GASTROCOIN-verificacion.json`; su constructor ahora coincide con `contracts/GastroCoin.sol` y declara símbolo `GASTROCOIN`. Esto resuelve la discrepancia entre los dos archivos fuente del repositorio, pero no sustituye una nueva lectura RPC ni prueba por sí solo que el bytecode desplegado coincida con el código actual. Repetir getters y reconciliar bytecode antes de presentar. Transacción de despliegue registrada: `0xe58fb5c42f73f98ae3a76e9ce2bd64842ec69479299215ab74b983c7d29c9142`; bloque 52604152.
- Estándar: ERC-20.
- Red documentada: Polygon Amoy testnet.
- Chain ID: 80002.
- Contrato Amoy registrado: 0xf876969b2cA284b7185e656A62b03ad27fDd235a.
- Decimales: 18 según la implementación ERC-20 fuente.
- Suministro máximo definido en el código fuente: 1,000,000,000 tokens.
- Explorador: https://amoy.polygonscan.com/address/0xf876969b2cA284b7185e656A62b03ad27fDd235a
- Mainnet/contrato de producción: no confirmados.
- TGE: no definido.
- Auditoría independiente: no acreditada.

Antes de presentar, leer name(), symbol(), decimals() y totalSupply() directamente en la dirección exacta y alinear todos los documentos con esos resultados. No modificar ni desplegar contratos como parte de esta preparación.

## 4. Explorador y evidencia técnica
La dirección registrada corresponde a Polygon Amoy testnet. Hay registros históricos de consulta RPC de solo lectura (11–12 nov 2026) para name(), symbol(), decimals() y totalSupply(), que reportan GASTROCOIN, GASTROCOIN, 18 y 1.000.000.000. El 6-dic-2026 se alineó el artefacto JSON del repositorio con el Solidity actual. Falta repetir la lectura en RPC, comprobar bytecode, titular inicial y eventos para guardar evidencia actual y conciliar saldos. La presencia en un explorador testnet no prueba cotización, mercado activo ni despliegue en mainnet. No declarar auditoría, bloqueo o distribución sin pruebas.

## 5. Equipo, web y canales
- Fundador/responsable declarado: Ricardo Rodríguez.
- Web: https://chefricardorodriguez2012-hash.github.io/GASTROCOIN-/
- X: https://x.com/Gastrocoin12 — confirmar que la cuenta está enlazada desde la web.
- Facebook: https://www.facebook.com/gastrocoin — confirmar URL y titularidad.
- GASTRO WALLET: prototipo complementario; no se ha verificado URL pública de producción. Documentación: https://github.com/chefricardorodriguez2012-hash/GASTROCOIN-/blob/main/docs-preview/docs/ECOSISTEMA_GASTROCOIN_GASTRO_WALLET.md
- GeckoTerminal: enlace no confirmado.
- Email institucional: pendiente.
- Telegram: no informado; no inventar.
Mantener nombre, ticker, red, contrato y estado consistentes en web, redes y documentos.

## 6. Tokenomics y circulación
El código fuente define un máximo de 1,000,000,000 y acuña el suministro completo al titular inicial indicado durante el despliegue. La tabla porcentual existente en el repositorio es solo una propuesta de planificación; no demuestra asignaciones ejecutadas, wallets separadas, bloqueos ni vesting. Circulación y saldos actuales requieren conciliación on-chain. No declarar capitalización o circulación sin evidencia.

## 7. TGE, lanzamiento y mercados
- TGE: aún no definido.
- Fecha/hora UTC y anuncio oficial: pendientes.
- Exchange/DEX confirmado: ninguno acreditado.
- Pares y URLs: pendientes.
- Liquidez y plan: pendientes.
- Mainnet y contrato de producción: pendientes.
No hacer despliegues, pools, provisión de liquidez ni transacciones durante diciembre de 2026 conforme a la instrucción operativa vigente.

**Bloqueo actual de presentación:** la guía oficial de Preview Listing (actualizada el 23 de noviembre de 2026) solicita enlaces de anuncios oficiales verificables que confirmen la fecha y hora programadas del TGE, además de prueba pública de que el equipo presentó la solicitud. El formulario permite marcar “Yet to be Confirmed” si la fecha/hora exacta aún no está confirmada; aun así, la guía pide enlaces verificables del anuncio del TGE. No existe hoy un anuncio de TGE confirmado en la documentación revisada. Por tanto, el paquete documental puede prepararse, pero no debe afirmarse que ya cumple el requisito de anuncios ni enviarse hasta resolverlo con CoinGecko o contar con el anuncio verificable. La guía también pide información de exchanges para el día del TGE; si no hay exchange confirmado, indica que se puede usar un exchange como marcador y una URL general en el campo de trading, sin que eso equivalga a un acuerdo o listado confirmado.

## 8. Verificación pública de titularidad
Borrador — NO PUBLICAR TODAVÍA:

GASTROCOIN is preparing its official CoinGecko Preview Listing request. Project information and the currently documented testnet deployment are available on our official website. This is a preparation notice only; no CoinGecko listing or approval is being claimed.

Official website: https://chefricardorodriguez2012-hash.github.io/GASTROCOIN-/

GeckoTerminal: Not available / not confirmed.

Publicar solo desde una cuenta oficial enlazada desde el sitio. Al presentar en el futuro, adjuntar la URL del post y responder al mismo con el Request ID exacto recibido. No pedir a la comunidad spam o mensajes “when list?”.

## 9. Formulario y seguimiento
- Portal: https://partner.coingecko.com/request-form/new
- Tipo: New Coin/Token Listing.
- Modalidad: Preview Listing.
- Solicitud: NO ENVIADA.
- Request ID: NO EXISTE.
- Enlaces de verificación: pendientes.
- Adjuntar logo cuadrado de alta resolución, ficha técnica, documentación, tokenomics transparentes, explorador, web, redes y anuncios verificables.
- CoinGecko indica que el listado es gratuito; no pagar a terceros que prometan inclusión. Un servicio oficial opcional de revisión acelerada no garantiza aprobación.
- Tras enviar: guardar correo y Request ID, responder al post de verificación y monitorizar el panel. No duplicar solicitudes.

## Pendientes maestros antes del envío
- [x] Existe registro histórico de consulta RPC de name(), symbol(), decimals() y totalSupply().
- [x] Corregir el artefacto de verificación del repositorio para que su constructor use `GASTROCOIN`, igual que el Solidity actual (6-dic-2026).
- [ ] Repetir getters RPC y reconciliar bytecode desplegado con fuente.
- [ ] Confirmar contrato y red con evidencia.
- [ ] Confirmar el símbolo desplegado y alinear el ticker definitivo en web, documentación y formulario.
- [ ] Revisar enlaces y titularidad de redes.
- [ ] Confirmar email institucional.
- [ ] Definir TGE y publicar anuncio verificable con fecha/hora UTC.
- [ ] Confirmar mercados previstos y sus anuncios.
- [ ] Conciliar circulación/distribución con evidencia on-chain.
- [ ] Preparar logo cuadrado aceptable.
- [ ] Publicar post oficial de verificación.
- [ ] Presentar una sola solicitud y guardar Request ID.

## Fuentes oficiales
- Preview Listing: https://support.coingecko.com/articles/2654097937-how-to-list-an-upcoming-token-preview-mode
- Requisitos Preview: https://support.coingecko.com/articles/8781880141-how-to-preview-list-tokens-on-Coingecko
- Solicitud general: https://support.coingecko.com/articles/9489827481-how-to-list-a-new-cryptocurrency-on-coingecko
- Verificación pública: https://support.coingecko.com/articles/9242117189-verification-guide-for-listing-update-requests-on-Coingecko
- Metodología: https://www.coingecko.com/en/methodology

**Conclusión:** expediente preparatorio creado; no se ha enviado solicitud, no existe Request ID y no hay aprobación de CoinGecko.

## 10. Matriz de preparación y evidencias (revisión 6-dic-2026)

| Área | Estado comprobado en la revisión | Evidencia/acción necesaria |
|---|---|---|
| Web del proyecto | Existe sitio GitHub Pages y repositorio público | Comprobar en navegador móvil/escritorio, enlaces, carga de imágenes y coherencia de contenido antes de enviar |
| Identidad del token | Getters históricos de la instancia Amoy: GASTROCOIN/GASTROCOIN, 18 decimales | Repetir lectura RPC y guardar evidencia actual antes de presentar |
| Red/contrato | Dirección registrada en Polygon Amoy, chain ID 80002 | Guardar evidencia directa del explorador y confirmar código verificado y transacción de creación |
| Suministro | totalSupply() histórico leído: 1.000.000.000 GASTROCOIN; contrato fuente acuña el total al titular inicial | Repetir lectura y conciliar balances/eventos de la instancia desplegada |
| Circulación | No determinada | Preparar conciliación de holders, saldos, vesting y cualquier bloqueo; no declarar circulación por diferencia sin metodología/evidencia |
| Asignación | Tabla porcentual histórica no ejecutada | Aprobar una tokenomics final y respaldar cada wallet/asignación con direcciones y pruebas; o retirar la tabla si no está aprobada |
| Vesting/tesorería | Hay contratos fuente separados | No afirmar despliegue, financiación, bloqueo ni vesting sin direcciones y eventos verificables |
| Seguridad | No hay auditoría independiente acreditada | Presentar claramente “no auditado” hasta disponer de informe externo |
| Canales | X enlazado desde la web; Facebook no enlazado en la página principal revisada; Telegram/email no confirmados | Confirmar titularidad y enlaces oficiales; no inventar perfiles/contactos |
| TGE | Sin fecha/hora ni anuncio verificable | Requisito pendiente crítico para Preview según guía actual |
| Exchanges | Ningún mercado/acuerdo confirmado en el expediente | No inventar exchange ni par; usar placeholder solo como lo indica el formulario y explicarlo sin inducir a error |
| Verificación pública | No publicada | Preparar post desde cuenta oficial enlazada al sitio; publicar solo cuando el equipo decida presentar |
| Solicitud | No enviada; sin Request ID | Enviar una sola vez tras cerrar los requisitos y guardar confirmación/ID |

## 11. Paquete de envío que debe quedar preparado

- Logo cuadrado final, nítido y de alta resolución, con versión transparente y sin elementos cortados.
- Descripción institucional en inglés y español, sin promesas de precio, rendimiento ni utilidad no implementada.
- URL de la web, repositorio y documentación pública.
- Red y dirección exacta con captura/enlace del explorador; getters leídos en cadena.
- Nombre, símbolo, decimales, total supply y explicación de la circulación respaldados por datos on-chain.
- Tokenomics final: asignaciones aprobadas, wallets, vesting/bloqueos demostrables y saldo no asignado; o declaración explícita de que aún no existe distribución ejecutada.
- Canales oficiales enlazados entre sí y contacto de equipo confirmado.
- Anuncio oficial verificable del TGE con fecha/hora UTC, cuando se defina.
- Datos del exchange y par de negociación, si están confirmados; no inventar.
- Post público de verificación desde una cuenta enlazada al sitio, y luego el Request ID exacto en respuesta al mismo post.
- Formulario completado una sola vez y copia del correo de confirmación.

**Criterio de salida:** “listo para presentar” solo cuando no existan contradicciones entre web, repositorio, contrato y formulario, y estén disponibles los enlaces verificables exigidos para el tipo de Preview Listing. La preparación documental por sí sola no significa elegibilidad ni aprobación.


## 12. Evidencia de pruebas automatizadas (6-dic-2026)

La ejecución de GitHub Actions asociada al commit `abe07088542bc2a3da7631c48bc69597c5fd6dc3` terminó con resultado **success**.

- Workflow: Contract tests.
- Instalación de dependencias (`npm ci`): completada correctamente.
- Pruebas automatizadas (`npm test`): completadas correctamente.
- Compilación (`npm run compile`): completada correctamente.
- Ejecución: https://github.com/chefricardorodriguez2012-hash/GASTROCOIN-/actions/runs/47621825239
- Commit revisado: https://github.com/chefricardorodriguez2012-hash/GASTROCOIN-/commit/abe07088542bc2a3da7631c48bc69597c5fd6dc3

**Alcance:** esta evidencia acredita que los tests definidos en el repositorio y la compilación configurada pasaron en ese entorno de CI. No equivale a auditoría independiente, verificación del bytecode del contrato ya desplegado, certificación de seguridad ni aprobación de CoinGecko.

## 13. Decisión de presentación responsable

El expediente técnico y editorial puede seguir preparándose durante diciembre sin ejecutar operaciones on-chain. Sin embargo, la solicitud no debe enviarse como si los requisitos críticos estuvieran cerrados mientras sigan pendientes la revalidación del símbolo y la reconciliación del bytecode/artefacto, la confirmación de canales y contacto oficiales, la conciliación de suministro/circulación y la resolución del requisito de anuncio verificable del TGE indicado en la guía de Preview Listing.

No se anunciará ni publicará una fecha de TGE, exchange, mercado, liquidez, contrato de producción o distribución que no haya sido confirmada por el responsable del proyecto y respaldada por evidencia. La prioridad es entregar información completa, coherente y comprobable, no maximizar la velocidad a costa de credibilidad.


## 14. Paquete de presentación en inglés y consulta preventiva

Se creó el documento complementario **COINGECKO_SUBMISSION_PACK_EN.md**, que contiene:
- Descripción institucional larga y corta en inglés.
- Texto preliminar para el campo “Additional Information” de Preview Listing.
- Enlaces de evidencia del sitio, repositorio, contrato testnet y documentación.
- Declaraciones prudentes sobre contrato, suministro, circulación, mercados y auditoría.
- Borrador de publicación pública de verificación (no publicado).
- Plantilla TGE vacía (no es anuncio y no debe publicarse).
- Borrador de consulta a CoinGecko Support para aclarar por escrito el caso de TGE sin fecha y el uso de exchange placeholder (no enviado).

Enlace: https://github.com/chefricardorodriguez2012-hash/GASTROCOIN-/blob/main/docs-preview/COINGECKO_SUBMISSION_PACK_EN.md

También se actualizó `docs-preview/README.md` para advertir la discrepancia entre el registro RPC histórico y el artefacto de verificación del contrato. Se añadieron secciones públicas en el sitio sobre tokenómica y GASTRO WALLET, y se documentaron el origen y propósito del proyecto.

**No se ha publicado ninguna comunicación en redes, no se ha enviado consulta a CoinGecko, no se ha enviado solicitud y no se ha realizado ninguna operación blockchain.**
