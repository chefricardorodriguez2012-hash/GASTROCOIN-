# GASTROCOIN — REVISIÓN DE WEB PUBLICADA Y WORKFLOWS
**Fecha:** 6 de diciembre de 2026  
**Repositorio:** https://github.com/chefricardorodriguez2012-hash/GASTROCOIN-  
**Sitio:** https://chefricardorodriguez2012-hash.github.io/GASTROCOIN-

## Resultado de publicación más reciente
El commit de referencia revisado es `da82d8706c806227682a839e49f9f01d5eb5b9b4`.
- Contract tests: run 47625284185 — completed / success.
- Deploy static content to Pages: run 47625284183 — completed / success.
- pages build and deployment: run 47625283375 — completed / success.
- Un intento anterior de Pages para un commit anterior (run 47625272907, SHA 15be053fc177d13786827bf5011fa9f787ef0b70) terminó en failure. Los tres workflows posteriores del commit da82d87 terminaron en success. No se atribuye una causa al intento anterior sin evidencia de logs.

## Comprobación HTTP desde Termux
Consulta directa al sitio publicado:
- HTTP 200.
- Content-Type: text/html; charset=utf-8.
- Tamaño de respuesta observado: 35.589 bytes.
- Título: `GASTROCOIN | Gastronomía e Innovación`.
- Encabezados principales presentes: GASTROCOIN, El sabor de la innovación, Chef Ricardo Rodríguez, RICARDO TRADING PRO, Información oficial de GASTROCOIN, Tokenómica, GASTROCOIN y GASTRO WALLET.
- La página contiene datos actuales de Polygon Amoy testnet, chain ID 80002, contrato, evidencia RPC del bloque 54720841, y enlaces a Sourcify, PolygonScan, tokenomics y GASTRO WALLET.
- La página aclara que Amoy es testnet y no Polygon Mainnet.
- La página contiene enlace a X `https://x.com/Gastrocoin12`, GitHub y la propia web. Facebook no aparece como enlace en la lista de enlaces de la página inspeccionada.

## Imágenes
- Foto del fundador `assets/chef-ricardo.jpg`: HTTP 200, image/jpeg (254.186 bytes).
- Las siete imágenes gastronómicas externas restantes: seis respondieron HTTP 200, image/jpeg, en la comprobación.
- Una imagen de Wikimedia (`Arroz con coco, pescado frito y patacones`) devolvió HTTP 429 por límite de solicitudes durante la comprobación; esto no demuestra que el archivo esté caído. Reintentar en otra ventana antes de cambiar el recurso.
- No se realizó inspección visual pixel a pixel en navegador; esta revisión acredita carga HTTP y estructura HTML, no evaluación estética completa.

## Redes sociales: lo comprobado y lo que falta
- X `https://x.com/Gastrocoin12`: HTTP 200; el perfil público se presenta como Ricardo Rodriguez (@Gastrocoin12), con descripción relacionada con GASTROCOIN y enlace a la web. Esto acredita consistencia pública de perfil/enlace, no prueba independiente de control de la cuenta.
- Facebook `https://www.facebook.com/gastrocoin`: HTTP 200, pero la respuesta obtenida no permitió identificar inequívocamente la página oficial ni a su administrador.
- Instagram, Telegram y correo institucional: no confirmados.
- No se publicó ningún post ni se modificó ninguna cuenta social.

## CoinGecko: bloqueo vigente
La guía oficial Preview Listing actualizada el 23 de noviembre de 2026 solicita enlaces de anuncios oficiales verificables que confirmen fecha y hora programadas del TGE, además de prueba pública de la presentación del equipo. También muestra la opción “Yet to be Confirmed” para la fecha/hora, pero no declara expresamente que esa opción sustituya los enlaces de anuncio.
- TGE: no programado; no hay fecha/hora confirmadas.
- Anuncio oficial TGE: no existe todavía.
- Exchange/mercado: ninguno confirmado.
- Solicitud CoinGecko: no enviada; Request ID inexistente.
- Se mantiene preparado el borrador de consulta a soporte en `docs-preview/CIERRE_REVISION_2026-12-06.md`; no fue enviado.

Fuente oficial: https://support.coingecko.com/articles/8781880141-how-to-preview-list-tokens-on-coingecko

## Conclusión
La web está accesible y el despliegue más reciente está aprobado por los tres workflows indicados. La evidencia técnica y conciliación de saldos Amoy está documentada por separado. No se debe presentar todavía la solicitud Preview Listing hasta obtener aclaración escrita de CoinGecko o disponer de anuncios TGE verificables. La titularidad/control de redes sociales tampoco queda acreditada únicamente por la existencia de perfiles públicos.

**Seguridad operacional:** no se firmó ni envió ninguna transacción, transferencia ni despliegue on-chain. No se publicaron anuncios ni se enviaron solicitudes externas.
