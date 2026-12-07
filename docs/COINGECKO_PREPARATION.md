# GASTROCOIN — expediente de preparación para CoinGecko

Estado: BORRADOR INTERNO. No es una solicitud enviada ni una promesa de inclusión.

## Qué exige CoinGecko según su documentación pública

### Ficha activa de un token
La guía oficial de CoinGecko indica que el activo debe estar negociándose activamente en al menos un exchange que CoinGecko rastree. Tener un contrato en Polygon Mainnet no satisface por sí solo ese requisito.

Fuentes oficiales consultadas:
- Cómo listar una criptomoneda: https://support.coingecko.com/articles/9489827481-how-to-list-a-new-cryptocurrency-on-coingecko
- Criterios y metodología: https://www.coingecko.com/en/methodology
- Motivos frecuentes de rechazo: https://support.coingecko.com/articles/5547344066-why-is-my-token-not-listed-on-coingecko

### Vista previa antes del lanzamiento
CoinGecko ofrece un proceso de Preview Listing. Su guía solicita, entre otros datos, una fecha/hora de TGE respaldada por anuncios oficiales, enlaces de verificación y detalles de los exchanges donde se negociará el token. No se debe inventar una fecha ni anunciar un exchange sin acuerdo verificable.

Fuente: https://support.coingecko.com/articles/8781880141-how-to-preview-list-tokens-on-coingecko

### Verificación de la solicitud
CoinGecko pide una publicación pública desde una cuenta social oficial vinculada al sitio del proyecto, indicando la intención de presentar la solicitud. Tras recibir el identificador de solicitud, se responde a esa publicación con dicho ID. No publicar este mensaje hasta que el propietario autorice la presentación y exista una solicitud real.

Fuente: https://support.coingecko.com/articles/9242117189-verification-guide-for-listing-update-requests-on-coingecko

## Expediente que debemos completar

- [ ] Identidad del proyecto: nombre, ticker definitivo, descripción, utilidad y equipo.
- [ ] Sitio web funcional y coherente con la documentación.
- [ ] Logo en alta resolución y recursos de marca.
- [ ] Canales oficiales y enlaces verificados.
- [ ] Red: Polygon PoS Mainnet, chain ID 137.
- [ ] Dirección del contrato Mainnet y enlace al explorador, solo después de un despliegue autorizado.
- [ ] Código fuente verificado en Polygonscan y documentación técnica.
- [ ] Tokenomics aprobadas: suministro máximo, distribución, vesting, tesorería y suministro circulante.
- [ ] Titularidad y custodia del suministro reconciliadas.
- [ ] Auditoría independiente y pruebas reproducibles.
- [ ] Mercado: exchange rastreado por CoinGecko y actividad real de negociación para ficha activa; o requisitos de Preview Listing si aún no hay lanzamiento.
- [ ] Publicación de verificación social y solicitud formal, solo con autorización expresa.

## Datos actuales conocidos y límites

- Nombre en el prototipo Solidity: GASTROCOIN.
- Símbolo en el prototipo Solidity: GASTROCOIN.
- Decimales: 18.
- Suministro máximo propuesto: 1,000,000,000.
- Red de pruebas histórica: Polygon Amoy, chain ID 80002.
- Contrato Amoy histórico: 0xf876969b2cA284b7185e656A62b03ad27fDd235a.
- La instancia Amoy y una futura instancia Mainnet son contratos/activos distintos. Los tokens de Amoy no se convierten automáticamente en tokens Mainnet.
- La distribución final, dirección titular actual, suministro circulante, contrato Mainnet, fecha TGE, exchange y liquidez están pendientes de confirmación.

## Regla de seguridad y autorización

Esta documentación no autoriza desplegar, transferir, quemar, bloquear, vender ni provisionar liquidez. No incluir claves privadas ni frases semilla en el repositorio. Mantener Amoy intacta. No desplegar el prototipo actual en Mainnet: acuña todo el suministro a un único titular y aún no implementa una distribución aprobada.

La inclusión en CoinGecko es evaluada por su equipo y nunca está garantizada. Su metodología indica que el proceso de solicitud de token es gratuito; desconfiar de terceros que prometan o cobren por garantizar la inclusión.
