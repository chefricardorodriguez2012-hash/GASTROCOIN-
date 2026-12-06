# GASTROCOIN — CoinGecko Active Listing Readiness

**Project:** GASTROCOIN  
**Token name in current Solidity source:** GASTROCOIN  
**Symbol in current Solidity source:** GASTROCOIN  
**Project lead:** Ricardo Rodríguez  
**Current verified deployment:** Polygon Amoy testnet (chain ID 80002)  
**Current contract:** 0xf876969b2cA284b7185e656A62b03ad27fDd235a  
**Maximum supply constant in current source:** 1,000,000,000 tokens  
**Decimals in current source implementation:** 18  
**Deployed instance getters (name, symbol, decimals, totalSupply):** historical read-only RPC records dated 11–12 Nov 2026 report GASTROCOIN / GASTROCOIN / 18 / 1,000,000,000; symbol is pending revalidation because the repository verification artifact source constructor says `GASTRO`.  
**Deployment block:** 52604152; deployment transaction `0xe58fb5c42f73f98ae3a76e9ce2bd64842ec69479299215ab74b983c7d29c9142` (re-check against explorer before external use)  
**Source verification:** A verification artifact is present in the repository and prior project records report verification on Polygon Amoy; its exact match to the deployed bytecode, compiler version and settings has not yet been independently reconciled in this review.

> IMPORTANT: This is a testnet deployment. It is not a Polygon Mainnet token and must not be represented as a live, publicly tradable asset. Do not submit this Amoy contract as though it were the production/mainnet contract.

## Active Listing status

**Status: NOT READY TO SUBMIT as an Active Listing.**

CoinGecko's published prerequisite is that the asset must be actively tradable on at least one exchange tracked by CoinGecko. A testnet deployment, a token contract alone, or a self-created pool on an unsupported venue does not satisfy this prerequisite.

## Work required before an Active Listing application

1. **Production deployment**
   - Decide and document the production network.
   - Review and test the production contract.
   - Deploy the production token to the selected mainnet.
   - Verify the exact source code on the relevant mainnet block explorer.
   - Publish the production contract address, chain, decimals, total supply and holder/distribution information.
   - Keep the existing Polygon Amoy contract clearly labelled as testnet; do not silently replace or misrepresent it.

2. **Official project presence**
   - Publish a project-owned, working website with the token purpose, project description, team/contact details, tokenomics, risks, contract address, network, explorer, and official social links.
   - Publish a whitepaper or technical paper consistent with the deployed contract.
   - Publish a high-resolution token logo and consistent project identity.
   - Ensure all public links work and agree with each other.

3. **Transparent tokenomics**
   - Disclose total supply and circulating supply separately.
   - Explain allocations, vesting, locked balances, treasury/team holdings and any liquidity allocation.
   - Do not claim a circulating supply or market capitalization without verifiable evidence.

4. **Real, supported trading market**
   - Select a legitimate exchange/DEX market that CoinGecko already tracks.
   - Confirm the production token is supported by that market and the correct chain.
   - Establish genuine liquidity and organic trading; do not fabricate volume, wash-trade, or imply guaranteed price/returns.
   - Record the exact market/pair URL and verify live trades and liquidity.
   - Check the venue against CoinGecko's supported Exchanges list before applying.

5. **Ownership verification**
   - Link the official social account from the official project website.
   - Publish a public verification post from that official account stating that GASTROCOIN is submitting an Active Listing request.
   - Include the GeckoTerminal URL if the production market is indexed there.
   - Save the public post URL.
   - After CoinGecko issues a request ID, reply to the original post with that exact ID.

6. **CoinGecko application**
   - Sign in to CoinGecko's Partners Platform.
   - Open Request & Listing → New Request → New Coin/Token Listing → Active Listing.
   - Complete every required field using production/mainnet details and real market data.
   - Attach the logo and provide the website, whitepaper, explorer, official social links, market/pair URL, circulating-supply explanation and public verification post.
   - Submit once, save the confirmation email and request ID, and monitor the application in the dashboard.

## Draft project description (review before publication)

GASTROCOIN is a digital-asset initiative led by Ricardo Rodríguez, exploring the intersection of gastronomy and blockchain technology. The project is preparing its public documentation and technical disclosures. Its currently documented ERC-20 implementation is on Polygon Amoy testnet and is for testing purposes only. A production network, production contract, TGE schedule, circulating supply and market arrangements have not yet been confirmed. This description makes no claim of exchange listing, guaranteed liquidity, investment return or CoinGecko approval.

## Application checklist

- [ ] Production network selected and disclosed
- [ ] Production contract deployed
- [ ] Production source code verified
- [ ] Official project-owned website online
- [ ] Whitepaper/technical paper published
- [ ] Logo published
- [ ] Official social accounts linked from website
- [ ] Tokenomics and circulating supply disclosed
- [ ] Genuine liquidity established
- [ ] Active trading on a CoinGecko-tracked exchange verified
- [ ] Market/pair URL recorded
- [ ] Public ownership-verification post published
- [ ] CoinGecko Active Listing form submitted
- [ ] Request ID received and added as a reply to the verification post

## Official CoinGecko references

- Listing prerequisites and application: https://support.coingecko.com/articles/9489827481-how-to-list-a-new-cryptocurrency-on-coingecko
- Listing methodology: https://www.coingecko.com/en/methodology
- Reasons a token may not be listed: https://support.coingecko.com/articles/5547344066-why-is-my-token-not-listed-on-coingecko
- Public verification post instructions: https://support.coingecko.com/articles/9242117189-verification-guide-for-listing-update-requests-on-coingecko
- Supported exchanges: https://www.coingecko.com/en/exchanges
- Official request form: https://partner.coingecko.com/request-form/new

**Important:** CoinGecko listing review is discretionary. Meeting the published prerequisites does not guarantee approval. Do not pay anyone who promises a guaranteed listing.
