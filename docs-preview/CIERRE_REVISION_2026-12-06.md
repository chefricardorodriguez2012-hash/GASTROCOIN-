# GASTROCOIN — CIERRE DE REVISIÓN TÉCNICA Y COINGECKO

**Fecha de revisión:** 6 de diciembre de 2026  
**Commit de referencia verificado:** `bbdec66d06345333651feaff98a6dd2a42042b73`  
**Estado:** revisión documental y de CI completada parcialmente; quedan dependencias externas explícitas.  
**Regla operativa:** sin transacciones, firmas, despliegues on-chain, transferencias ni interacciones de escritura en Polygon Amoy durante diciembre de 2026.

Este documento diferencia evidencia actual, registros históricos y verificaciones que aún requieren acceso externo. No constituye auditoría, aprobación de CoinGecko ni prueba de que el contrato desplegado coincida con la fuente actual.

## 1. Consultas actuales del contrato Polygon Amoy

- Red declarada: Polygon Amoy testnet, chain ID 80002.
- Dirección registrada: `0xf876969b2cA284b7185e656A62b03ad27fDd235a`.
- Transacción de despliegue registrada históricamente: `0xe58fb5c42f73f98ae3a76e9ce2bd64842ec69479299215ab74b983c7d29c9142`.
- Bloque de despliegue registrado: `52604152`.
- Consultas históricas de solo lectura (11–12 nov 2026): `name() = GASTROCOIN`, `symbol() = GASTROCOIN`, `decimals() = 18`, `totalSupply() = 1,000,000,000 × 10^18`.

**Estado actual: PENDIENTE de nueva lectura RPC.** El dispositivo Desktop Commander registrado para el proyecto aparece desconectado. El navegador de consulta disponible no pudo abrir directamente la página de PolygonScan Amoy ni el endpoint de Blockscout en esta sesión. Por tanto, no se marca como evidencia actual una lectura que no se ejecutó hoy. El archivo `GASTROCOIN-verificacion.json` sí fue corregido en el repositorio para que el constructor use `GASTROCOIN`, igual que `contracts/GastroCoin.sol`; eso corrige la discrepancia documental, pero no demuestra coincidencia con bytecode desplegado.

**Lecturas que deben guardarse al recuperar RPC:** chain ID, bloque actual y fecha/hora UTC; bytecode en la dirección; `name()`, `symbol()`, `decimals()`, `totalSupply()`; receipt de despliegue; dirección `initialHolder`; logs `Transfer` desde cero y transferencias posteriores. No se debe ejecutar ninguna función de escritura.

## 2. Conciliación de saldos y distribución

El código actual define suministro fijo de 1,000,000,000 tokens y acuña el total al `initialHolder` recibido en el constructor. El script `scripts/deploy.js` lee la dirección de `GASTROCOIN_RECIPIENT` y la pasa al constructor. El contrato no implementa la tabla porcentual de planificación como asignaciones on-chain separadas.

- Suministro total histórico leído: 1,000,000,000 GASTROCOIN.
- Titular inicial y saldo actual: no revalidados en esta sesión.
- Transferencias posteriores y balances por holder: no revalidados en esta sesión.
- Porcentajes de la tabla tokenomics: propuesta de planificación, no prueba de distribución ejecutada.
- Circulating supply, wallets de tesorería, vesting, locks y liquidez: no determinados con evidencia actual.

**Conclusión:** no es correcto afirmar que la distribución porcentual está ejecutada ni declarar circulating supply. La conciliación real queda pendiente hasta consultar los balances actuales y todos los eventos de transferencia del contrato en Amoy.

## 3. Redes sociales y titularidad

La página fuente `index.html` enlaza públicamente a:
- X: https://x.com/Gastrocoin12
- GitHub: https://github.com/chefricardorodriguez2012-hash/GASTROCOIN-

Esto confirma que el enlace de X está publicado en el sitio del proyecto; no demuestra por sí solo titularidad legal o control de la cuenta. La página de perfil de X no fue accesible para una verificación independiente en esta sesión.

Facebook se menciona como identificador `gastrocoin`, pero no hay URL pública confirmada ni enlace desde la página principal. Instagram, Telegram y correo institucional no están confirmados y no deben inventarse.

**Estado:** enlace X en web = comprobado en el código publicado del repositorio; titularidad externa de X = no verificada; Facebook = pendiente de URL y titularidad; otros canales = no confirmados.

Para CoinGecko, la guía de verificación exige que el post público de verificación provenga de una cuenta oficial enlazada directamente desde el sitio web. No se publicó ningún post ni se modificó ninguna cuenta social.

## 4. CoinGecko — requisito de TGE

La guía oficial Preview Listing, actualizada el 23-nov-2026, exige enlaces de anuncios oficiales verificables que confirmen fecha y hora del TGE, además de prueba pública de que el equipo presentó la solicitud. La misma guía muestra una opción “Yet to be Confirmed” para la fecha/hora. No afirma expresamente que esa opción elimine la exigencia de enlaces de anuncio.

También indica que, si no existe exchange confirmado, puede usarse un exchange como placeholder y una URL general; esto no debe comunicarse como alianza ni mercado confirmado.

**Estado:** sin fecha/hora TGE aprobada, sin anuncio, sin exchange confirmado, sin GeckoTerminal URL confirmado, solicitud no enviada y sin Request ID.

### Consulta preparada para CoinGecko Support — NO ENVIADA

**Subject:** Preview Listing eligibility clarification — GASTROCOIN TGE not yet scheduled

Hello CoinGecko Support,

We are preparing a potential Preview Listing request for GASTROCOIN and would appreciate written clarification before submitting.

The project has not scheduled its TGE. We reviewed the Preview Listing guide, which requests official announcement links confirming the scheduled TGE date and time, while the form also provides a “Yet to be Confirmed” option for applicants whose TGE date and time are not confirmed.

Could you please confirm:

1. Is a Preview Listing application eligible for submission while the TGE date and time remain genuinely unconfirmed, by selecting “Yet to be Confirmed”?
2. If the TGE date/time is unconfirmed, what exact public announcement evidence should be provided in the Preview Listing Verification Links field?
3. If no exchange has been selected or confirmed, should the project use the placeholder procedure in the guide, and what general URL is acceptable without implying an exchange relationship?

We do not wish to publish an unconfirmed launch date, imply an exchange partnership that does not exist, or misrepresent a Polygon Amoy testnet deployment as a production asset.

Project website: https://chefricardorodriguez2012-hash.github.io/GASTROCOIN-/  
Public repository: https://github.com/chefricardorodriguez2012-hash/GASTROCOIN-

Thank you,  
GASTROCOIN Project Team

**Portal oficial de solicitud/gestión:** https://partner.coingecko.com/request-form/new  
**Directorio oficial de formularios:** https://support.coingecko.com/articles/2235429960-support-directory-coingecko-request-forms

El mensaje anterior está preparado, pero no enviado. No se ha iniciado sesión ni presentado ticket en nombre del usuario.

## 5. Página publicada y despliegue

En el commit `bbdec66d06345333651feaff98a6dd2a42042b73`:
- Contract tests: workflow #35, run `47623825411`, conclusión `success`.
- Deploy static content to Pages: workflow #97, run `47623825382`, conclusión `success`.

Enlaces:
- https://github.com/chefricardorodriguez2012-hash/GASTROCOIN-/actions/runs/47623825411
- https://github.com/chefricardorodriguez2012-hash/GASTROCOIN-/actions/runs/47623825382
- https://chefricardorodriguez2012-hash.github.io/GASTROCOIN-/

**Estado:** los workflows de CI y publicación terminaron correctamente. La verificación visual de la página servida en navegador real no pudo completarse en esta sesión: el acceso de navegación devolvió error y el dispositivo remoto quedó offline. No se afirma que se hayan inspeccionado visualmente todas las imágenes, enlaces y secciones en el sitio desplegado.

## 6. Cambios documentales guardados en esta revisión

- Se corrigió `GASTROCOIN-verificacion.json` para que el constructor del artefacto use símbolo `GASTROCOIN`, igual que `contracts/GastroCoin.sol`.
- Se actualizó `docs-preview/COINGECKO_SUBMISSION_PACK_EN.md` para eliminar la afirmación obsoleta de que el artefacto JSON seguía mostrando `GASTRO`, y para referenciar los últimos workflows.
- Se actualizó `docs-preview/COINGECKO_PREVIEW_EXPEDIENTE_9_PUNTOS.md` a versión 1.2.
- Este informe recoge el estado exacto de las cinco áreas sin presentar verificaciones pendientes como completadas.

## 7. Fuentes oficiales consultadas

- CoinGecko Preview Listing: https://support.coingecko.com/articles/8781880141-how-to-preview-list-tokens-on-coingecko
- CoinGecko Verification Guide: https://support.coingecko.com/articles/9242117189-verification-guide-for-listing-update-requests-on-Coingecko
- CoinGecko Support Directory: https://support.coingecko.com/articles/2235429960-support-directory-coingecko-request-forms
- CoinGecko Methodology: https://www.coingecko.com/en/methodology

## Conclusión ejecutiva

**Completado:** CI, workflow de Pages, alineación del artefacto de verificación con la fuente actual, actualización del paquete documental y confirmación del enlace X en el HTML del sitio.

**Pendiente por falta de acceso o evidencia externa:** nueva lectura RPC, bytecode y balances actuales; conciliación de holders y circulación; prueba independiente de titularidad de X y Facebook; respuesta escrita de CoinGecko; inspección visual final de la página servida.

No se ha enviado solicitud a CoinGecko, no se han publicado anuncios y no se ha ejecutado ninguna transacción on-chain.
