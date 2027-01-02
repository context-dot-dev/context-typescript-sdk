# Changelog

## [3.52.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.51.0...v3.52.0) (2027-01-02)


### Features

* **agent:** publish the Agent API in OpenAPI and five SDKs ([#4912](https://github.com/context-dot-dev/context-typescript-sdk/issues/4912)) ([b1eddee](https://github.com/context-dot-dev/context-typescript-sdk/commit/b1eddeeb49a59a09c5684afa62b68945dd4ebd00))
* **scrape:** bill failed and timed-out requests whose perform action ran ([#5263](https://github.com/context-dot-dev/context-typescript-sdk/issues/5263)) ([b1eddee](https://github.com/context-dot-dev/context-typescript-sdk/commit/b1eddeeb49a59a09c5684afa62b68945dd4ebd00))


### Bug Fixes

* **scrape:** bill failed scrapes whose cancelled browser attempt contained a perform ([#5283](https://github.com/context-dot-dev/context-typescript-sdk/issues/5283)) ([b1eddee](https://github.com/context-dot-dev/context-typescript-sdk/commit/b1eddeeb49a59a09c5684afa62b68945dd4ebd00))

## [3.51.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.50.2...v3.51.0) (2026-12-31)


### Features

* **scrape:** add opt-in Amazon product ad retries and a search keyword ([#5138](https://github.com/context-dot-dev/context-typescript-sdk/issues/5138)) ([6ea05fd](https://github.com/context-dot-dev/context-typescript-sdk/commit/6ea05fdc08fdd9ca7da58a89e3dc68cfeddce8cd))

## [3.50.2](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.50.1...v3.50.2) (2026-12-29)


### Bug Fixes

* **amazon:** fetch product pages on Amazon's mobile path and keep ZIP retries localized ([#4926](https://github.com/context-dot-dev/context-typescript-sdk/issues/4926)) ([aff3848](https://github.com/context-dot-dev/context-typescript-sdk/commit/aff3848e39d49b6a873d1ecdd6034f67c6f700da))

## [3.50.1](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.50.0...v3.50.1) (2026-12-28)


### Bug Fixes

* **scrape:** report ShopGoodwill shipping quoted at checkout as null ([55bc70a](https://github.com/context-dot-dev/context-typescript-sdk/commit/55bc70a7006fff034cc7e538b11d27280ab96a0a))


### Refactors

* **scrape:** reuse positiveOrNull for ShopGoodwill shipping ([55bc70a](https://github.com/context-dot-dev/context-typescript-sdk/commit/55bc70a7006fff034cc7e538b11d27280ab96a0a))

## [3.50.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.49.0...v3.50.0) (2026-12-28)


### Features

* **scrape:** return and bill requested captures after failed actions ([#4862](https://github.com/context-dot-dev/context-typescript-sdk/issues/4862)) ([4d38fc2](https://github.com/context-dot-dev/context-typescript-sdk/commit/4d38fc2ba9e15aad47f3c1be02fcca66aaea2aa1))

## [3.49.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.48.0...v3.49.0) (2026-12-27)


### Features

* **scrape:** add farfetch-product and farfetch-search prebuilt parsers ([2e81f36](https://github.com/context-dot-dev/context-typescript-sdk/commit/2e81f3631d928042e5996f7393c7464f850fdc8d))
* **scrape:** add goat-product and goat-search prebuilt parsers ([9fb38db](https://github.com/context-dot-dev/context-typescript-sdk/commit/9fb38db9e2b35090e7484e294b4cfede0aff0a8c))
* **scrape:** add poshmark-listing and poshmark-search prebuilt parsers ([3f1d944](https://github.com/context-dot-dev/context-typescript-sdk/commit/3f1d944f87e5f60efbd8ccbe5d86756a85c74be7))
* **scrape:** add shopgoodwill-item and shopgoodwill-search prebuilt parsers ([9fb38db](https://github.com/context-dot-dev/context-typescript-sdk/commit/9fb38db9e2b35090e7484e294b4cfede0aff0a8c))
* **scrape:** add stockx-product and stockx-search prebuilt parsers ([2e81f36](https://github.com/context-dot-dev/context-typescript-sdk/commit/2e81f3631d928042e5996f7393c7464f850fdc8d))
* **scrape:** add the eBay listing parser after the other marketplace parsers ([2e81f36](https://github.com/context-dot-dev/context-typescript-sdk/commit/2e81f3631d928042e5996f7393c7464f850fdc8d))
* **scrape:** add the ebay-search parser for eBay result pages ([ef4942f](https://github.com/context-dot-dev/context-typescript-sdk/commit/ef4942f51e0b5415028902618762f4f2b739d907))
* **scrape:** support amazon.co.jp in the Amazon search and product parsers ([#4823](https://github.com/context-dot-dev/context-typescript-sdk/issues/4823)) ([2b2cd94](https://github.com/context-dot-dev/context-typescript-sdk/commit/2b2cd94d855129f200a45bbaf4a02b1d79e7bec4))


### Refactors

* **crawler:** preserve external link admission across scheduler partitions ([2b2cd94](https://github.com/context-dot-dev/context-typescript-sdk/commit/2b2cd94d855129f200a45bbaf4a02b1d79e7bec4))
* **crawler:** retain scheduler limits with playback transitions ([2b2cd94](https://github.com/context-dot-dev/context-typescript-sdk/commit/2b2cd94d855129f200a45bbaf4a02b1d79e7bec4))
* **infra:** integrate the crawler external link changes ([2b2cd94](https://github.com/context-dot-dev/context-typescript-sdk/commit/2b2cd94d855129f200a45bbaf4a02b1d79e7bec4))
* **infra:** read scheduler runs from the selected workload ([2b2cd94](https://github.com/context-dot-dev/context-typescript-sdk/commit/2b2cd94d855129f200a45bbaf4a02b1d79e7bec4))

## [3.48.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.47.0...v3.48.0) (2026-12-25)


### Features

* **web-search:** return each result's publication date as published_at ([#4468](https://github.com/context-dot-dev/context-typescript-sdk/issues/4468)) ([a7b262e](https://github.com/context-dot-dev/context-typescript-sdk/commit/a7b262ea2794ce60ede998bc6690cf92fc30234b))


### Documentation

* **scholar:** name the sources searched by abstract only ([#4031](https://github.com/context-dot-dev/context-typescript-sdk/issues/4031)) ([93df939](https://github.com/context-dot-dev/context-typescript-sdk/commit/93df939db8c86e08f4b9f086619a530468c450f7))

## [3.47.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.46.0...v3.47.0) (2026-12-23)


### Features

* **swarm:** distribute search results and reuse equivalent scrapes across agents ([#4245](https://github.com/context-dot-dev/context-typescript-sdk/issues/4245)) ([1fbd4ce](https://github.com/context-dot-dev/context-typescript-sdk/commit/1fbd4ce25b1342581faa4ea03b8b25457b3fbfad))

## [3.46.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.45.0...v3.46.0) (2026-12-22)


### Features

* **scrape:** return supported keyless formats on opt-in mixed requests ([40a00c9](https://github.com/context-dot-dev/context-typescript-sdk/commit/40a00c91d065f2a3f46670b1c69901759e449013))


### Bug Fixes

* **api:** keep keyless guidance additive for existing error clients ([40a00c9](https://github.com/context-dot-dev/context-typescript-sdk/commit/40a00c91d065f2a3f46670b1c69901759e449013))
* **keyless:** distinguish daily exhaustion from temporary 429s across the API and edge ([40a00c9](https://github.com/context-dot-dev/context-typescript-sdk/commit/40a00c91d065f2a3f46670b1c69901759e449013))

## [3.45.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.44.1...v3.45.0) (2026-12-22)


### Features

* **api:** allow browser actions, login profiles and prefetch on PAYG ([#4349](https://github.com/context-dot-dev/context-typescript-sdk/issues/4349)) ([ebfae09](https://github.com/context-dot-dev/context-typescript-sdk/commit/ebfae09118270e8ba6868625c81e7666deecd885))
* **api:** allow browser actions, login profiles and prefetch on PAYG ([#4349](https://github.com/context-dot-dev/context-typescript-sdk/issues/4349)) ([45a305e](https://github.com/context-dot-dev/context-typescript-sdk/commit/45a305edc8973d809ed9354e4c5daaeee99b8163))
* **batch:** add scraped_at to every batch result row ([#4388](https://github.com/context-dot-dev/context-typescript-sdk/issues/4388)) ([ebfae09](https://github.com/context-dot-dev/context-typescript-sdk/commit/ebfae09118270e8ba6868625c81e7666deecd885))


### Chores

* **crawler:** reconcile worker writes with shared Parquet rules ([ebfae09](https://github.com/context-dot-dev/context-typescript-sdk/commit/ebfae09118270e8ba6868625c81e7666deecd885))

## [3.44.1](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.44.0...v3.44.1) (2026-12-19)


### Documentation

* center README badges and reorder social links ([2faaa33](https://github.com/context-dot-dev/context-typescript-sdk/commit/2faaa339f5dfa9ee85cfafbfa747617486790d6a))
* fit all three README links on narrow mobile screens ([3b0a3ea](https://github.com/context-dot-dev/context-typescript-sdk/commit/3b0a3ea10209fbb236ff23ebb4e65243f8936f29))
* refresh README badges and add Context.dev and social links ([c9d442e](https://github.com/context-dot-dev/context-typescript-sdk/commit/c9d442e1eb2cf4a4cfd2d78f794c3e85a5156bf8))

## [3.44.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.43.1...v3.44.0) (2026-12-19)


### Features

* **batch:** publish S3 delivery and organization defaults in OpenAPI and SDKs ([#4265](https://github.com/context-dot-dev/context-typescript-sdk/issues/4265)) ([39e7cd1](https://github.com/context-dot-dev/context-typescript-sdk/commit/39e7cd19ebc579c8cd1656376a0a3c92a2e41e86))
* **scrape:** return every ad on amazon search pages with Amazon's ad, campaign and advertiser IDs ([#4246](https://github.com/context-dot-dev/context-typescript-sdk/issues/4246)) ([39e7cd1](https://github.com/context-dot-dev/context-typescript-sdk/commit/39e7cd19ebc579c8cd1656376a0a3c92a2e41e86))

## [3.43.1](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.43.0...v3.43.1) (2026-12-19)


### Chores

* license the Context.dev TypeScript SDK under MIT ([155fd92](https://github.com/context-dot-dev/context-typescript-sdk/commit/155fd9234472ecfadaa2d1ee021a353d8aadb018))


### Documentation

* add TypeScript examples for each API family in reference order ([55e244f](https://github.com/context-dot-dev/context-typescript-sdk/commit/55e244f80401eb7802540cd1b6d1718d9080c31c))
* direct security reports to security@context.dev ([3d71e23](https://github.com/context-dot-dev/context-typescript-sdk/commit/3d71e236a577b8e1918de9091376b9da1bf6f9e7))
* focus README on eight API examples and separate batch crawl from batch scrape ([12f2a44](https://github.com/context-dot-dev/context-typescript-sdk/commit/12f2a444981a38db03262a028ebcf554956ac920))
* introduce the SDK before installation and group examples under Usage ([0792e6e](https://github.com/context-dot-dev/context-typescript-sdk/commit/0792e6ee64becccaf7e660f97ab918338d78955c))
* remove standalone API examples and index entries ([f445218](https://github.com/context-dot-dev/context-typescript-sdk/commit/f44521805e7bb597845fcb6614d5a706fa2069aa))
* rewrite TypeScript README with keyless examples, scrape features, pricing, and response checks ([30791e9](https://github.com/context-dot-dev/context-typescript-sdk/commit/30791e91b1d58f3ec3247b6cddef36bd0c28b2e8))
* show ES module setup, Zod extraction and typed SDK responses ([3f443f7](https://github.com/context-dot-dev/context-typescript-sdk/commit/3f443f71887a09e7bed8208d8b621fa0a7c2e2fc))
* update the Context.dev TypeScript SDK README banner ([97d0ff2](https://github.com/context-dot-dev/context-typescript-sdk/commit/97d0ff282eb6654d9b1ae77063f42e2a4182ef4d))

## [3.43.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.42.1...v3.43.0) (2026-12-19)


### Features

* **api:** enable burst concurrency at signup and charge 2× for burst requests ([#4243](https://github.com/context-dot-dev/context-typescript-sdk/issues/4243)) ([f73cb78](https://github.com/context-dot-dev/context-typescript-sdk/commit/f73cb78400ea995eb6c83113d0c6a25762618de2))
* **scrape:** support amazon.ca, amazon.co.uk, and amazon.de on amazon-bestsellers ([#4170](https://github.com/context-dot-dev/context-typescript-sdk/issues/4170)) ([4889641](https://github.com/context-dot-dev/context-typescript-sdk/commit/488964177c95f0258628fce5b0346a9fdf278e82))
* **scrape:** support amazon.ca, amazon.co.uk, and amazon.de on amazon-pricing ([#4167](https://github.com/context-dot-dev/context-typescript-sdk/issues/4167)) ([4889641](https://github.com/context-dot-dev/context-typescript-sdk/commit/488964177c95f0258628fce5b0346a9fdf278e82))
* **scrape:** support amazon.ca, amazon.co.uk, and amazon.de on amazon-product ([#4161](https://github.com/context-dot-dev/context-typescript-sdk/issues/4161)) ([4889641](https://github.com/context-dot-dev/context-typescript-sdk/commit/488964177c95f0258628fce5b0346a9fdf278e82))
* **scrape:** support amazon.ca, amazon.co.uk, and amazon.de on amazon-reviews ([#4171](https://github.com/context-dot-dev/context-typescript-sdk/issues/4171)) ([4889641](https://github.com/context-dot-dev/context-typescript-sdk/commit/488964177c95f0258628fce5b0346a9fdf278e82))
* **scrape:** support amazon.ca, amazon.co.uk, and amazon.de on amazon-search ([#4160](https://github.com/context-dot-dev/context-typescript-sdk/issues/4160)) ([4889641](https://github.com/context-dot-dev/context-typescript-sdk/commit/488964177c95f0258628fce5b0346a9fdf278e82))
* **scrape:** support amazon.ca, amazon.co.uk, and amazon.de on amazon-seller ([#4172](https://github.com/context-dot-dev/context-typescript-sdk/issues/4172)) ([4889641](https://github.com/context-dot-dev/context-typescript-sdk/commit/488964177c95f0258628fce5b0346a9fdf278e82))


### Bug Fixes

* **reddit:** build reddit-user profiles without the about endpoint Reddit now refuses ([#4155](https://github.com/context-dot-dev/context-typescript-sdk/issues/4155)) ([4889641](https://github.com/context-dot-dev/context-typescript-sdk/commit/488964177c95f0258628fce5b0346a9fdf278e82))
* **scrape:** read google play apps missing from the requested storefront from another one ([#4156](https://github.com/context-dot-dev/context-typescript-sdk/issues/4156)) ([4889641](https://github.com/context-dot-dev/context-typescript-sdk/commit/488964177c95f0258628fce5b0346a9fdf278e82))
* **scrape:** return amazon search html, report ads from paid results, and rotate checkpointed sessions ([#4148](https://github.com/context-dot-dev/context-typescript-sdk/issues/4148)) ([4889641](https://github.com/context-dot-dev/context-typescript-sdk/commit/488964177c95f0258628fce5b0346a9fdf278e82))

## [3.42.1](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.42.0...v3.42.1) (2026-12-18)


### Bug Fixes

* **search:** improve quoted and OR queries, publication dates and company news ([#4190](https://github.com/context-dot-dev/context-typescript-sdk/issues/4190)) ([6ba0e20](https://github.com/context-dot-dev/context-typescript-sdk/commit/6ba0e204199323e997d12d91d987a100f818ae19))

## [3.42.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.41.1...v3.42.0) (2026-12-17)


### Features

* **news:** allow seven more publisher countries in search ([#4134](https://github.com/context-dot-dev/context-typescript-sdk/issues/4134)) ([189ac15](https://github.com/context-dot-dev/context-typescript-sdk/commit/189ac15e37f9c9124cc65a27e1be5d2276e1e27a))


### Chores

* **ml:** merge main and use shared TEI authentication for Modal ingestion ([189ac15](https://github.com/context-dot-dev/context-typescript-sdk/commit/189ac15e37f9c9124cc65a27e1be5d2276e1e27a))


### Refactors

* **scholar:** keep the ingestion deployment separate in the shared Modal script ([189ac15](https://github.com/context-dot-dev/context-typescript-sdk/commit/189ac15e37f9c9124cc65a27e1be5d2276e1e27a))

## [3.41.1](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.41.0...v3.41.1) (2026-12-17)


### Bug Fixes

* **scrape:** compare short Doxygen pages beside large menus ([#4126](https://github.com/context-dot-dev/context-typescript-sdk/issues/4126)) ([b6636e9](https://github.com/context-dot-dev/context-typescript-sdk/commit/b6636e9c40d8bdb6b210ef559cc8839c4d6334d4))

## [3.41.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.40.0...v3.41.0) (2026-12-17)


### Features

* **scrape:** add amazon-bestsellers parser for ranked category lists ([#4108](https://github.com/context-dot-dev/context-typescript-sdk/issues/4108)) ([f679a8a](https://github.com/context-dot-dev/context-typescript-sdk/commit/f679a8ab1074a36a51fa1aff3bc82ab1f80263f0))
* **scrape:** add amazon-pricing parser for every seller offer on a product ([#4087](https://github.com/context-dot-dev/context-typescript-sdk/issues/4087)) ([f679a8a](https://github.com/context-dot-dev/context-typescript-sdk/commit/f679a8ab1074a36a51fa1aff3bc82ab1f80263f0))
* **scrape:** add amazon-product parser with ZIP-localized delivery ([#4084](https://github.com/context-dot-dev/context-typescript-sdk/issues/4084)) ([f679a8a](https://github.com/context-dot-dev/context-typescript-sdk/commit/f679a8ab1074a36a51fa1aff3bc82ab1f80263f0))
* **scrape:** add amazon-reviews parser for rating histogram and review insights ([#4110](https://github.com/context-dot-dev/context-typescript-sdk/issues/4110)) ([f679a8a](https://github.com/context-dot-dev/context-typescript-sdk/commit/f679a8ab1074a36a51fa1aff3bc82ab1f80263f0))
* **scrape:** add amazon-search parser with ZIP targeting and full sponsored results ([#4083](https://github.com/context-dot-dev/context-typescript-sdk/issues/4083)) ([f679a8a](https://github.com/context-dot-dev/context-typescript-sdk/commit/f679a8ab1074a36a51fa1aff3bc82ab1f80263f0))
* **scrape:** add amazon-seller parser for seller profiles ([#4109](https://github.com/context-dot-dev/context-typescript-sdk/issues/4109)) ([f679a8a](https://github.com/context-dot-dev/context-typescript-sdk/commit/f679a8ab1074a36a51fa1aff3bc82ab1f80263f0))

## [3.40.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.39.0...v3.40.0) (2026-12-17)


### Features

* **brand:** return the site's favicon from POST /v1/brand ([#4088](https://github.com/context-dot-dev/context-typescript-sdk/issues/4088)) ([93a4dd9](https://github.com/context-dot-dev/context-typescript-sdk/commit/93a4dd92ff35290215187ce22a4e3e293343e5d6))


### Documentation

* **openapi:** rewrite public API descriptions for customers ([#4092](https://github.com/context-dot-dev/context-typescript-sdk/issues/4092)) ([6bc523d](https://github.com/context-dot-dev/context-typescript-sdk/commit/6bc523ded179441247b72799a3193a46c5bb61dc))

## [3.39.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.38.0...v3.39.0) (2026-12-16)


### Features

* **brand:** add POST /brand returning a brand with its styleguide ([#4038](https://github.com/context-dot-dev/context-typescript-sdk/issues/4038)) ([620e65d](https://github.com/context-dot-dev/context-typescript-sdk/commit/620e65d3cb9826533cac8c67e9ae4c3115eb3fe6))

## [3.38.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.37.1...v3.38.0) (2026-12-15)


### Features

* **search:** add POST /search for web, news, scholar, people and companies ([#4024](https://github.com/context-dot-dev/context-typescript-sdk/issues/4024)) ([9f0bf60](https://github.com/context-dot-dev/context-typescript-sdk/commit/9f0bf60914a6e602c7b371ba2fd4107d529b0d0f))

## [3.37.1](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.37.0...v3.37.1) (2026-12-15)


### Refactors

* **parse:** declare each parse format once and derive the extension, MIME and response-type tables from it ([#4007](https://github.com/context-dot-dev/context-typescript-sdk/issues/4007)) ([021b92a](https://github.com/context-dot-dev/context-typescript-sdk/commit/021b92afc5544c1f1ac271ec081db65ded3bec17))

## [3.37.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.36.1...v3.37.0) (2026-12-14)


### Features

* **web-urls:** serve a site's URL list from a shared cache with maxAgeMs ([#3965](https://github.com/context-dot-dev/context-typescript-sdk/issues/3965)) ([3784908](https://github.com/context-dot-dev/context-typescript-sdk/commit/37849086bd28defb9521ff28d11d7d31625827aa))

## [3.36.1](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.36.0...v3.36.1) (2026-12-13)


### Bug Fixes

* **news:** reject probable epoch-second date filters ([#3912](https://github.com/context-dot-dev/context-typescript-sdk/issues/3912)) ([c1fc446](https://github.com/context-dot-dev/context-typescript-sdk/commit/c1fc4468c80b3e501cb80bc212b591f4f5fe826d))


### Documentation

* **web-search:** clarify highlights use the search query ([#3925](https://github.com/context-dot-dev/context-typescript-sdk/issues/3925)) ([336e88b](https://github.com/context-dot-dev/context-typescript-sdk/commit/336e88b13f647caf578ce3590ca6a02ac65886ba))

## [3.36.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.35.0...v3.36.0) (2026-12-12)


### Features

* **scrape:** choose which checks decide whether a page changed ([#3891](https://github.com/context-dot-dev/context-typescript-sdk/issues/3891)) ([6b37392](https://github.com/context-dot-dev/context-typescript-sdk/commit/6b373927cde84689460e959dc743a20c7930cd6a))

## [3.35.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.34.0...v3.35.0) (2026-12-11)


### Features

* **scrape:** report whether a page changed since the last scrape ([#3867](https://github.com/context-dot-dev/context-typescript-sdk/issues/3867)) ([5e9d912](https://github.com/context-dot-dev/context-typescript-sdk/commit/5e9d912bc9bdae4adfdca78b5b2b49a2c38fa309))

## [3.34.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.33.0...v3.34.0) (2026-12-11)


### Features

* **scrape:** return background network responses matching URL patterns ([#3859](https://github.com/context-dot-dev/context-typescript-sdk/issues/3859)) ([703aa1f](https://github.com/context-dot-dev/context-typescript-sdk/commit/703aa1fa510a33f9e54af1e6b2d173e6e19d1c2a))

## [3.33.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.32.0...v3.33.0) (2026-12-11)


### Features

* **scrape:** report whether markdown was published by the site or converted from html ([#3819](https://github.com/context-dot-dev/context-typescript-sdk/issues/3819)) ([982c100](https://github.com/context-dot-dev/context-typescript-sdk/commit/982c10044a098cd5c37d0d7a270693b278eeaebc))

## [3.32.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.31.2...v3.32.0) (2026-12-09)


### Features

* **parse:** describe pdf charts, diagrams and pictures with a vision model on request ([#3806](https://github.com/context-dot-dev/context-typescript-sdk/issues/3806)) ([6fe263f](https://github.com/context-dot-dev/context-typescript-sdk/commit/6fe263ff326d8cb418c75bf759d07e5047e970c9))

## [3.31.2](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.31.1...v3.31.2) (2026-12-09)


### Bug Fixes

* **parse:** ocr pdf pages whose text layer is garbage and add forceOcr ([#3766](https://github.com/context-dot-dev/context-typescript-sdk/issues/3766)) ([d183665](https://github.com/context-dot-dev/context-typescript-sdk/commit/d1836651a6ebe1efa68296eb2644396d31856233))

## [3.31.1](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.31.0...v3.31.1) (2026-12-08)


### Bug Fixes

* **scrape:** fail and stop billing scrapes whose browser actions did not apply ([#3721](https://github.com/context-dot-dev/context-typescript-sdk/issues/3721)) ([997e6c5](https://github.com/context-dot-dev/context-typescript-sdk/commit/997e6c5273bd29025b385f3dd662fe82951ba671))

## [3.31.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.30.0...v3.31.0) (2026-12-07)


### Features

* agent-friendly keyless refusals, default scrape formats, optional auth in the spec ([#3529](https://github.com/context-dot-dev/context-typescript-sdk/issues/3529)) ([880df6e](https://github.com/context-dot-dev/context-typescript-sdk/commit/880df6e7a401706f623bf470c038074f67419273))
* **answers:** limit research to listed sources with controls ([#3252](https://github.com/context-dot-dev/context-typescript-sdk/issues/3252)) ([d11c76f](https://github.com/context-dot-dev/context-typescript-sdk/commit/d11c76fe34cba2d289ef7b3780a45931122ff527))
* **batch:** add follow, scrape and exclude crawl rules ([#3244](https://github.com/context-dot-dev/context-typescript-sdk/issues/3244)) ([b2bbb7b](https://github.com/context-dot-dev/context-typescript-sdk/commit/b2bbb7b06d021a9a60bcf6e6809bd3795adb3caa))
* **crawl:** say why a crawled page failed ([#3130](https://github.com/context-dot-dev/context-typescript-sdk/issues/3130)) ([5e62e44](https://github.com/context-dot-dev/context-typescript-sdk/commit/5e62e44d9331e01b2549237e39b5944cfe7c0600))
* **feedback:** add bad_brand feedback category ([#3136](https://github.com/context-dot-dev/context-typescript-sdk/issues/3136)) ([0bacf7d](https://github.com/context-dot-dev/context-typescript-sdk/commit/0bacf7d496e62b68adad1c0ae7e309a07490bf39))
* let the SDK clients run without an API key ([#3530](https://github.com/context-dot-dev/context-typescript-sdk/issues/3530)) ([a67a870](https://github.com/context-dot-dev/context-typescript-sdk/commit/a67a870e4238ccd21d1ec684c573b249bcede9a7))
* **monitors:** filter monitor credit usage by tag ([#3077](https://github.com/context-dot-dev/context-typescript-sdk/issues/3077)) ([d3e6b23](https://github.com/context-dot-dev/context-typescript-sdk/commit/d3e6b2355fca7bbb3dc21349f7c46512a3cfd2bd))
* **people:** add explicit filter search to people search ([#3354](https://github.com/context-dot-dev/context-typescript-sdk/issues/3354)) ([e3e4560](https://github.com/context-dot-dev/context-typescript-sdk/commit/e3e4560380518ab7d175075594e71019e2a76b27))
* **scholar:** add POST /scholar/search endpoint ([#2997](https://github.com/context-dot-dev/context-typescript-sdk/issues/2997)) ([2018a10](https://github.com/context-dot-dev/context-typescript-sdk/commit/2018a10d679eca4dd45c9453477772dff8c7f330))
* **scrape:** accept includeFrames auto and make it the default ([#3280](https://github.com/context-dot-dev/context-typescript-sdk/issues/3280)) ([d523561](https://github.com/context-dot-dev/context-typescript-sdk/commit/d5235611d80459dba04d1a02c452c40e7e13dbe6))
* **scrape:** accept the caller's own proxy as customProxy ([#3356](https://github.com/context-dot-dev/context-typescript-sdk/issues/3356)) ([c328bf7](https://github.com/context-dot-dev/context-typescript-sdk/commit/c328bf7e174573ed0c7eb3d22ad5ff6c6f58dace))
* **scrape:** add a car-rental-locations parser for avis and budget branches ([#3021](https://github.com/context-dot-dev/context-typescript-sdk/issues/3021)) ([99aa554](https://github.com/context-dot-dev/context-typescript-sdk/commit/99aa554c858c31eed27fe1cc5e9bd7c343f9a571))
* **scrape:** default /web/scrape and SDK timeouts to 2 minutes ([#3513](https://github.com/context-dot-dev/context-typescript-sdk/issues/3513)) ([7869617](https://github.com/context-dot-dev/context-typescript-sdk/commit/78696174a4ddd4852305894b233dd968bcbd4a3c))
* **scrape:** fetch through customProxy on map URLs, crawl and unified batches ([#3407](https://github.com/context-dot-dev/context-typescript-sdk/issues/3407)) ([9ea98c1](https://github.com/context-dot-dev/context-typescript-sdk/commit/9ea98c16f7b24eb9c0e4e3008d6076f0cb589811))
* **scrape:** include price and availability on product variants ([#3113](https://github.com/context-dot-dev/context-typescript-sdk/issues/3113)) ([5e62e44](https://github.com/context-dot-dev/context-typescript-sdk/commit/5e62e44d9331e01b2549237e39b5944cfe7c0600))
* **scrape:** return the URL a blocked scrape reached ([#3365](https://github.com/context-dot-dev/context-typescript-sdk/issues/3365)) ([f16d1c4](https://github.com/context-dot-dev/context-typescript-sdk/commit/f16d1c4a21c797cd5d0a55aaa0981fb1decbd027))


### Bug Fixes

* **access-policies:** tell callers to drop `policies` when the feature is off ([#3090](https://github.com/context-dot-dev/context-typescript-sdk/issues/3090)) ([d2c9e72](https://github.com/context-dot-dev/context-typescript-sdk/commit/d2c9e7277389f2ce52d8caa9e76f21d2d67349ec))
* **answers:** flag list items that came back unresearched and send incomplete answers back once ([#3145](https://github.com/context-dot-dev/context-typescript-sdk/issues/3145)) ([95d76ea](https://github.com/context-dot-dev/context-typescript-sdk/commit/95d76eafe995e5e146bc9384343c7c9d10d61db7))
* **batch:** list every batch and remove shouldIncludeUnified ([#3322](https://github.com/context-dot-dev/context-typescript-sdk/issues/3322)) ([60c2eba](https://github.com/context-dot-dev/context-typescript-sdk/commit/60c2ebaa8b9b737f7ca0e14b8ec11f0e97622d3e))
* **brand:** rename country_gl to country and CountryGL to LowercaseCountryCode ([#3326](https://github.com/context-dot-dev/context-typescript-sdk/issues/3326)) ([7f46090](https://github.com/context-dot-dev/context-typescript-sdk/commit/7f460905a9468744b326fa3fd0db44e30780399d))
* **google-maps:** search from the URL's country, merge two draws, and read the real primary category ([#3158](https://github.com/context-dot-dev/context-typescript-sdk/issues/3158)) ([431f5c1](https://github.com/context-dot-dev/context-typescript-sdk/commit/431f5c1e232df2a32bcd50e4649a163f83016f9a))
* **instagram:** stop reporting the embed's view count as a reel's plays ([#3638](https://github.com/context-dot-dev/context-typescript-sdk/issues/3638)) ([5731b81](https://github.com/context-dot-dev/context-typescript-sdk/commit/5731b81f3cd96ee9cf34749c622ba9eadeb2b713))
* **monitors:** report when an extract baseline's data was extracted as its captured_at ([#3617](https://github.com/context-dot-dev/context-typescript-sdk/issues/3617)) ([49ca0fe](https://github.com/context-dot-dev/context-typescript-sdk/commit/49ca0fec4460b76142cdf754be916c96eda2c5b9))
* **scrape:** read google play ratings from the storefront that offers the app ([#3084](https://github.com/context-dot-dev/context-typescript-sdk/issues/3084)) ([d3e6b23](https://github.com/context-dot-dev/context-typescript-sdk/commit/d3e6b2355fca7bbb3dc21349f7c46512a3cfd2bd))
* **scrape:** stop publishing parser-specific sort and limit defaults ([#3598](https://github.com/context-dot-dev/context-typescript-sdk/issues/3598)) ([e8a9344](https://github.com/context-dot-dev/context-typescript-sdk/commit/e8a93448fabc853720cdeff3c1fab774b513a64e))
* **web-search:** explain why a result's page content is missing ([#3074](https://github.com/context-dot-dev/context-typescript-sdk/issues/3074)) ([cc5db20](https://github.com/context-dot-dev/context-typescript-sdk/commit/cc5db20486dced6265b3f4dfd39919ae9e8c534a))


### Chores

* **scrape:** describe customProxy port, username and password ([#3375](https://github.com/context-dot-dev/context-typescript-sdk/issues/3375)) ([bc14fa7](https://github.com/context-dot-dev/context-typescript-sdk/commit/bc14fa7bd45bb8072c495947e7c9a901b4c97334))
* **scrape:** remove the car-rental parsers ([#3681](https://github.com/context-dot-dev/context-typescript-sdk/issues/3681)) ([cbde82d](https://github.com/context-dot-dev/context-typescript-sdk/commit/cbde82dd7a0cac57f6c3b9f09c8f20103804d499))


### Documentation

* **answers:** state the 2000-character task limit in its description ([#3137](https://github.com/context-dot-dev/context-typescript-sdk/issues/3137)) ([0bacf7d](https://github.com/context-dot-dev/context-typescript-sdk/commit/0bacf7d496e62b68adad1c0ae7e309a07490bf39))
* **openapi:** hide superseded inputs and document missing 403 and 402 responses ([#3323](https://github.com/context-dot-dev/context-typescript-sdk/issues/3323)) ([87a7f3e](https://github.com/context-dot-dev/context-typescript-sdk/commit/87a7f3e804d4f9be3d90e22f18e32885e9a37aef))
* **openapi:** rewrite public reference copy and normalize field order ([#3325](https://github.com/context-dot-dev/context-typescript-sdk/issues/3325)) ([03dd988](https://github.com/context-dot-dev/context-typescript-sdk/commit/03dd98875303db7ceff822398ff950071b6f5ab7))
* **scrape:** describe how many places a google-maps search returns ([#3603](https://github.com/context-dot-dev/context-typescript-sdk/issues/3603)) ([4afbfb0](https://github.com/context-dot-dev/context-typescript-sdk/commit/4afbfb05cf17866d1822690e9e652292bdc200b4))
* **scrape:** describe late scrape outputs as per-output REQUEST_TIMEOUT in a 200 ([#3080](https://github.com/context-dot-dev/context-typescript-sdk/issues/3080)) ([40b47bb](https://github.com/context-dot-dev/context-typescript-sdk/commit/40b47bbb74de3e888f632e3d37e5293c9da23378))
* **scrape:** say instagram-profile business fields are null signed out ([#3640](https://github.com/context-dot-dev/context-typescript-sdk/issues/3640)) ([0320f70](https://github.com/context-dot-dev/context-typescript-sdk/commit/0320f7020abce1a99cc5fac1937581afb40c17ab))
* **scrape:** stop promising tiktok-feed search URLs and exact video counts ([#3633](https://github.com/context-dot-dev/context-typescript-sdk/issues/3633)) ([074c610](https://github.com/context-dot-dev/context-typescript-sdk/commit/074c610fac60098909264b84baede13bb8de3f2a))

## [3.30.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.29.0...v3.30.0) (2026-11-17)


### Features

* **billing:** report plan facts in usage and limit errors ([#2897](https://github.com/context-dot-dev/context-typescript-sdk/issues/2897)) ([16a84a8](https://github.com/context-dot-dev/context-typescript-sdk/commit/16a84a80ac73485be395ced4b7c7c5ed585e53a2))


### Chores

* run release-please centrally from brand-dev-server ([79ed995](https://github.com/context-dot-dev/context-typescript-sdk/commit/79ed995ce1e37170c302bdd927f27dd4a0793ab5))


### Documentation

* **scrape:** mention transcripts on the Markdown format ([#2903](https://github.com/context-dot-dev/context-typescript-sdk/issues/2903)) ([16a84a8](https://github.com/context-dot-dev/context-typescript-sdk/commit/16a84a80ac73485be395ced4b7c7c5ed585e53a2))

## [3.29.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.28.0...v3.29.0) (2026-11-12)


### Features

* **zdr:** accept zero data retention on people search and company search ([#2852](https://github.com/context-dot-dev/context-typescript-sdk/issues/2852)) ([26775ce](https://github.com/context-dot-dev/context-typescript-sdk/commit/26775ce98bcecbea0824548f6665012dd750a539))

## [3.28.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.27.0...v3.28.0) (2026-11-09)


### Features

* **parse:** support WARC archives in parsing and scraping ([#2761](https://github.com/context-dot-dev/context-typescript-sdk/issues/2761)) ([0c7797d](https://github.com/context-dot-dev/context-typescript-sdk/commit/0c7797dc97ee6374404f5e60e2cf26b2a39fa98f))

## [3.27.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.26.0...v3.27.0) (2026-11-09)


### Features

* **batches:** let sitemap crawls choose which paths count as non-pages ([#2796](https://github.com/context-dot-dev/context-typescript-sdk/issues/2796)) ([5e89196](https://github.com/context-dot-dev/context-typescript-sdk/commit/5e89196bfdddcddf3e88d646495b7ed0457aa356))

## [3.26.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.25.0...v3.26.0) (2026-11-08)


### Features

* **batch:** raise batch submissions to 2,500 per minute per organization ([#2734](https://github.com/context-dot-dev/context-typescript-sdk/issues/2734)) ([2bbef8a](https://github.com/context-dot-dev/context-typescript-sdk/commit/2bbef8a6784dfd2b7847c20aeba8ecca0e41c1ff))

## [3.25.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.24.1...v3.25.0) (2026-11-07)


### Features

* **batch:** accept lightweight submissions and queue pending work ([#2683](https://github.com/context-dot-dev/context-typescript-sdk/issues/2683)) ([14f386b](https://github.com/context-dot-dev/context-typescript-sdk/commit/14f386b89dff3f0ed647c2a0a912c66434b68111))

## [3.24.1](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.24.0...v3.24.1) (2026-11-05)


### Documentation

* **logs:** say that a request log appears a few seconds after the request ([#2564](https://github.com/context-dot-dev/context-typescript-sdk/issues/2564)) ([d28f0e9](https://github.com/context-dot-dev/context-typescript-sdk/commit/d28f0e97c76160ff12608ab796dc716e26c96dcf))

## [3.24.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.23.1...v3.24.0) (2026-11-05)


### Features

* **scrape:** add Tripadvisor reviews parser ([#2508](https://github.com/context-dot-dev/context-typescript-sdk/issues/2508)) ([191a060](https://github.com/context-dot-dev/context-typescript-sdk/commit/191a060897c65270acf9b9421ef3b6516c54ddcc))

## [3.23.1](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.23.0...v3.23.1) (2026-11-04)


### Refactors

* **fonts:** share font link schemas and inferred types ([d1525f3](https://github.com/context-dot-dev/context-typescript-sdk/commit/d1525f393fd8370fce4c1b820bf52c1609920650))

## [3.23.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.22.0...v3.23.0) (2026-11-02)


### Features

* **scrape:** read framework-embedded page data in the json format ([#2405](https://github.com/context-dot-dev/context-typescript-sdk/issues/2405)) ([d1c58dc](https://github.com/context-dot-dev/context-typescript-sdk/commit/d1c58dc46af12cc8a3926620a935a2531e4df031))

## [3.22.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.21.0...v3.22.0) (2026-11-01)


### Features

* **scrape:** return Yelp reviewer id and profile url in yelp-reviews ([#2402](https://github.com/context-dot-dev/context-typescript-sdk/issues/2402)) ([3f07f7e](https://github.com/context-dot-dev/context-typescript-sdk/commit/3f07f7e8b2f6be34d5f45dddf75e067e77f131ec))

## [3.21.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.20.0...v3.21.0) (2026-10-31)


### Features

* **scrape:** add reddit-post prebuilt parser with full comment trees ([#2217](https://github.com/context-dot-dev/context-typescript-sdk/issues/2217)) ([733e0c9](https://github.com/context-dot-dev/context-typescript-sdk/commit/733e0c9a361a1dc19838bc8ed5f89f2e6e298416))

## [3.20.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.19.1...v3.20.0) (2026-10-30)


### Features

* **scrape:** add Yelp reviews parser ([2ab8370](https://github.com/context-dot-dev/context-typescript-sdk/commit/2ab837017c196f99d336715e33a4acfc2a40cd24))
* **scrape:** add Yelp search parser ([186069c](https://github.com/context-dot-dev/context-typescript-sdk/commit/186069c8b338250ace47c8106bda051f02df73b6))

## [3.19.1](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.19.0...v3.19.1) (2026-10-29)


### Bug Fixes

* **scrape:** derive the /web/scrape request spec from its zod schema ([#2044](https://github.com/context-dot-dev/context-typescript-sdk/issues/2044)) ([211f581](https://github.com/context-dot-dev/context-typescript-sdk/commit/211f581508298cc4a21299f565c490aabeeed532))

## [3.19.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.18.0...v3.19.0) (2026-10-28)


### Features

* **access-policies:** limit which websites API requests can reach ([#2213](https://github.com/context-dot-dev/context-typescript-sdk/issues/2213)) ([2e7cbf7](https://github.com/context-dot-dev/context-typescript-sdk/commit/2e7cbf721079a86aaf706bca719f74ae26191ac4))
* **access-policies:** limit which websites API requests can reach ([#2213](https://github.com/context-dot-dev/context-typescript-sdk/issues/2213)) ([ff77d90](https://github.com/context-dot-dev/context-typescript-sdk/commit/ff77d900714bdbbfc8f4db32f07bc81421b25ac7))
* **access-policies:** limit which websites API requests can reach ([#2213](https://github.com/context-dot-dev/context-typescript-sdk/issues/2213)) ([4a96b45](https://github.com/context-dot-dev/context-typescript-sdk/commit/4a96b45d64fbd0b9278205772e170ef81b49fb51))
* **access-policies:** limit which websites API requests can reach ([#2213](https://github.com/context-dot-dev/context-typescript-sdk/issues/2213)) ([93ccc89](https://github.com/context-dot-dev/context-typescript-sdk/commit/93ccc892b4758e3ac4b2ad0954738f075d362655))
* **access-policies:** limit which websites API requests can reach ([#2213](https://github.com/context-dot-dev/context-typescript-sdk/issues/2213)) ([e96b8e6](https://github.com/context-dot-dev/context-typescript-sdk/commit/e96b8e6833971894877b28e03e04486cedfa8a7c))
* **brand:** support log-free brand and styleguide requests ([#2231](https://github.com/context-dot-dev/context-typescript-sdk/issues/2231)) ([2e7cbf7](https://github.com/context-dot-dev/context-typescript-sdk/commit/2e7cbf721079a86aaf706bca719f74ae26191ac4))
* **brand:** support log-free brand and styleguide requests ([#2231](https://github.com/context-dot-dev/context-typescript-sdk/issues/2231)) ([ff77d90](https://github.com/context-dot-dev/context-typescript-sdk/commit/ff77d900714bdbbfc8f4db32f07bc81421b25ac7))
* **brand:** support log-free brand and styleguide requests ([#2231](https://github.com/context-dot-dev/context-typescript-sdk/issues/2231)) ([4a96b45](https://github.com/context-dot-dev/context-typescript-sdk/commit/4a96b45d64fbd0b9278205772e170ef81b49fb51))
* **brand:** support log-free brand and styleguide requests ([#2231](https://github.com/context-dot-dev/context-typescript-sdk/issues/2231)) ([93ccc89](https://github.com/context-dot-dev/context-typescript-sdk/commit/93ccc892b4758e3ac4b2ad0954738f075d362655))
* **monitors:** add search target to watch the web for new developments ([#2215](https://github.com/context-dot-dev/context-typescript-sdk/issues/2215)) ([2e7cbf7](https://github.com/context-dot-dev/context-typescript-sdk/commit/2e7cbf721079a86aaf706bca719f74ae26191ac4))
* **monitors:** add search target to watch the web for new developments ([#2215](https://github.com/context-dot-dev/context-typescript-sdk/issues/2215)) ([ff77d90](https://github.com/context-dot-dev/context-typescript-sdk/commit/ff77d900714bdbbfc8f4db32f07bc81421b25ac7))


### Bug Fixes

* **brand:** keep metadata-only usage logs for ZDR brand requests ([#2234](https://github.com/context-dot-dev/context-typescript-sdk/issues/2234)) ([2e7cbf7](https://github.com/context-dot-dev/context-typescript-sdk/commit/2e7cbf721079a86aaf706bca719f74ae26191ac4))
* **brand:** keep metadata-only usage logs for ZDR brand requests ([#2234](https://github.com/context-dot-dev/context-typescript-sdk/issues/2234)) ([ff77d90](https://github.com/context-dot-dev/context-typescript-sdk/commit/ff77d900714bdbbfc8f4db32f07bc81421b25ac7))
* **brand:** keep metadata-only usage logs for ZDR brand requests ([#2234](https://github.com/context-dot-dev/context-typescript-sdk/issues/2234)) ([4a96b45](https://github.com/context-dot-dev/context-typescript-sdk/commit/4a96b45d64fbd0b9278205772e170ef81b49fb51))
* **openapi:** keep legacy batch inputs in the spec as deprecated ([#2225](https://github.com/context-dot-dev/context-typescript-sdk/issues/2225)) ([2e7cbf7](https://github.com/context-dot-dev/context-typescript-sdk/commit/2e7cbf721079a86aaf706bca719f74ae26191ac4))
* **openapi:** keep legacy batch inputs in the spec as deprecated ([#2225](https://github.com/context-dot-dev/context-typescript-sdk/issues/2225)) ([ff77d90](https://github.com/context-dot-dev/context-typescript-sdk/commit/ff77d900714bdbbfc8f4db32f07bc81421b25ac7))
* **openapi:** keep legacy batch inputs in the spec as deprecated ([#2225](https://github.com/context-dot-dev/context-typescript-sdk/issues/2225)) ([4a96b45](https://github.com/context-dot-dev/context-typescript-sdk/commit/4a96b45d64fbd0b9278205772e170ef81b49fb51))
* **openapi:** keep legacy batch inputs in the spec as deprecated ([#2225](https://github.com/context-dot-dev/context-typescript-sdk/issues/2225)) ([93ccc89](https://github.com/context-dot-dev/context-typescript-sdk/commit/93ccc892b4758e3ac4b2ad0954738f075d362655))
* **openapi:** keep legacy batch inputs in the spec as deprecated ([#2225](https://github.com/context-dot-dev/context-typescript-sdk/issues/2225)) ([e96b8e6](https://github.com/context-dot-dev/context-typescript-sdk/commit/e96b8e6833971894877b28e03e04486cedfa8a7c))
* **openapi:** keep legacy batch inputs in the spec as deprecated ([#2225](https://github.com/context-dot-dev/context-typescript-sdk/issues/2225)) ([1bd3e5c](https://github.com/context-dot-dev/context-typescript-sdk/commit/1bd3e5ca3bebc1a079701c5b8c322a62b6361127))
* **scrape:** restore Instagram profile posts from public pages ([#2233](https://github.com/context-dot-dev/context-typescript-sdk/issues/2233)) ([2e7cbf7](https://github.com/context-dot-dev/context-typescript-sdk/commit/2e7cbf721079a86aaf706bca719f74ae26191ac4))

## [3.18.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.17.1...v3.18.0) (2026-10-27)


### Features

* **parse:** mark PDF page numbers inline in Markdown with includeNumberedPages ([#2110](https://github.com/context-dot-dev/context-typescript-sdk/issues/2110)) ([eb1e97f](https://github.com/context-dot-dev/context-typescript-sdk/commit/eb1e97f29ca78b86611f808632e264cac59c0e53))


### Bug Fixes

* **people:** split ultra people ranking on its strongest phrase signals ([#2209](https://github.com/context-dot-dev/context-typescript-sdk/issues/2209)) ([6a36584](https://github.com/context-dot-dev/context-typescript-sdk/commit/6a3658407f1b0c9f4a4cdf520f305d9149b01d1d))

## [3.17.1](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.17.0...v3.17.1) (2026-10-27)


### Documentation

* **people:** note that complex ultra people searches can take up to 60 seconds ([#2206](https://github.com/context-dot-dev/context-typescript-sdk/issues/2206)) ([3b35d9a](https://github.com/context-dot-dev/context-typescript-sdk/commit/3b35d9a754e095d206804bcf0bfe3cb97dffd81a))

## [3.17.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.16.0...v3.17.0) (2026-10-27)


### Features

* **people:** add ultra mode to people search ([#2149](https://github.com/context-dot-dev/context-typescript-sdk/issues/2149)) ([cca0757](https://github.com/context-dot-dev/context-typescript-sdk/commit/cca07576fc137e45bf0ccfd638479dcb4f251cb4))

## [3.16.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.15.0...v3.16.0) (2026-10-27)


### Features

* **api:** serve a public OpenAPI spec and generate the SDKs from it ([#2075](https://github.com/context-dot-dev/context-typescript-sdk/issues/2075)) ([87349d2](https://github.com/context-dot-dev/context-typescript-sdk/commit/87349d2037f4973e4b2b4579c5c3b83daa1ebb5a))

## [3.15.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.14.1...v3.15.0) (2026-10-23)


### Features

* **people:** publish people search in the API specification ([#2094](https://github.com/context-dot-dev/context-typescript-sdk/issues/2094)) ([0228537](https://github.com/context-dot-dev/context-typescript-sdk/commit/02285374860c2548591d3fe0abd76c2033671aca))

## [3.14.1](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.14.0...v3.14.1) (2026-10-21)


### Documentation

* **openapi:** unify regex wording and shorten sourcePreference descriptions ([#2051](https://github.com/context-dot-dev/context-typescript-sdk/issues/2051)) ([28f76b7](https://github.com/context-dot-dev/context-typescript-sdk/commit/28f76b70ff490c29e44c80ce078cd026f0256998))

## [3.14.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.13.0...v3.14.0) (2026-10-21)


### Features

* **scrape:** add sourcePreference to choose between HTML conversion and published Markdown ([#2010](https://github.com/context-dot-dev/context-typescript-sdk/issues/2010)) ([d2084ac](https://github.com/context-dot-dev/context-typescript-sdk/commit/d2084ac777f950c1b3b92c7bc6a17d012759425a))

## [3.13.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.12.3...v3.13.0) (2026-10-21)


### Features

* **batch:** follow only chosen languages in start_url crawls ([#2003](https://github.com/context-dot-dev/context-typescript-sdk/issues/2003)) ([86dfa4d](https://github.com/context-dot-dev/context-typescript-sdk/commit/86dfa4d3ca8490c221f380de480f400a987f1b4c))

## [3.12.3](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.12.2...v3.12.3) (2026-10-21)


### Bug Fixes

* **openapi:** document request_id and key_metadata on every response in one place ([#2042](https://github.com/context-dot-dev/context-typescript-sdk/issues/2042)) ([867de4d](https://github.com/context-dot-dev/context-typescript-sdk/commit/867de4d4e66c5bbe8e7be5ba28537bd42e5a1518))

## [3.12.2](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.12.1...v3.12.2) (2026-10-21)


### Bug Fixes

* **answers:** document request_id in the /web/answers response ([#2040](https://github.com/context-dot-dev/context-typescript-sdk/issues/2040)) ([3181430](https://github.com/context-dot-dev/context-typescript-sdk/commit/31814309db43f2f76876a13cb46823a247663ff0))

## [3.12.1](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.12.0...v3.12.1) (2026-10-21)


### Bug Fixes

* **news:** return extended descriptions for index search ([#2019](https://github.com/context-dot-dev/context-typescript-sdk/issues/2019)) ([99f1f90](https://github.com/context-dot-dev/context-typescript-sdk/commit/99f1f90fd28d2e9b6c39efd7a2c9024f37206bb0))

## [3.12.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.11.0...v3.12.0) (2026-10-19)


### Features

* **crawl:** add exclude URL regex to crawl and sitemap endpoints ([#1982](https://github.com/context-dot-dev/context-typescript-sdk/issues/1982)) ([892d6fb](https://github.com/context-dot-dev/context-typescript-sdk/commit/892d6fb350603d4e620c07daef9cd5442f279a94))

## [3.11.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.10.0...v3.11.0) (2026-10-19)


### Features

* **news:** add natural-language search to POST /news/search ([#1975](https://github.com/context-dot-dev/context-typescript-sdk/issues/1975)) ([d2afbbe](https://github.com/context-dot-dev/context-typescript-sdk/commit/d2afbbee526024e7e5b497474dbcccd0a668c4a3))

## [3.10.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.9.0...v3.10.0) (2026-10-18)


### Features

* **scrape:** add TikTok profile and video prebuilt parsers ([#1956](https://github.com/context-dot-dev/context-typescript-sdk/issues/1956)) ([2b7a922](https://github.com/context-dot-dev/context-typescript-sdk/commit/2b7a9223088c1aa018205300fa489d4877dd981b))

## [3.9.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.8.0...v3.9.0) (2026-10-18)


### Features

* **people:** allow enrichment on free plans ([#1961](https://github.com/context-dot-dev/context-typescript-sdk/issues/1961)) ([355cd7d](https://github.com/context-dot-dev/context-typescript-sdk/commit/355cd7dc5b406402127c657a81d799ff9915f8e4))

## [3.8.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.7.0...v3.8.0) (2026-10-17)


### Features

* **brand:** add search metadata and country and language filters ([#1945](https://github.com/context-dot-dev/context-typescript-sdk/issues/1945)) ([8782f4e](https://github.com/context-dot-dev/context-typescript-sdk/commit/8782f4e71a5f391b1f414fcf587d41219b26a746))
* **scrape:** add g2-reviews prebuilt parser ([#1933](https://github.com/context-dot-dev/context-typescript-sdk/issues/1933)) ([8d2fa9e](https://github.com/context-dot-dev/context-typescript-sdk/commit/8d2fa9efc4d8925f09c51194f305e32818f0ca3e))
* **scrape:** add google-maps-reviews prebuilt parser with oldest-first sort ([#1928](https://github.com/context-dot-dev/context-typescript-sdk/issues/1928)) ([30315d0](https://github.com/context-dot-dev/context-typescript-sdk/commit/30315d037ab9024b2efea6e9b8d3337da8afcb03))
* **scrape:** add Instagram profile, post, and feed prebuilt parsers ([#1905](https://github.com/context-dot-dev/context-typescript-sdk/issues/1905)) ([ae45c50](https://github.com/context-dot-dev/context-typescript-sdk/commit/ae45c503c70bc4903562e7324acc4c76554e7a7f))
* **search:** add languages filter to web search ([#1833](https://github.com/context-dot-dev/context-typescript-sdk/issues/1833)) ([e07f6c3](https://github.com/context-dot-dev/context-typescript-sdk/commit/e07f6c3c09327a969ca5641cb1eca1cc8cfbaa64))

## [3.7.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.6.0...v3.7.0) (2026-10-16)


### Features

* **batch:** support Scrape Anything batches up to 100k URLs ([#1883](https://github.com/context-dot-dev/context-typescript-sdk/issues/1883)) ([c447e68](https://github.com/context-dot-dev/context-typescript-sdk/commit/c447e68b5d39b322d2c159a46938cce67e4c8a16))
* **scrape:** add App Store app and reviews prebuilt parsers ([#1859](https://github.com/context-dot-dev/context-typescript-sdk/issues/1859)) ([9ea0075](https://github.com/context-dot-dev/context-typescript-sdk/commit/9ea0075732b70dcc403ae6479cd453835471d369))
* **scrape:** add emails prebuilt parser ([#1862](https://github.com/context-dot-dev/context-typescript-sdk/issues/1862)) ([9ea0075](https://github.com/context-dot-dev/context-typescript-sdk/commit/9ea0075732b70dcc403ae6479cd453835471d369))
* **scrape:** add Google Play app and reviews prebuilt parsers ([#1857](https://github.com/context-dot-dev/context-typescript-sdk/issues/1857)) ([9ea0075](https://github.com/context-dot-dev/context-typescript-sdk/commit/9ea0075732b70dcc403ae6479cd453835471d369))
* **scrape:** add links prebuilt parser ([#1865](https://github.com/context-dot-dev/context-typescript-sdk/issues/1865)) ([9ea0075](https://github.com/context-dot-dev/context-typescript-sdk/commit/9ea0075732b70dcc403ae6479cd453835471d369))
* **scrape:** add phone-numbers prebuilt parser ([#1863](https://github.com/context-dot-dev/context-typescript-sdk/issues/1863)) ([9ea0075](https://github.com/context-dot-dev/context-typescript-sdk/commit/9ea0075732b70dcc403ae6479cd453835471d369))
* **scrape:** list browser profiles and label them with descriptions ([#1914](https://github.com/context-dot-dev/context-typescript-sdk/issues/1914)) ([9cc6cfc](https://github.com/context-dot-dev/context-typescript-sdk/commit/9cc6cfceebd5ec12c4ee6dccceb2628a8574625a))
* **search:** allow requesting a single result ([#1880](https://github.com/context-dot-dev/context-typescript-sdk/issues/1880)) ([06afee3](https://github.com/context-dot-dev/context-typescript-sdk/commit/06afee30979ed4ce08b6e2eb9062a06d916296c9))
* **search:** order company search results by headcount, traffic, funding or founding year ([#1916](https://github.com/context-dot-dev/context-typescript-sdk/issues/1916)) ([9cc6cfc](https://github.com/context-dot-dev/context-typescript-sdk/commit/9cc6cfceebd5ec12c4ee6dccceb2628a8574625a))

## [3.6.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.5.0...v3.6.0) (2026-10-14)


### Features

* **scrape:** add login profiles for authenticated scraping ([#1617](https://github.com/context-dot-dev/context-typescript-sdk/issues/1617)) ([af15286](https://github.com/context-dot-dev/context-typescript-sdk/commit/af15286afa9d946c6e27fc9075f685bfc57d70c2))
* **scrape:** add prebuilt Google Maps parsing ([#1824](https://github.com/context-dot-dev/context-typescript-sdk/issues/1824)) ([f591111](https://github.com/context-dot-dev/context-typescript-sdk/commit/f591111493f9434d35df95249466aaf6bf8f001b))
* **web-search:** charge markdown per delivered page ([#1729](https://github.com/context-dot-dev/context-typescript-sdk/issues/1729)) ([7969bc9](https://github.com/context-dot-dev/context-typescript-sdk/commit/7969bc95e11a7e77645b7ad3af097c406f9a7e12))


### Documentation

* demonstrate scraping formats throughout README ([e9b2400](https://github.com/context-dot-dev/context-typescript-sdk/commit/e9b2400177404d9ff436ab86c75135d29c046568))
* format capability table ([dadbc3a](https://github.com/context-dot-dev/context-typescript-sdk/commit/dadbc3a86d3e4edbafb725a2b56191c23871d096))
* lead README with Context.dev capabilities ([ea754f3](https://github.com/context-dot-dev/context-typescript-sdk/commit/ea754f3369c731dd8ba95d89ba065efa798dc27e))
* reconcile custom scraping README with generated examples ([085efb2](https://github.com/context-dot-dev/context-typescript-sdk/commit/085efb2b0b7501f2cf3cc176e4de2e621a46474b))
* remove Stainless README attribution ([2628c22](https://github.com/context-dot-dev/context-typescript-sdk/commit/2628c22cdc48e011546ba0e0ef45d2e3f7fe8b53))

## [3.5.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.4.0...v3.5.0) (2026-10-07)


### Features

* **batches:** keep batch result files for 180 days ([#1638](https://github.com/context-dot-dev/context-typescript-sdk/issues/1638)) ([39fc762](https://github.com/context-dot-dev/context-typescript-sdk/commit/39fc762e0effa24906a76643429273e975eff203))
* **news:** add Google News sitemap feeds for 52 sites from the NEEDLE 4-star gaps ([#1612](https://github.com/context-dot-dev/context-typescript-sdk/issues/1612)) ([e3ff127](https://github.com/context-dot-dev/context-typescript-sdk/commit/e3ff1272921ff10db0326beae6c2f94582efc04c))
* **search:** /web/search - for news results extend description with matching passages from article. ([435424d](https://github.com/context-dot-dev/context-typescript-sdk/commit/435424d48a7bb8900febd3146e25a2bd453d2272))


### Bug Fixes

* **answers:** keep page links for the agent and only cite URLs it actually saw ([#1571](https://github.com/context-dot-dev/context-typescript-sdk/issues/1571)) ([da733ee](https://github.com/context-dot-dev/context-typescript-sdk/commit/da733eed4a52641246d71a24308c8b72094e9a4c))
* **scrape:** keep the relevant sections of long pages for JSON extraction ([#1582](https://github.com/context-dot-dev/context-typescript-sdk/issues/1582)) ([8891890](https://github.com/context-dot-dev/context-typescript-sdk/commit/8891890369c39d18404d2859a6c181ed14d185bb))
* **search:** shorter default page-read budget and blocked-page codes for search results ([#1573](https://github.com/context-dot-dev/context-typescript-sdk/issues/1573)) ([429afc2](https://github.com/context-dot-dev/context-typescript-sdk/commit/429afc288ed925f75a5b18a9204a47df0c65f869))

## [3.4.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.3.0...v3.4.0) (2026-09-30)


### Features

* **logs:** serve request logs at /org/logs ([#1442](https://github.com/context-dot-dev/context-typescript-sdk/issues/1442)) ([f9b8c6d](https://github.com/context-dot-dev/context-typescript-sdk/commit/f9b8c6db3acad05121e5445207b05af08c69dfd7))
* **scrape:** accept documents up to 50 MB ([#1436](https://github.com/context-dot-dev/context-typescript-sdk/issues/1436)) ([91e8d5e](https://github.com/context-dot-dev/context-typescript-sdk/commit/91e8d5e529c51b2b66554d877f756acf833a6366))
* **scrape:** add productParams.dedupeImages, always run product AI fallback ([#1423](https://github.com/context-dot-dev/context-typescript-sdk/issues/1423)) ([889ef20](https://github.com/context-dot-dev/context-typescript-sdk/commit/889ef2055c8ba9e7f956990fe5a9237e2993af82))
* **scrape:** default POST /web/scrape deadline to 90s ([#1428](https://github.com/context-dot-dev/context-typescript-sdk/issues/1428)) ([bc3912b](https://github.com/context-dot-dev/context-typescript-sdk/commit/bc3912b90e614a3889f8cd0449d6501bbed5c28e))


### Bug Fixes

* **api:** derive OpenAPI request docs from runtime Zod schemas ([#1421](https://github.com/context-dot-dev/context-typescript-sdk/issues/1421)) ([7020c30](https://github.com/context-dot-dev/context-typescript-sdk/commit/7020c30b863e8b5ecdb669a763ecf378172ff674))

## [3.3.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.2.0...v3.3.0) (2026-09-29)


### Features

* **answers:** route people and company research with faster answers ([#1336](https://github.com/context-dot-dev/context-typescript-sdk/issues/1336)) ([8c27f11](https://github.com/context-dot-dev/context-typescript-sdk/commit/8c27f11e9869c560e48733e7eea567bcaac4f68b))
* **api:** explain failed scrape outputs and fix agent-reported bugs ([#1360](https://github.com/context-dot-dev/context-typescript-sdk/issues/1360)) ([b552101](https://github.com/context-dot-dev/context-typescript-sdk/commit/b552101be2e060deff5ab065ec7dc557bf439f18))
* **monitors:** support browser actions on page monitors ([#1365](https://github.com/context-dot-dev/context-typescript-sdk/issues/1365)) ([9c4d8c6](https://github.com/context-dot-dev/context-typescript-sdk/commit/9c4d8c6a032ab485a2dacb8e596641e69b910dad))
* **scrape:** default cache age to three days and allow one year ([#1339](https://github.com/context-dot-dev/context-typescript-sdk/issues/1339)) ([56cf963](https://github.com/context-dot-dev/context-typescript-sdk/commit/56cf963833d23e8e663cea0cb241007b4f4e99f2))
* **search:** add highlights to web search and bill page reads per 10 results ([#1387](https://github.com/context-dot-dev/context-typescript-sdk/issues/1387)) ([9a4d3cf](https://github.com/context-dot-dev/context-typescript-sdk/commit/9a4d3cfbd20e9181b84b5b60079cc232f0b94ae0))
* **web-search:** extend page cache defaults ([#1408](https://github.com/context-dot-dev/context-typescript-sdk/issues/1408)) ([47f5a8e](https://github.com/context-dot-dev/context-typescript-sdk/commit/47f5a8e7dda03ff3d4507d3e45030d2e05ec3a69))


### Bug Fixes

* **api:** document search domain limits and clarify scrape parameter errors ([#1388](https://github.com/context-dot-dev/context-typescript-sdk/issues/1388)) ([d5f9ce1](https://github.com/context-dot-dev/context-typescript-sdk/commit/d5f9ce1b09edf45122372dfcbd1cebaa6108b90e))
* **scrape:** resolve extracted URLs from source references ([#1333](https://github.com/context-dot-dev/context-typescript-sdk/issues/1333)) ([51b131b](https://github.com/context-dot-dev/context-typescript-sdk/commit/51b131b2c12a8903abeca139a66c070c64040304))


### Documentation

* **openapi:** complete concise API reference metadata ([#1329](https://github.com/context-dot-dev/context-typescript-sdk/issues/1329)) ([790d1f4](https://github.com/context-dot-dev/context-typescript-sdk/commit/790d1f42e0cd523501a3e7d038be664c64929765))
* **scrape:** rename endpoint to Scrape Anything ([#1341](https://github.com/context-dot-dev/context-typescript-sdk/issues/1341)) ([84ace2a](https://github.com/context-dot-dev/context-typescript-sdk/commit/84ace2adbccb99145ab5930a3cca20aa6b71eeb7))

## [3.2.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.1.0...v3.2.0) (2026-09-27)


### Features

* **feedback:** add agent feedback endpoint ([#1322](https://github.com/context-dot-dev/context-typescript-sdk/issues/1322)) ([ccf8f08](https://github.com/context-dot-dev/context-typescript-sdk/commit/ccf8f08cec4db47eea9b49e3623fd375377f5b75))
* **highlights:** preserve Markdown structure in scrape excerpts ([#1236](https://github.com/context-dot-dev/context-typescript-sdk/issues/1236)) ([503abec](https://github.com/context-dot-dev/context-typescript-sdk/commit/503abec171290eaab2c4fa97bfacffd28d4e70f3))
* **scrape:** enable highlights with zero data retention ([#1246](https://github.com/context-dot-dev/context-typescript-sdk/issues/1246)) ([abfa08c](https://github.com/context-dot-dev/context-typescript-sdk/commit/abfa08c189f56daa91f53fd53fbf1b29ad58322d))


### Bug Fixes

* **openapi:** document exclusive news filters ([#1265](https://github.com/context-dot-dev/context-typescript-sdk/issues/1265)) ([b3b4267](https://github.com/context-dot-dev/context-typescript-sdk/commit/b3b4267a2b4452dc71546243888dc1333e30ef19))
* **scrape:** only flag partial success when a requested format succeeds ([#1325](https://github.com/context-dot-dev/context-typescript-sdk/issues/1325)) ([b6d8483](https://github.com/context-dot-dev/context-typescript-sdk/commit/b6d848326f79ce7333f0299540976933420057d2))
* **scrape:** preserve successful formats when other outputs fail ([#1263](https://github.com/context-dot-dev/context-typescript-sdk/issues/1263)) ([a31d02e](https://github.com/context-dot-dev/context-typescript-sdk/commit/a31d02e8c30a229cfd8b0fa0f3aa79ed9f301f10))
* **scrape:** retain highlight headings only when needed ([#1245](https://github.com/context-dot-dev/context-typescript-sdk/issues/1245)) ([54b38a5](https://github.com/context-dot-dev/context-typescript-sdk/commit/54b38a5dec14bd25540894b112826262d175c620))

## [3.1.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v3.0.0...v3.1.0) (2026-09-23)


### Features

* **scrape:** add highlights format to POST /web/scrape ([#1210](https://github.com/context-dot-dev/context-typescript-sdk/issues/1210)) ([9a81729](https://github.com/context-dot-dev/context-typescript-sdk/commit/9a81729963bc7af20ab82498143b593f070adaeb))
* **scrape:** add json output format to POST /web/scrape ([#1213](https://github.com/context-dot-dev/context-typescript-sdk/issues/1213)) ([7f96676](https://github.com/context-dot-dev/context-typescript-sdk/commit/7f966761a10434baa0a66aceb24725d227f71b16))
* **scrape:** add product extraction format to POST /web/scrape ([#1212](https://github.com/context-dot-dev/context-typescript-sdk/issues/1212)) ([21edbde](https://github.com/context-dot-dev/context-typescript-sdk/commit/21edbde24214379f9a20b11366b3e298ff4df407))

## [3.0.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.19.0...v3.0.0) (2026-09-22)


### Features

* **billing:** charge for 404s and skip fraud accounting ([#1152](https://github.com/context-dot-dev/context-typescript-sdk/issues/1152)) ([b0a4aa5](https://github.com/context-dot-dev/context-typescript-sdk/commit/b0a4aa52533b83f905218d84976494c1dd931d1e))
* **scrape:** add cache age support to byte downloads ([#1171](https://github.com/context-dot-dev/context-typescript-sdk/issues/1171)) ([477940d](https://github.com/context-dot-dev/context-typescript-sdk/commit/477940dccfff3cf4b2265d56dc7b15c95d232c1a))
* **scrape:** add unified scrape API ([#1182](https://github.com/context-dot-dev/context-typescript-sdk/issues/1182)) ([3c92f39](https://github.com/context-dot-dev/context-typescript-sdk/commit/3c92f39ccd9d60820af5874e866fcc8058a9f2d5))
* **scrape:** align timeout options and public SDK methods ([#1207](https://github.com/context-dot-dev/context-typescript-sdk/issues/1207)) ([bb950e7](https://github.com/context-dot-dev/context-typescript-sdk/commit/bb950e714a482b50d540a8abceea92fddf3e6678))
* **scrape:** support country for image scraping ([#1172](https://github.com/context-dot-dev/context-typescript-sdk/issues/1172)) ([477940d](https://github.com/context-dot-dev/context-typescript-sdk/commit/477940dccfff3cf4b2265d56dc7b15c95d232c1a))
* **scrape:** support custom screenshot headers ([#1169](https://github.com/context-dot-dev/context-typescript-sdk/issues/1169)) ([bacbc64](https://github.com/context-dot-dev/context-typescript-sdk/commit/bacbc64bb21b56f6c87926729af62731e1cd3e84))
* **scrape:** support waitForMs for byte downloads ([#1170](https://github.com/context-dot-dev/context-typescript-sdk/issues/1170)) ([47c18a0](https://github.com/context-dot-dev/context-typescript-sdk/commit/47c18a0b11c00a6f697abb99a2e79795736d3143))


### Bug Fixes

* **scrape:** reuse legacy caches across all output formats ([#1197](https://github.com/context-dot-dev/context-typescript-sdk/issues/1197)) ([57dd03d](https://github.com/context-dot-dev/context-typescript-sdk/commit/57dd03dd18f93840faf239efdaeeca8a8f6fbaec))

## [2.19.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.18.1...v2.19.0) (2026-09-18)


### Features

* **api:** enable ZDR on remaining AI endpoints via OpenAI ([#1099](https://github.com/context-dot-dev/context-typescript-sdk/issues/1099)) ([9147c49](https://github.com/context-dot-dev/context-typescript-sdk/commit/9147c496af2bc72c4be185abe6dc01c91ca4fdf3))
* **products:** extract ProductGroup variants with images ([#1124](https://github.com/context-dot-dev/context-typescript-sdk/issues/1124)) ([9a80da2](https://github.com/context-dot-dev/context-typescript-sdk/commit/9a80da2aed02602d5ef7ab2bff03eff440753680))
* **scrape:** add CSS extraction rules to HTML scraping ([#1146](https://github.com/context-dot-dev/context-typescript-sdk/issues/1146)) ([c5235fc](https://github.com/context-dot-dev/context-typescript-sdk/commit/c5235fc82b2d2abff938d25175aa6d1152d0f867))
* **web:** add URL-based scrape screenshot endpoint ([#1150](https://github.com/context-dot-dev/context-typescript-sdk/issues/1150)) ([6c7cd79](https://github.com/context-dot-dev/context-typescript-sdk/commit/6c7cd7998646feca5d8bdecee63e35c9383de7d8))


### Bug Fixes

* **api:** lower partial scrape timeout minimum to five seconds ([#1118](https://github.com/context-dot-dev/context-typescript-sdk/issues/1118)) ([2baeba3](https://github.com/context-dot-dev/context-typescript-sdk/commit/2baeba3bf88170a1e6c6c877d2a4758392202f01))

## [2.18.1](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.18.0...v2.18.1) (2026-09-15)


### Bug Fixes

* **api:** guarantee search descriptions and align response types ([#1089](https://github.com/context-dot-dev/context-typescript-sdk/issues/1089)) ([9f55749](https://github.com/context-dot-dev/context-typescript-sdk/commit/9f55749869ff8149d1458357b11e55976519e590))

## [2.18.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.17.0...v2.18.0) (2026-09-15)


### Features

* **answers:** add live web research with fast and ultra modes ([#954](https://github.com/context-dot-dev/context-typescript-sdk/issues/954)) ([8d9f488](https://github.com/context-dot-dev/context-typescript-sdk/commit/8d9f4882f87378e63dcfd8737e067c9b17770406))
* **api-keys:** enforce scoped API key permissions ([#1038](https://github.com/context-dot-dev/context-typescript-sdk/issues/1038)) ([de5e60d](https://github.com/context-dot-dev/context-typescript-sdk/commit/de5e60dcc85e3754302cec35060cffe8c238cd8a))
* **api:** unify timeout configuration and return partial results ([#1030](https://github.com/context-dot-dev/context-typescript-sdk/issues/1030)) ([b8e4d37](https://github.com/context-dot-dev/context-typescript-sdk/commit/b8e4d371a307f5f7effc7984cc3e6f458d9ab5fa))
* **monitors:** add page selector filters ([#1037](https://github.com/context-dot-dev/context-typescript-sdk/issues/1037)) ([25fd26d](https://github.com/context-dot-dev/context-typescript-sdk/commit/25fd26d00df62cd2bc4fc04f246940494e07828b))
* **web:** add raw bytes scraping endpoint ([#1081](https://github.com/context-dot-dev/context-typescript-sdk/issues/1081)) ([dec6eb8](https://github.com/context-dot-dev/context-typescript-sdk/commit/dec6eb854b4c25592a3c6eeb065e195417ab4cb4))


### Bug Fixes

* **api:** honour maxAgeMs=0 on brand retrieve, styleguide and fonts endpoints ([#998](https://github.com/context-dot-dev/context-typescript-sdk/issues/998)) ([503a20e](https://github.com/context-dot-dev/context-typescript-sdk/commit/503a20ed84b09182432bc164c2d4bfe6ca386505))
* **security:** consolidate dependency updates and harden public fetches ([#1040](https://github.com/context-dot-dev/context-typescript-sdk/issues/1040)) ([db2c906](https://github.com/context-dot-dev/context-typescript-sdk/commit/db2c9065d92e20c8db5dac07c65e5b1fd289e798))
* **webhooks:** format Slack webhook notifications ([#1045](https://github.com/context-dot-dev/context-typescript-sdk/issues/1045)) ([9615345](https://github.com/context-dot-dev/context-typescript-sdk/commit/961534544b1fd85fdc351be36d7f8a4ba54b5da7))

## [2.17.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.16.0...v2.17.0) (2026-09-11)


### Features

* **api:** return request_id on every response ([37e1f63](https://github.com/context-dot-dev/context-typescript-sdk/commit/37e1f63aeea80c7ece0a33029864fe2dd40637c4))
* **logs:** expose request log endpoints in SDKs ([#1025](https://github.com/context-dot-dev/context-typescript-sdk/issues/1025)) ([ca7e22a](https://github.com/context-dot-dev/context-typescript-sdk/commit/ca7e22a3ba12d75961d940fb81d8a36ead6ea761))


### Bug Fixes

* **api:** reject timeoutMS too short for waitForMs ([a46905a](https://github.com/context-dot-dev/context-typescript-sdk/commit/a46905a650e7d357657b9d27cfca7cf9b784576f))

## [2.16.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.15.0...v2.16.0) (2026-09-08)


### Features

* **webhooks:** add configurable retries and manual replay ([da20ddb](https://github.com/context-dot-dev/context-typescript-sdk/commit/da20ddbcc80c966aaed048ddb3bef70e5c2d8e8e))
* **webhooks:** simplify delivery APIs ([680fd86](https://github.com/context-dot-dev/context-typescript-sdk/commit/680fd86d86fc05ec1d0f0a7bb5993b13834bdb70))

## [2.15.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.14.0...v2.15.0) (2026-09-03)


### Features

* **sitemap:** add subdomain discovery ([dcd655a](https://github.com/context-dot-dev/context-typescript-sdk/commit/dcd655aa389a76d728842ca17437222cb67ed4b2))


### Bug Fixes

* **openapi:** strip empty-object defaults from the generated spec ([01a5153](https://github.com/context-dot-dev/context-typescript-sdk/commit/01a515383a6d31d619cb1217911d659c9a52ff21))

## [2.14.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.13.0...v2.14.0) (2026-08-27)


### Features

* initial stlc build ([bddf24a](https://github.com/context-dot-dev/context-typescript-sdk/commit/bddf24ad325129d1569efb1129d5612dc0361628))

## 2.13.0 (2026-08-23)

Full Changelog: [v2.12.0...v2.13.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.12.0...v2.13.0)

### Features

* **api:** api update ([58fd8f0](https://github.com/context-dot-dev/context-typescript-sdk/commit/58fd8f0980a8369625ebe0ea062490bede6332c0))
* **api:** api update ([f5eb318](https://github.com/context-dot-dev/context-typescript-sdk/commit/f5eb318e838c4f1fd12b5c4655ac611845b7cdc7))
* **api:** api update ([ffd01d5](https://github.com/context-dot-dev/context-typescript-sdk/commit/ffd01d589e8b1aefcc9898d3106293e8e1dbc7ac))
* **api:** api update ([b1101a1](https://github.com/context-dot-dev/context-typescript-sdk/commit/b1101a1dbe73834cd33fd721a28158822128c92a))

## 2.12.0 (2026-08-18)

Full Changelog: [v2.11.0...v2.12.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.11.0...v2.12.0)

### Features

* **api:** api update ([f75cd70](https://github.com/context-dot-dev/context-typescript-sdk/commit/f75cd70840219810ec7fb42b55f348884fe9c63f))
* **api:** api update ([104dc69](https://github.com/context-dot-dev/context-typescript-sdk/commit/104dc69aa48e2cc0fb4005fe6698bb22b4141aa1))
* **api:** api update ([7b284c4](https://github.com/context-dot-dev/context-typescript-sdk/commit/7b284c4b7ae5a69c3f9d086c7cef1c75be1796a3))

## 2.11.0 (2026-08-17)

Full Changelog: [v2.10.0...v2.11.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.10.0...v2.11.0)

### Features

* **api:** api update ([c07e20e](https://github.com/context-dot-dev/context-typescript-sdk/commit/c07e20ed7a263860b80848e891ad0382c247732e))
* **api:** api update ([f2ab5fb](https://github.com/context-dot-dev/context-typescript-sdk/commit/f2ab5fbed334f02eb2d38eafec9756b07cfea31b))
* **api:** api update ([fac7d50](https://github.com/context-dot-dev/context-typescript-sdk/commit/fac7d50a72cdf112ef1175b28e780b7b3431b82c))
* **api:** api update ([fd6690d](https://github.com/context-dot-dev/context-typescript-sdk/commit/fd6690d37c59c46a8e34bc497dfe6013cb20f434))
* **api:** api update ([ac230f1](https://github.com/context-dot-dev/context-typescript-sdk/commit/ac230f179b78122b5c1c604dbf78ed7ee915d979))
* **api:** manual updates ([0a19eba](https://github.com/context-dot-dev/context-typescript-sdk/commit/0a19ebaac8415c88d11b3ded0fb7c46eef671a78))

## 2.10.0 (2026-08-07)

Full Changelog: [v2.9.0...v2.10.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.9.0...v2.10.0)

### Features

* **api:** api update ([2ccf412](https://github.com/context-dot-dev/context-typescript-sdk/commit/2ccf412ff26bf695c25e1b1202a42c7f4ab6421f))
* **api:** api update ([3baa8e2](https://github.com/context-dot-dev/context-typescript-sdk/commit/3baa8e25511876ecf0648928ef55787b94c7fffd))
* **api:** api update ([86ef735](https://github.com/context-dot-dev/context-typescript-sdk/commit/86ef735d675b348ebbbed6aa391162b450a4cc27))
* **api:** api update ([21cab16](https://github.com/context-dot-dev/context-typescript-sdk/commit/21cab16a097d178c4eeae4494121a3ff916af5fd))
* **api:** api update ([8189242](https://github.com/context-dot-dev/context-typescript-sdk/commit/81892426571cb9676d8b8e04e2c2f2e9fc0b5b3a))
* **api:** api update ([7d20482](https://github.com/context-dot-dev/context-typescript-sdk/commit/7d20482b2067563e536e5afd6d0e020a46f2daf4))
* **api:** api update ([38a76ed](https://github.com/context-dot-dev/context-typescript-sdk/commit/38a76ed4ba43440692353175b92e2047a0b4ab73))
* **api:** manual updates ([4a208a8](https://github.com/context-dot-dev/context-typescript-sdk/commit/4a208a8eb3f3903cc5a9b0d68857775f24f0c6c1))

## 2.9.0 (2026-08-05)

Full Changelog: [v2.8.0...v2.9.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.8.0...v2.9.0)

### Features

* **api:** manual updates ([bdb799c](https://github.com/context-dot-dev/context-typescript-sdk/commit/bdb799c235c805d25b4caaf591d70a5315a1e1af))

## 2.8.0 (2026-08-01)

Full Changelog: [v2.7.0...v2.8.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.7.0...v2.8.0)

### Features

* **api:** api update ([25fb630](https://github.com/context-dot-dev/context-typescript-sdk/commit/25fb6308fc3014add60d93b50cef3798faba6228))
* **api:** api update ([085497a](https://github.com/context-dot-dev/context-typescript-sdk/commit/085497a10fec2c8751c2fb05d9874d250f5db21e))
* **api:** api update ([a7943e0](https://github.com/context-dot-dev/context-typescript-sdk/commit/a7943e0755ae10cec275d64884d2cac98313049b))

## 2.7.0 (2026-07-31)

Full Changelog: [v2.6.0...v2.7.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.6.0...v2.7.0)

### Features

* **api:** api update ([47d8000](https://github.com/context-dot-dev/context-typescript-sdk/commit/47d80006d38f7ef8773c0c62fccd73ed11342453))
* **api:** api update ([5fa7a85](https://github.com/context-dot-dev/context-typescript-sdk/commit/5fa7a85eb0033571484c3badfada513d948736e4))
* **api:** api update ([df82d37](https://github.com/context-dot-dev/context-typescript-sdk/commit/df82d37a48db2f31a5a134349dee53a74e3ac2c1))
* **api:** api update ([d8cc126](https://github.com/context-dot-dev/context-typescript-sdk/commit/d8cc126ae50c1922706ade5c598a63fef97077ef))
* **api:** api update ([54940ea](https://github.com/context-dot-dev/context-typescript-sdk/commit/54940ea4237cf68a517cff23b36b3a4dd0c56283))
* **api:** api update ([09c34c9](https://github.com/context-dot-dev/context-typescript-sdk/commit/09c34c9d22462550b52a3468818b28848a291cf9))
* **api:** api update ([dc895a6](https://github.com/context-dot-dev/context-typescript-sdk/commit/dc895a6f73ace40d48d008ba447d80d1283061aa))
* **api:** manual updates ([7ececf2](https://github.com/context-dot-dev/context-typescript-sdk/commit/7ececf23429c46cebf13d4c1edfb93312426fd4c))

## 2.6.0 (2026-07-22)

Full Changelog: [v2.5.0...v2.6.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.5.0...v2.6.0)

### Features

* **api:** api update ([8c1f563](https://github.com/context-dot-dev/context-typescript-sdk/commit/8c1f563edf6dcc1d73f9227991031bda015c658f))
* **api:** api update ([8b7d1bd](https://github.com/context-dot-dev/context-typescript-sdk/commit/8b7d1bdb94fb10c9912d783040ac577b015b8f8e))
* **api:** api update ([270e0f4](https://github.com/context-dot-dev/context-typescript-sdk/commit/270e0f48fc2b8d3e313b744562220c2ed8b2b82f))
* **api:** api update ([4ad7020](https://github.com/context-dot-dev/context-typescript-sdk/commit/4ad70200cc9afd8ae4cf97b2bec2e40149636d16))
* **api:** api update ([23b9a00](https://github.com/context-dot-dev/context-typescript-sdk/commit/23b9a006879c27aa6f11c18b7967acf67e95c3d5))
* **api:** api update ([fa3004d](https://github.com/context-dot-dev/context-typescript-sdk/commit/fa3004d20081d2eb9cc4f3d2906990972b62d9f2))
* **api:** api update ([424b19c](https://github.com/context-dot-dev/context-typescript-sdk/commit/424b19c072dcbeea4bc2f1e24a1470bb6df15b5b))
* **api:** manual updates ([cb78520](https://github.com/context-dot-dev/context-typescript-sdk/commit/cb785201d3f7ad522b69dfaa048baaa9ba5483b6))
* **stlc:** configurable CI runner and private-production-repo support in workflow templates ([762d40d](https://github.com/context-dot-dev/context-typescript-sdk/commit/762d40d91a3cfd7ed0b7810470c8add41081dca2))

## 2.5.0 (2026-07-12)

Full Changelog: [v2.4.0...v2.5.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.4.0...v2.5.0)

### Features

* **api:** api update ([4259ccf](https://github.com/context-dot-dev/context-typescript-sdk/commit/4259ccf8537eabc472fbc66d4efed202bd07b651))

## 2.4.0 (2026-07-12)

Full Changelog: [v2.3.0...v2.4.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.3.0...v2.4.0)

### Features

* **api:** api update ([0071a81](https://github.com/context-dot-dev/context-typescript-sdk/commit/0071a81343629542119340fb7642d3036ad9cccb))
* **api:** api update ([0933b38](https://github.com/context-dot-dev/context-typescript-sdk/commit/0933b38ae0f4f4563a39a968c8c5263aad5441dd))
* **api:** api update ([30f64e8](https://github.com/context-dot-dev/context-typescript-sdk/commit/30f64e84cf235030df4aa1940cdb03a50ce348fc))
* **api:** api update ([5993dbd](https://github.com/context-dot-dev/context-typescript-sdk/commit/5993dbd38e23670f8d4ae34728c9048f447cfe4c))
* **api:** api update ([14c9c07](https://github.com/context-dot-dev/context-typescript-sdk/commit/14c9c07e4d612b932ed0052aafc6ea5cdf184d47))
* **api:** api update ([4b1235d](https://github.com/context-dot-dev/context-typescript-sdk/commit/4b1235dcf71cd0098f7c70269fef2adecc04e592))
* **api:** manual updates ([c42bbd4](https://github.com/context-dot-dev/context-typescript-sdk/commit/c42bbd4912c99c6147af00ba581cef93671f070c))


### Bug Fixes

* **ci:** bump @arethetypeswrong/cli to ^0.18.0 and run CI workflows on Node 24 ([c9ede3d](https://github.com/context-dot-dev/context-typescript-sdk/commit/c9ede3d0b82b88788045e1b2d87e2b412ddeb394))

## 2.3.0 (2026-07-10)

Full Changelog: [v2.2.0...v2.3.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.2.0...v2.3.0)

### Features

* **api:** api update ([4e51a12](https://github.com/context-dot-dev/context-typescript-sdk/commit/4e51a12d74427ef8581c2f5840d3e0d36a9c63e8))
* **api:** api update ([8feca6f](https://github.com/context-dot-dev/context-typescript-sdk/commit/8feca6f0fdcf254ba11861bb5b581ad042233694))

## 2.2.0 (2026-07-08)

Full Changelog: [v2.1.0...v2.2.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.1.0...v2.2.0)

### Features

* **api:** api update ([c71ac97](https://github.com/context-dot-dev/context-typescript-sdk/commit/c71ac97e5477184b2bbcc7c976c992a4a1902a16))
* **api:** api update ([fb65bd7](https://github.com/context-dot-dev/context-typescript-sdk/commit/fb65bd76461f0ef77e32d3e8dac116cb390ba857))
* **api:** api update ([bc07c8f](https://github.com/context-dot-dev/context-typescript-sdk/commit/bc07c8fff5342c52b0e01b7318f05ca2370ad9cd))
* **api:** api update ([402e2e6](https://github.com/context-dot-dev/context-typescript-sdk/commit/402e2e663d543e7f44c87ba1365015073e020d55))
* **api:** api update ([99e1084](https://github.com/context-dot-dev/context-typescript-sdk/commit/99e10847896b8f97d0ef1db3bc236c2720fb65cc))

## 2.1.0 (2026-07-06)

Full Changelog: [v2.0.0...v2.1.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v2.0.0...v2.1.0)

### Features

* **api:** api update ([45dfe9d](https://github.com/context-dot-dev/context-typescript-sdk/commit/45dfe9d82abe016636fe319e89f4873116c995b5))

## 2.0.0 (2026-07-06)

Full Changelog: [v1.41.0...v2.0.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.41.0...v2.0.0)

### Features

* **api:** api update ([2bc6657](https://github.com/context-dot-dev/context-typescript-sdk/commit/2bc6657b2812c4bed9e544883905ecc238ffa121))
* **api:** api update ([3a88732](https://github.com/context-dot-dev/context-typescript-sdk/commit/3a88732800414b3ce411ab02a98096b602246804))
* **api:** api update ([a888def](https://github.com/context-dot-dev/context-typescript-sdk/commit/a888def1fce42d9693bed30b129801d2055640d0))
* **api:** api update ([baa7fa6](https://github.com/context-dot-dev/context-typescript-sdk/commit/baa7fa6998a6252654f0c2f1dcd29d47b57906bb))
* **api:** api update ([5ab7e80](https://github.com/context-dot-dev/context-typescript-sdk/commit/5ab7e801784b72fc768cf555aabe5a9548b06a1a))
* **api:** api update ([ffe2ec1](https://github.com/context-dot-dev/context-typescript-sdk/commit/ffe2ec1b95b84c4c444d52ceef523794f1ef04cd))
* **api:** api update ([22e9be5](https://github.com/context-dot-dev/context-typescript-sdk/commit/22e9be502e38deea2e05d7be24a04241373276b3))
* **api:** api update ([de246a0](https://github.com/context-dot-dev/context-typescript-sdk/commit/de246a04cf667c2cc595e08aab3dacf4a6651a93))
* **api:** manual updates ([b6bb98b](https://github.com/context-dot-dev/context-typescript-sdk/commit/b6bb98b5622dc74754efb334c6290fa385d9358d))
* **api:** manual updates ([5426dd3](https://github.com/context-dot-dev/context-typescript-sdk/commit/5426dd34342ace2e0ae49f59aceaeaa51d5b0aa0))

## 1.41.0 (2026-06-29)

Full Changelog: [v1.40.0...v1.41.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.40.0...v1.41.0)

### Features

* **api:** manual updates ([7e8404b](https://github.com/context-dot-dev/context-typescript-sdk/commit/7e8404b980eacf3a31b3a953632220422982da2f))

## 1.40.0 (2026-06-27)

Full Changelog: [v1.39.0...v1.40.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.39.0...v1.40.0)

### Features

* **api:** api update ([8cfe223](https://github.com/context-dot-dev/context-typescript-sdk/commit/8cfe22381b95cead8a6b34629dee4eade60b3e9a))
* **api:** api update ([a2eaa08](https://github.com/context-dot-dev/context-typescript-sdk/commit/a2eaa085895051a35bd7d704c0e4dd327dd16baf))
* **api:** api update ([974561b](https://github.com/context-dot-dev/context-typescript-sdk/commit/974561b2ed550421af78fa15b88deb29bf4895a8))
* **api:** api update ([e40ce25](https://github.com/context-dot-dev/context-typescript-sdk/commit/e40ce25e3073c35190fe8bc636aabfe2c48b31fc))

## 1.39.0 (2026-06-25)

Full Changelog: [v1.38.0...v1.39.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.38.0...v1.39.0)

### Features

* **api:** api update ([ad70731](https://github.com/context-dot-dev/context-typescript-sdk/commit/ad707314e9e2489155fa0286ec783998aa178256))

## 1.38.0 (2026-06-22)

Full Changelog: [v1.37.0...v1.38.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.37.0...v1.38.0)

### Features

* **api:** manual updates ([a19fdc7](https://github.com/context-dot-dev/context-typescript-sdk/commit/a19fdc78089ada35d8c6a92774bf0a8a42d6b4e0))

## 1.37.0 (2026-06-21)

Full Changelog: [v1.36.0...v1.37.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.36.0...v1.37.0)

### Features

* **api:** manual updates ([4c3e7cf](https://github.com/context-dot-dev/context-typescript-sdk/commit/4c3e7cf4dc424708ca78edbb0074adb64cbe3d9b))


### Chores

* configure new SDK language ([8471c51](https://github.com/context-dot-dev/context-typescript-sdk/commit/8471c519a3af4aba36d15898ce25a89f3165eab0))
* update SDK settings ([57dccc4](https://github.com/context-dot-dev/context-typescript-sdk/commit/57dccc452bd5416cdef5314d0bc15a04c1e397f7))

## 1.36.0 (2026-06-19)

Full Changelog: [v1.35.0...v1.36.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.35.0...v1.36.0)

### Features

* **api:** api update ([5071ecb](https://github.com/context-dot-dev/context-typescript-sdk/commit/5071ecbfa3470f1338ab93ba91c2f7285f7dc371))

## 1.35.0 (2026-06-18)

Full Changelog: [v1.34.0...v1.35.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.34.0...v1.35.0)

### Features

* **api:** api update ([ad438f3](https://github.com/context-dot-dev/context-typescript-sdk/commit/ad438f3a2fa26316824929c8702a3eedf9796d39))


### Bug Fixes

* **client:** send content-type header for requests with an omitted optional body ([10b5e35](https://github.com/context-dot-dev/context-typescript-sdk/commit/10b5e35eb0f677c57934a02b683db32047cfd194))


### Chores

* configure new SDK language ([79977cb](https://github.com/context-dot-dev/context-typescript-sdk/commit/79977cb2283285a9b3da9b2ca87277f78e3d499a))
* update SDK settings ([c66aa73](https://github.com/context-dot-dev/context-typescript-sdk/commit/c66aa73bb6061942b5e18565e3e418ff1fc8bded))

## 1.34.0 (2026-06-11)

Full Changelog: [v1.33.0...v1.34.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.33.0...v1.34.0)

### Features

* **api:** api update ([d05cc69](https://github.com/context-dot-dev/context-typescript-sdk/commit/d05cc69b998505612a65ca38f0a3c3ff4b2ec0a7))
* **api:** api update ([5e9b2b9](https://github.com/context-dot-dev/context-typescript-sdk/commit/5e9b2b922de8d5525f708f419c1e98841d77a8af))

## 1.33.0 (2026-06-08)

Full Changelog: [v1.32.0...v1.33.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.32.0...v1.33.0)

### Features

* **api:** api update ([df21a3d](https://github.com/context-dot-dev/context-typescript-sdk/commit/df21a3d64db97e1baaff1ecd5bf7dab5cd0c740b))
* **api:** api update ([43b0f2b](https://github.com/context-dot-dev/context-typescript-sdk/commit/43b0f2be5d3682eed4360d8b23fc0927de2260c4))

## 1.32.0 (2026-06-07)

Full Changelog: [v1.31.0...v1.32.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.31.0...v1.32.0)

### Features

* **api:** api update ([ff4cabc](https://github.com/context-dot-dev/context-typescript-sdk/commit/ff4cabcb0323ce677e117d5f4e903242cc6e4c0e))

## 1.31.0 (2026-06-07)

Full Changelog: [v1.30.0...v1.31.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.30.0...v1.31.0)

### Features

* **api:** api update ([dc86969](https://github.com/context-dot-dev/context-typescript-sdk/commit/dc86969d3614d481118b05d422c38ce527693ac9))

## 1.30.0 (2026-06-06)

Full Changelog: [v1.29.0...v1.30.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.29.0...v1.30.0)

### Features

* **api:** api update ([b7f12a7](https://github.com/context-dot-dev/context-typescript-sdk/commit/b7f12a7cc5826356d4e8778253c64b160be23cca))

## 1.29.0 (2026-06-01)

Full Changelog: [v1.28.0...v1.29.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.28.0...v1.29.0)

### Features

* **api:** manual updates ([c303a1f](https://github.com/context-dot-dev/context-typescript-sdk/commit/c303a1f1f63899a2688b582b33c01666edfd98a4))

## 1.28.0 (2026-06-01)

Full Changelog: [v1.27.0...v1.28.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.27.0...v1.28.0)

### Features

* **api:** api update ([316f71e](https://github.com/context-dot-dev/context-typescript-sdk/commit/316f71e70a2a46cbeea7cdf3284af3895cbf332b))
* **api:** api update ([19a1a1f](https://github.com/context-dot-dev/context-typescript-sdk/commit/19a1a1fd6a836080892a47e143f494be94efc8dc))
* **api:** api update ([59d3893](https://github.com/context-dot-dev/context-typescript-sdk/commit/59d3893ad0e160e82e54a28f9685eba07cdacabc))

## 1.27.0 (2026-05-31)

Full Changelog: [v1.26.0...v1.27.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.26.0...v1.27.0)

### Features

* **api:** manual updates ([060723f](https://github.com/context-dot-dev/context-typescript-sdk/commit/060723f48327f468166c860261b790f4984f070e))

## 1.26.0 (2026-05-30)

Full Changelog: [v1.25.0...v1.26.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.25.0...v1.26.0)

### Features

* **api:** api update ([35d1563](https://github.com/context-dot-dev/context-typescript-sdk/commit/35d15634175b88d755dd98f7c71cffb9f2194f59))


### Bug Fixes

* **mcp:** use `pure-lockfile` when building mcp server ([aae2d03](https://github.com/context-dot-dev/context-typescript-sdk/commit/aae2d03aee32c5d435b5dcfc6c9a4290bd380180))

## 1.25.0 (2026-05-29)

Full Changelog: [v1.24.0...v1.25.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.24.0...v1.25.0)

### Features

* **api:** manual updates ([de6bcd0](https://github.com/context-dot-dev/context-typescript-sdk/commit/de6bcd03e0ce3a8f0a699bf5c2a4bfa2ee73c0cc))

## 1.24.0 (2026-05-25)

Full Changelog: [v1.23.0...v1.24.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.23.0...v1.24.0)

### Features

* **api:** api update ([22575e6](https://github.com/context-dot-dev/context-typescript-sdk/commit/22575e66b0e85e23e74a7138e6a6b67167e00c4f))
* **api:** api update ([6b7df3a](https://github.com/context-dot-dev/context-typescript-sdk/commit/6b7df3a0e9ab994c1858b1daba9e70cbc56480d6))


### Bug Fixes

* **typescript:** upgrade tsc-multi so that it works with Node 26 ([4377e2c](https://github.com/context-dot-dev/context-typescript-sdk/commit/4377e2c8bcfa96535025a110c938fc0ef1da31de))


### Chores

* **tests:** remove redundant File import ([166f01e](https://github.com/context-dot-dev/context-typescript-sdk/commit/166f01e2c1b60d0058702c5f934aaa27c8efa979))

## 1.23.0 (2026-05-16)

Full Changelog: [v1.22.0...v1.23.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.22.0...v1.23.0)

### Features

* **api:** api update ([3fb6dcb](https://github.com/context-dot-dev/context-typescript-sdk/commit/3fb6dcbdfd990c47b2fbefcea75d91314ec707af))

## 1.22.0 (2026-05-16)

Full Changelog: [v1.21.3...v1.22.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.21.3...v1.22.0)

### Features

* **api:** manual updates ([ddfc16d](https://github.com/context-dot-dev/context-typescript-sdk/commit/ddfc16d280f063339c7b35f2c336f546d95705e5))

## 1.21.3 (2026-05-14)

Full Changelog: [v1.21.2...v1.21.3](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.21.2...v1.21.3)

### Chores

* configure new SDK language ([afb679e](https://github.com/context-dot-dev/context-typescript-sdk/commit/afb679ea3197bd10ba430db95c0c52a5157e8e19))
* update SDK settings ([e315a9b](https://github.com/context-dot-dev/context-typescript-sdk/commit/e315a9b6f3ffb027ef947b35e7112192dc1fcabf))

## 1.21.2 (2026-05-14)

Full Changelog: [v1.21.1...v1.21.2](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.21.1...v1.21.2)

## 1.21.1 (2026-05-12)

Full Changelog: [v1.21.0...v1.21.1](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.21.0...v1.21.1)

## 1.21.0 (2026-05-11)

Full Changelog: [v1.20.0...v1.21.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.20.0...v1.21.0)

### Features

* **api:** manual updates ([351e946](https://github.com/context-dot-dev/context-typescript-sdk/commit/351e94610f2e79796e65aebf0b3fb39592473415))

## 1.20.0 (2026-05-11)

Full Changelog: [v1.19.0...v1.20.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.19.0...v1.20.0)

### Features

* **api:** api update ([8756f96](https://github.com/context-dot-dev/context-typescript-sdk/commit/8756f96e9a765214575675acfdfb2802cdee3e3b))
* **api:** api update ([456c1ba](https://github.com/context-dot-dev/context-typescript-sdk/commit/456c1baa87053954ec4290a71a680cdd73dfcbaa))

## 1.19.0 (2026-05-10)

Full Changelog: [v1.18.0...v1.19.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.18.0...v1.19.0)

### Features

* **api:** api update ([9939203](https://github.com/context-dot-dev/context-typescript-sdk/commit/9939203af422efdb5726d4abbc5015b0b3de9b81))
* **api:** api update ([2764405](https://github.com/context-dot-dev/context-typescript-sdk/commit/27644050744bc4c24a2660d890880af443492b6a))
* **api:** manual updates ([2db832b](https://github.com/context-dot-dev/context-typescript-sdk/commit/2db832b8cc7873d6e4b2c36409362927bfcf61c8))

## 1.18.0 (2026-05-09)

Full Changelog: [v1.17.0...v1.18.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.17.0...v1.18.0)

### Features

* **api:** api update ([aa46d5e](https://github.com/context-dot-dev/context-typescript-sdk/commit/aa46d5e73ed16115df1f74862f17f6b9cd6e408c))


### Chores

* redact api-key headers in debug logs ([bc4f1db](https://github.com/context-dot-dev/context-typescript-sdk/commit/bc4f1dbc0af2f6e0b3675647b63e6f5c3ab5cdb4))

## 1.17.0 (2026-05-07)

Full Changelog: [v1.16.0...v1.17.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.16.0...v1.17.0)

### Features

* **api:** api update ([86eba4b](https://github.com/context-dot-dev/context-typescript-sdk/commit/86eba4be4f87b6ce90deb83acd097488319eb839))

## 1.16.0 (2026-05-07)

Full Changelog: [v1.15.0...v1.16.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.15.0...v1.16.0)

### Features

* **api:** api update ([b4011b3](https://github.com/context-dot-dev/context-typescript-sdk/commit/b4011b394802a4f293b38d291bbd16f1a412de11))

## 1.15.0 (2026-05-06)

Full Changelog: [v1.14.0...v1.15.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.14.0...v1.15.0)

### Features

* **api:** api update ([4717a8f](https://github.com/context-dot-dev/context-typescript-sdk/commit/4717a8fdf000be9961d86cda24479075acb44b59))

## 1.14.0 (2026-05-06)

Full Changelog: [v1.13.0...v1.14.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.13.0...v1.14.0)

### Features

* **api:** api update ([318915f](https://github.com/context-dot-dev/context-typescript-sdk/commit/318915faf5f027c7d8ac72edaa83f1b2ad4fb992))

## 1.13.0 (2026-05-05)

Full Changelog: [v1.12.0...v1.13.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.12.0...v1.13.0)

### Features

* **api:** manual updates ([94c3b4b](https://github.com/context-dot-dev/context-typescript-sdk/commit/94c3b4bdcdf85afdf3415f04d52420333988b822))

## 1.12.0 (2026-05-01)

Full Changelog: [v1.11.0...v1.12.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.11.0...v1.12.0)

### Features

* **api:** api update ([d63b80e](https://github.com/context-dot-dev/context-typescript-sdk/commit/d63b80e2306ffd8757ab238c691688ab22a1f69f))

## 1.11.0 (2026-05-01)

Full Changelog: [v1.10.0...v1.11.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.10.0...v1.11.0)

### Features

* **api:** manual updates ([4f1d802](https://github.com/context-dot-dev/context-typescript-sdk/commit/4f1d80243481bfb79a3b828345d9c1dceb17f62a))

## 1.10.0 (2026-05-01)

Full Changelog: [v1.9.0...v1.10.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.9.0...v1.10.0)

### Features

* **api:** api update ([9e70e3a](https://github.com/context-dot-dev/context-typescript-sdk/commit/9e70e3aac6b7fdf772a7d16151eca811338abc93))
* **api:** api update ([2000efd](https://github.com/context-dot-dev/context-typescript-sdk/commit/2000efd1365caf34df4e4ac44960e56db12bce11))
* **api:** api update ([6240ae5](https://github.com/context-dot-dev/context-typescript-sdk/commit/6240ae593111ff75c09da3ceb2a34fcc823ebc36))


### Chores

* avoid formatting file that gets changed during releases ([0368ac7](https://github.com/context-dot-dev/context-typescript-sdk/commit/0368ac727110a942382ce0c123ddddd26b66235a))
* **format:** run eslint and prettier separately ([63460a5](https://github.com/context-dot-dev/context-typescript-sdk/commit/63460a5936dce81798d469b1cc25e72ddca5d2c5))
* **formatter:** run prettier and eslint separately ([3f0af39](https://github.com/context-dot-dev/context-typescript-sdk/commit/3f0af39b07d921a1b07815f5aa9d021f52f8331d))
* restructure docs search code ([3e3fef6](https://github.com/context-dot-dev/context-typescript-sdk/commit/3e3fef65dde1ade8c0a6bdd76762d6aba0dd97d6))

## 1.9.0 (2026-04-25)

Full Changelog: [v1.8.0...v1.9.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.8.0...v1.9.0)

### Features

* **api:** manual updates ([3f9630c](https://github.com/context-dot-dev/context-typescript-sdk/commit/3f9630c39f0da83ace369388edb3349de877dc1b))

## 1.8.0 (2026-04-24)

Full Changelog: [v1.7.0...v1.8.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.7.0...v1.8.0)

### Features

* **api:** api update ([1c4da70](https://github.com/context-dot-dev/context-typescript-sdk/commit/1c4da708db65f43aa1e0402a0d7d2b4f061c9749))
* **api:** api update ([e368c79](https://github.com/context-dot-dev/context-typescript-sdk/commit/e368c79a0bec2c0247f4ccaede2632aa788407ae))

## 1.7.0 (2026-04-24)

Full Changelog: [v1.6.0...v1.7.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.6.0...v1.7.0)

### Features

* **api:** api update ([9a1b36c](https://github.com/context-dot-dev/context-typescript-sdk/commit/9a1b36c2b93c3192bf1a514b9fccfb92d406889a))

## 1.6.0 (2026-04-23)

Full Changelog: [v1.5.0...v1.6.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.5.0...v1.6.0)

### Features

* **api:** api update ([041a278](https://github.com/context-dot-dev/context-typescript-sdk/commit/041a2782121b92c607943ce298c8f4792715352f))
* **api:** api update ([28ef58f](https://github.com/context-dot-dev/context-typescript-sdk/commit/28ef58fb47b258bc92c9889856320bf6ebe76fd2))
* **api:** api update ([2c5c869](https://github.com/context-dot-dev/context-typescript-sdk/commit/2c5c869e90f993f61bf8edb23a7fc8195388df8e))


### Chores

* **internal:** more robust bootstrap script ([877cd63](https://github.com/context-dot-dev/context-typescript-sdk/commit/877cd63e7e9971fdbfe0b9208c41e2839376f88c))
* **internal:** update docs ordering ([cb90d70](https://github.com/context-dot-dev/context-typescript-sdk/commit/cb90d70bfcfcfe4273932d6e2e36be277961ff34))

## 1.5.0 (2026-04-19)

Full Changelog: [v1.4.0...v1.5.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.4.0...v1.5.0)

### Features

* **api:** api update ([7629336](https://github.com/context-dot-dev/context-typescript-sdk/commit/7629336a0f4cd5ade69ef6e23b82db917e9a6ea0))
* **api:** api update ([bf2c08c](https://github.com/context-dot-dev/context-typescript-sdk/commit/bf2c08cb781319c385e1534b0ee0a1d0243b3258))
* **api:** api update ([a844d17](https://github.com/context-dot-dev/context-typescript-sdk/commit/a844d1709febab6c78987678931c3d9dbe7989ac))
* **api:** api update ([b0547a0](https://github.com/context-dot-dev/context-typescript-sdk/commit/b0547a0fde4e3df57d7cb0e5747dc8fe02611180))
* **api:** api update ([194e338](https://github.com/context-dot-dev/context-typescript-sdk/commit/194e3384994e16ba9bde08641055b831e166a2d9))
* **api:** api update ([0709d4e](https://github.com/context-dot-dev/context-typescript-sdk/commit/0709d4e93cdbef889d95e2f884675e33b7b61ae3))
* **api:** api update ([6e803b3](https://github.com/context-dot-dev/context-typescript-sdk/commit/6e803b3e8124477ae99341276cb140cc8045d2ba))
* **api:** api update ([221b1bb](https://github.com/context-dot-dev/context-typescript-sdk/commit/221b1bba32427f9eb632e2817a75c492feb30c04))
* **api:** api update ([803b286](https://github.com/context-dot-dev/context-typescript-sdk/commit/803b2865aafd1fb3fe0072bbe6b5a984a26ac4b7))
* **api:** api update ([0787993](https://github.com/context-dot-dev/context-typescript-sdk/commit/07879938e28598f1e72b16984521835ba079f674))
* **api:** api update ([4fa2550](https://github.com/context-dot-dev/context-typescript-sdk/commit/4fa255056846c26a9a6115fb4b8cbf670c5a3231))
* **api:** api update ([05e1dab](https://github.com/context-dot-dev/context-typescript-sdk/commit/05e1dabe2bf651b0b484db1ccbedd7ca3667f97f))
* **api:** api update ([ddcb928](https://github.com/context-dot-dev/context-typescript-sdk/commit/ddcb92867be6f60d976eb26a1a35cedf5235c851))
* **api:** api update ([e5ee2d5](https://github.com/context-dot-dev/context-typescript-sdk/commit/e5ee2d54006fcd865a8c89865705aaf06183aefe))
* **api:** manual updates ([ff2bb99](https://github.com/context-dot-dev/context-typescript-sdk/commit/ff2bb9931a49f5a0dd3a8e05f215b0d7914a3630))
* **api:** manual updates ([7055059](https://github.com/context-dot-dev/context-typescript-sdk/commit/705505907b2f7f99a98131cb48fdb15f430755d0))
* **api:** manual updates ([5876aff](https://github.com/context-dot-dev/context-typescript-sdk/commit/5876aff2e79f476e678a696a9ebae67665c75ebb))
* **api:** manual updates ([05440e4](https://github.com/context-dot-dev/context-typescript-sdk/commit/05440e47a7aefd75030cf29198d0823258e3361e))


### Chores

* **internal:** show error causes in MCP servers when running in local mode ([c68ea4c](https://github.com/context-dot-dev/context-typescript-sdk/commit/c68ea4cf8f32414a6966918313bd4f2032b320e9))

## 1.4.0 (2026-04-09)

Full Changelog: [v1.3.0...v1.4.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.3.0...v1.4.0)

### Features

* **api:** api update ([00211db](https://github.com/context-dot-dev/context-typescript-sdk/commit/00211dbdc84a2167ac49ce7cedacb28c7743d8af))
* **api:** api update ([d4416f9](https://github.com/context-dot-dev/context-typescript-sdk/commit/d4416f9292d9a8ae6c2016d01731d0441fab59c2))
* **api:** api update ([78842c0](https://github.com/context-dot-dev/context-typescript-sdk/commit/78842c0a3533c40e1937fb78841013c9cc85925a))


### Chores

* **internal:** codegen related update ([14914b3](https://github.com/context-dot-dev/context-typescript-sdk/commit/14914b3fd7dbf78eb0a07dc16e33dfeeda6f2d31))
* **internal:** fix MCP server import ordering ([642d570](https://github.com/context-dot-dev/context-typescript-sdk/commit/642d570ff5484b1f5a0a36692ee525e741703efc))
* **mcp-server:** increase local docs search result count from 5 to 10 ([679128a](https://github.com/context-dot-dev/context-typescript-sdk/commit/679128abd18b28aac48c144d75868ea3f067bbaf))

## 1.3.0 (2026-04-04)

Full Changelog: [v1.2.0...v1.3.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.2.0...v1.3.0)

### Features

* **api:** manual updates ([a10ea99](https://github.com/context-dot-dev/context-typescript-sdk/commit/a10ea991a4f2518d2105c1ad8932329a20db11f0))

## 1.2.0 (2026-04-03)

Full Changelog: [v1.1.0...v1.2.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.1.0...v1.2.0)

### Features

* **api:** api update ([c931051](https://github.com/context-dot-dev/context-typescript-sdk/commit/c931051a1454a44794d666b7a2695d2683cacc09))


### Chores

* **internal:** fix MCP docker image builds in yarn projects ([d7023c7](https://github.com/context-dot-dev/context-typescript-sdk/commit/d7023c786b668d3afc62d151698bd05d0ab35f56))
* **internal:** improve local docs search for MCP servers ([2a5884c](https://github.com/context-dot-dev/context-typescript-sdk/commit/2a5884cf913182d4cb05e5cc3a9a86f9a74aea47))
* **internal:** improve local docs search for MCP servers ([6c0fe3f](https://github.com/context-dot-dev/context-typescript-sdk/commit/6c0fe3fb873609517518ce1b0b5d5a9c1a788d62))
* **internal:** support type annotations when running MCP in local execution mode ([1b6f120](https://github.com/context-dot-dev/context-typescript-sdk/commit/1b6f1206b80413ac77ab7be9b471525323cb3efc))
* **internal:** use link instead of file in MCP server package.json files ([dbabdac](https://github.com/context-dot-dev/context-typescript-sdk/commit/dbabdac818620983c0d464313aea3f8efa854772))
* **mcp-server:** add support for session id, forward client info ([bb8cffe](https://github.com/context-dot-dev/context-typescript-sdk/commit/bb8cffe6ec501635c5c90206e2578f626ae11949))
* **mcp-server:** log client info ([ae415f7](https://github.com/context-dot-dev/context-typescript-sdk/commit/ae415f745c8e24bc82b42ade8be3b5d43925422f))

## 1.1.0 (2026-03-28)

Full Changelog: [v1.0.1...v1.1.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.0.1...v1.1.0)

### Features

* **api:** api update ([a2de140](https://github.com/context-dot-dev/context-typescript-sdk/commit/a2de140e3c6fc84fc1ac6ba0687791ebd240442a))
* **api:** api update ([5a78e41](https://github.com/context-dot-dev/context-typescript-sdk/commit/5a78e4152accbe64cb41dbc43f057132fd651b44))


### Chores

* **ci:** escape input path in publish-npm workflow ([bb90d39](https://github.com/context-dot-dev/context-typescript-sdk/commit/bb90d39c47c8eb13a337507ffc03ccef93db197b))
* **internal:** codegen related update ([c658fd1](https://github.com/context-dot-dev/context-typescript-sdk/commit/c658fd1b8f7270e2d54c9aed39b59b67b165c496))
* **internal:** support custom-instructions-path flag in MCP servers ([34b0150](https://github.com/context-dot-dev/context-typescript-sdk/commit/34b0150e4887578596139019d36b045a6b09cc88))
* **internal:** support local docs search in MCP servers ([118d95d](https://github.com/context-dot-dev/context-typescript-sdk/commit/118d95dc88b884f3210f5be2c36335eb2f728a49))

## 1.0.1 (2026-03-25)

Full Changelog: [v1.0.0...v1.0.1](https://github.com/context-dot-dev/context-typescript-sdk/compare/v1.0.0...v1.0.1)

### Chores

* update SDK settings ([3b9412d](https://github.com/context-dot-dev/context-typescript-sdk/commit/3b9412de445316f63aa3424ef068ec1657de9d48))

## 1.0.0 (2026-03-25)

Full Changelog: [v0.5.0...v1.0.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v0.5.0...v1.0.0)

### Features

* **api:** api update ([8da6d0e](https://github.com/context-dot-dev/context-typescript-sdk/commit/8da6d0e906cf46e0ec0e1098bef653e2691baae6))

## 0.5.0 (2026-03-25)

Full Changelog: [v0.4.0...v0.5.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v0.4.0...v0.5.0)

### Features

* **api:** api update ([96fee52](https://github.com/context-dot-dev/context-typescript-sdk/commit/96fee528db4dbb0205268e59ea973c8c02bcdc1c))

## 0.4.0 (2026-03-25)

Full Changelog: [v0.3.1...v0.4.0](https://github.com/context-dot-dev/context-typescript-sdk/compare/v0.3.1...v0.4.0)

### Features

* **api:** api update ([dc135a5](https://github.com/context-dot-dev/context-typescript-sdk/commit/dc135a5c4a01de856d7ee19efa958af62ff4e132))
* **api:** api update ([50c0ae4](https://github.com/context-dot-dev/context-typescript-sdk/commit/50c0ae45d4f06facdbb47a61500eb64784eec547))
* **api:** manual updates ([7cb981d](https://github.com/context-dot-dev/context-typescript-sdk/commit/7cb981dbb19152fc272b33b119a7099410e48c50))
* **api:** manual updates ([6f77533](https://github.com/context-dot-dev/context-typescript-sdk/commit/6f77533b4bdf4ca48092d378f883d01f8142a779))
* **api:** manual updates ([b1780ab](https://github.com/context-dot-dev/context-typescript-sdk/commit/b1780abcb9b87f3c940e7bff49651dfa6a78efa5))


### Chores

* **internal:** support x-stainless-mcp-client-permissions headers in MCP servers ([4676c22](https://github.com/context-dot-dev/context-typescript-sdk/commit/4676c2225c175647bcaaa336c45f770b5973dc52))
* **internal:** tweak CI branches ([f9c3d86](https://github.com/context-dot-dev/context-typescript-sdk/commit/f9c3d8651c90cbbb454cd8d8c22de1fcc1830704))
* sync repo ([19ef94c](https://github.com/context-dot-dev/context-typescript-sdk/commit/19ef94cb1c75159e8dead8d21fa38a360d127be9))
* update SDK settings ([bacb300](https://github.com/context-dot-dev/context-typescript-sdk/commit/bacb30007ccdb47aed126e558100d5ab5e5043f3))

## 0.3.1 (2026-03-25)

Full Changelog: [v0.3.0...v0.3.1](https://github.com/context-dot-dev/typescript-sdk/compare/v0.3.0...v0.3.1)

### Chores

* sync repo ([0a626d0](https://github.com/context-dot-dev/typescript-sdk/commit/0a626d077271a137e22ae4af10cb476e1c51106c))
* update SDK settings ([8df9c93](https://github.com/context-dot-dev/typescript-sdk/commit/8df9c93e45ceac008134e78f1d307694ecfd72e0))

## 0.3.0 (2026-03-18)

Full Changelog: [v0.2.0...v0.3.0](https://github.com/brand-dot-dev/context-typescript-sdk/compare/v0.2.0...v0.3.0)

### Features

* **api:** api update ([dc135a5](https://github.com/brand-dot-dev/context-typescript-sdk/commit/dc135a5c4a01de856d7ee19efa958af62ff4e132))
* **api:** manual updates ([7cb981d](https://github.com/brand-dot-dev/context-typescript-sdk/commit/7cb981dbb19152fc272b33b119a7099410e48c50))
* **api:** manual updates ([6f77533](https://github.com/brand-dot-dev/context-typescript-sdk/commit/6f77533b4bdf4ca48092d378f883d01f8142a779))

## 0.2.0 (2026-03-18)

Full Changelog: [v0.1.0...v0.2.0](https://github.com/brand-dot-dev/context-typescript-sdk/compare/v0.1.0...v0.2.0)

### Features

* **api:** api update ([50c0ae4](https://github.com/brand-dot-dev/context-typescript-sdk/commit/50c0ae45d4f06facdbb47a61500eb64784eec547))


### Chores

* **internal:** support x-stainless-mcp-client-permissions headers in MCP servers ([4676c22](https://github.com/brand-dot-dev/context-typescript-sdk/commit/4676c2225c175647bcaaa336c45f770b5973dc52))
* **internal:** tweak CI branches ([f9c3d86](https://github.com/brand-dot-dev/context-typescript-sdk/commit/f9c3d8651c90cbbb454cd8d8c22de1fcc1830704))

## 0.1.0 (2026-03-14)

Full Changelog: [v0.0.1...v0.1.0](https://github.com/brand-dot-dev/context-typescript-sdk/compare/v0.0.1...v0.1.0)

### Features

* **api:** manual updates ([b1780ab](https://github.com/brand-dot-dev/context-typescript-sdk/commit/b1780abcb9b87f3c940e7bff49651dfa6a78efa5))
