# GASTROCOIN — CIERRE DE REVISIÓN TÉCNICA Y COINGECKO

**Fecha de revisión:** 6 de diciembre de 2026  
**Commit inicial de revisión:** `bbdec66d06345333651feaff98a6dd2a42042b73`  
**Evidencia RPC actual:** 6-dic-2026 07:54:26 UTC · bloque 54720841  
**Estado:** consulta RPC, verificación Sourcify, conciliación de balances y comprobaciones HTTP de web/redes completadas; queda pendiente respuesta de CoinGecko y validación independiente de titularidad social.  
**Regla operativa:** sin transacciones, firmas, despliegues on-chain, transferencias ni interacciones de escritura en Polygon Amoy durante diciembre de 2026.

Este documento diferencia evidencia actual y verificaciones externas pendientes. No constituye auditoría, aprobación de CoinGecko ni garantía de producción. No se ejecutó ninguna transacción de escritura.

## 1. Consultas actuales del contrato Polygon Amoy

**Consulta de solo lectura ejecutada desde Termux:** 6-dic-2026 07:44:30–07:54:26 UTC.  
**Bloque de lectura:** 54720841.

- Red: Polygon Amoy testnet; `eth_chainId = 0x13882 = 80002`.
- Contrato: `0xf876969b2cA284b7185e656A62b03ad27fDd235a`.
- `name() = GASTROCOIN`.
- `symbol() = GASTROCOIN`.
- `decimals() = 18`.
- `totalSupply() = 1,000,000,000 × 10^18`.
- Bytecode consultado: 3.727 bytes.
- Sourcify API: `match=exact_match`, `creationMatch=exact_match`, `runtimeMatch=exact_match`, `verifiedAt=2026-11-11T21:16:37Z`.
- Registro: https://sourcify.dev/server/v2/contract/80002/0xf876969b2cA284b7185e656A62b03ad27fDd235a
- Despliegue: tx `0xe58fb5c42f73f98ae3a76e9ce2bd64842ec69479299215ab74b983c7d29c9142`, bloque 52604152, receipt status 1.
- Desplegador/receptor inicial del constructor: `0xda52fd5e7fef7b8d410da117c6bd5ba0b15f9ef4`.

El archivo `GASTROCOIN-verificacion.json` fue corregido el 6-dic para usar `GASTROCOIN`, igual que `contracts/GastroCoin.sol`. Sourcify reporta coincidencia exacta para el contrato desplegado, por lo que la antigua advertencia de símbolo discordante queda resuelta.

## 2. Conciliación de saldos y distribución

Se consultaron los eventos `Transfer` desde el bloque de despliegue 52604152 hasta el bloque 54720841. Una consulta incremental desde el bloque 54720293 hasta 54720841 encontró cero eventos adicionales. Se encontraron tres eventos:

1. Bloque 52604152, tx de despliegue: emisión de 1.000.000.000 desde la dirección cero al receptor inicial `0xda52fd5e7fef7b8d410da117c6bd5ba0b15f9ef4`.
2. Bloque 52612119, tx `0x6b3da38956ed38859b640ae6474892dd4c2b1140cac6dd9e933f5ea8441ae2f5`: transferencia de 1 GASTROCOIN desde el receptor inicial a `0xb97403fcc539c6524c0bf922f507932640800417`.
3. Bloque 54594429, tx `0x05f977c38a4c8daad16f77990851318a183e26f56621c3bf0cd1eeac605b0c40`: transferencia de 999.999.999 GASTROCOIN desde el receptor inicial a `0x6707c8b20432e05f4fb5e272e295dc2cbee31b4d`.

Balances consultados directamente con `balanceOf` en bloque 54720841:

| Dirección | Saldo | Porcentaje del suministro |
|---|---:|---:|
| `0x6707c8b20432e05f4fb5e272e295dc2cbee31b4d` | 999.999.999 | 99,9999999% |
| `0xb97403fcc539c6524c0bf922f507932640800417` | 1 | 0,0000001% |
| `0xda52fd5e7fef7b8d410da117c6bd5ba0b15f9ef4` | 0 | 0% |
| **Total** | **1.000.000.000** | **100%** |

La suma de los balances coincide exactamente con `totalSupply()`. Las direcciones se identifican exclusivamente como titulares on-chain; no se ha demostrado la identidad ni el control de sus propietarios. La tabla porcentual histórica de tokenomics continúa siendo propuesta no ejecutada. No se asignan etiquetas como tesorería, equipo o liquidez sin prueba. No se declara circulating supply, vesting ni bloqueos.

## 3. Redes sociales y titularidad

La página publicada y el perfil público se comprobaron por HTTP el 6-dic-2026:
- Sitio oficial: HTTP 200; título `GASTROCOIN | Gastronomía e Innovación`; 34.797 bytes; las secciones tokenomics, GASTRO WALLET y redes están presentes. La fotografía `assets/chef-ricardo.jpg` responde HTTP 200.
- X: https://x.com/Gastrocoin12 responde HTTP 200; el perfil público muestra `Ricardo Rodriguez (@Gastrocoin12)`, descripción de GASTROCOIN y enlace recíproco a la web oficial. Esto confirma consistencia pública de identidad y enlaces, pero no prueba por sí solo titularidad legal/control de la cuenta.
- GitHub: https://github.com/chefricardorodriguez2012-hash/GASTROCOIN-.
- Facebook: https://www.facebook.com/gastrocoin responde HTTP 200, pero la respuesta observada fue una página genérica de Facebook sin datos suficientes para confirmar la página ni su titularidad.
- Instagram, Telegram y correo institucional no están confirmados.

**Estado:** enlaces públicos de X y GitHub confirmados y recíprocos; titularidad/control de X no acreditada independientemente; Facebook aún sin verificación de página/titular; otros canales no confirmados.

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

El commit de contenido actualizado `000bbab592fd992f9c7be771dec53df34cfc9cc8` terminó con éxito en los workflows de contract tests, static Pages y pages build/deployment. La web se comprobó después del despliegue y muestra el nuevo estado RPC y los saldos conciliados.

La web publicada fue consultada directamente desde Termux el 6-dic-2026 07:55:07 UTC y respondió HTTP 200 (35.215 bytes). Se confirmó que aparecen el bloque RPC 54720841, los dos saldos actuales, el enlace Sourcify y las secciones tokenomics, GASTRO WALLET y redes; se comprobó que ya no aparece el aviso antiguo de discrepancia. La fotografía del fundador responde HTTP 200. No se dispuso de captura visual de navegador, por lo que no se afirma inspección pixel a pixel.

Enlaces: https://chefricardorodriguez2012-hash.github.io/GASTROCOIN-/  
Contract tests: https://github.com/chefricardorodriguez2012-hash/GASTROCOIN-/actions/runs/47625129605  
Deploy static content: https://github.com/chefricardorodriguez2012-hash/GASTROCOIN-/actions/runs/47625129546  
Pages build/deployment: https://github.com/chefricardorodriguez2012-hash/GASTROCOIN-/actions/runs/47625128480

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

**Completado:** lecturas RPC actuales, bytecode, coincidencia exacta Sourcify, consulta de tres eventos Transfer, conciliación de balances y suministro total, actualización documental, comprobación HTTP de web y foto, enlaces recíprocos X/web y ejecución de workflows.

**Pendiente:** prueba independiente de titularidad/control de redes sociales; respuesta escrita de CoinGecko sobre TGE no programado y exchange placeholder; eventual definición y anuncio del TGE. No se ha enviado ticket, solicitud de listing ni publicación social.

No se ha enviado solicitud ni ticket a CoinGecko, no se han publicado anuncios y no se ha ejecutado ninguna transacción on-chain. Todas las consultas RPC fueron de solo lectura.
