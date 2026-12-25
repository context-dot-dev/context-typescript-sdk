// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

export interface SearchResponse {
  /**
   * Pass as `cursor` to fetch the next page. `null` on the last page, and always on
   * `web`.
   */
  next_cursor: string | null;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * Results, best match first.
   */
  results: Array<SearchResponse.Result>;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: SearchResponse.KeyMetadata;

  swarm?: SearchResponse.Swarm;
}

export namespace SearchResponse {
  export interface Result {
    /**
     * Short summary of the result.
     */
    description: string;

    /**
     * Company, person, and paper details: for the result itself (`self`) or anything
     * it references (`mention`). `null` means unknown. Skip types you don't recognize.
     */
    entities: Array<Result.SearchCompanyEntity | Result.SearchPersonEntity | Result.SearchPaperEntity>;

    /**
     * Publish date, in ISO 8601. `null` when unknown.
     */
    published_at: string | null;

    /**
     * Page title, headline, paper title, person's name, or company name.
     */
    title: string;

    /**
     * Link to the page, article, paper, LinkedIn profile, or company website.
     */
    url: string;

    /**
     * Passages of the result that best match your query. Returned when you send
     * `highlights`.
     */
    highlights?: Array<string>;
  }

  export namespace Result {
    /**
     * A company, with any business details available.
     */
    export interface SearchCompanyEntity {
      /**
       * Company name or, if unavailable, its domain.
       */
      name: string;

      /**
       * `self` describes the result itself. `mention` is something the result
       * references.
       */
      relation: 'self' | 'mention';

      /**
       * Always `company`.
       */
      type: 'company';

      /**
       * Stable ID of the record. Always present for `self`; missing for mentions that
       * couldn't be matched.
       */
      id?: string;

      /**
       * What the company does.
       */
      description?: string | null;

      /**
       * Website domain of the company.
       */
      domain?: string;

      /**
       * Employee headcount, as an exact count, a range, or both.
       */
      employees?: SearchCompanyEntity.Employees;

      /**
       * Year the company was founded.
       */
      founded_year?: number | null;

      /**
       * Funding history.
       */
      funding?: SearchCompanyEntity.Funding;

      /**
       * Where the company is headquartered.
       */
      headquarters?: SearchCompanyEntity.Headquarters;

      /**
       * Industries the company operates in.
       */
      industries?: Array<string>;

      /**
       * Operating status, such as `active`, `acquired`, or `closed`.
       */
      operating_status?: string | null;

      /**
       * Company type, such as `public_company` or `privately_held`.
       */
      organization_type?: string | null;

      /**
       * Estimated annual revenue range, in US dollars.
       */
      revenue?: SearchCompanyEntity.Revenue;

      /**
       * Social profiles of the company.
       */
      socials?: SearchCompanyEntity.Socials;

      /**
       * Known stock listings and ticker symbols.
       */
      stock_symbols?: Array<string>;
    }

    export namespace SearchCompanyEntity {
      /**
       * Employee headcount, as an exact count, a range, or both.
       */
      export interface Employees {
        /**
         * Exact employee count. `null` when unknown.
         */
        count?: number | null;

        /**
         * Upper bound of the headcount range. `null` for open-ended ranges.
         */
        max?: number | null;

        /**
         * Lower bound of the headcount range.
         */
        min?: number | null;
      }

      /**
       * Funding history.
       */
      export interface Funding {
        /**
         * Number of rounds, including those of unknown type.
         */
        round_count: number;

        /**
         * Rounds of known type. Only the latest round can include an amount.
         */
        rounds: Array<Funding.Round>;

        /**
         * Most recent round of known type. `null` when unknown.
         */
        latest_round?: Funding.LatestRound | null;

        /**
         * Current funding stage, such as `series_b`. `null` when unknown.
         */
        stage?: string | null;

        /**
         * Total disclosed funding in US dollars, including amounts missing from `rounds`.
         */
        total_usd?: number | null;
      }

      export namespace Funding {
        export interface Round {
          /**
           * Announcement date, as `YYYY-MM-DD`.
           */
          date: string;

          /**
           * Round type, such as `seed` or `series_b`.
           */
          type: string;

          /**
           * Round size in US dollars. `null` when not available.
           */
          amount_usd?: number | null;

          /**
           * Whether the round is the `initial` financing or an `extension`. `null` when
           * unknown.
           */
          phase?: 'initial' | 'extension' | null;
        }

        /**
         * Most recent round of known type. `null` when unknown.
         */
        export interface LatestRound {
          /**
           * Announcement date, as `YYYY-MM-DD`.
           */
          date: string;

          /**
           * Round type, such as `seed` or `series_b`.
           */
          type: string;

          /**
           * Round size in US dollars. `null` when not available.
           */
          amount_usd?: number | null;
        }
      }

      /**
       * Where the company is headquartered.
       */
      export interface Headquarters {
        /**
         * City.
         */
        city?: string | null;

        /**
         * ISO 3166-1 alpha-2 country code, such as `US`.
         */
        country_code?: string | null;

        /**
         * Postal code.
         */
        postal_code?: string | null;

        /**
         * State or region.
         */
        region?: string | null;

        /**
         * Street address.
         */
        street_address?: string | null;
      }

      /**
       * Estimated annual revenue range, in US dollars.
       */
      export interface Revenue {
        /**
         * High end of the annual revenue estimate, in US dollars.
         */
        max_usd?: number | null;

        /**
         * Low end of the annual revenue estimate, in US dollars.
         */
        min_usd?: number | null;
      }

      /**
       * Social profiles of the company.
       */
      export interface Socials {
        /**
         * Crunchbase profile URL. `null` when unknown.
         */
        crunchbase?: string | null;

        /**
         * Facebook page URL. `null` when unknown.
         */
        facebook?: string | null;

        /**
         * GitHub organization URL. `null` when unknown.
         */
        github?: string | null;

        /**
         * Instagram profile URL. `null` when unknown.
         */
        instagram?: string | null;

        /**
         * LinkedIn page URL. `null` when unknown.
         */
        linkedin?: string | null;

        /**
         * Wellfound profile URL. `null` when unknown.
         */
        wellfound?: string | null;

        /**
         * X (Twitter) profile URL. `null` when unknown.
         */
        x?: string | null;

        /**
         * YouTube channel URL. `null` when unknown.
         */
        youtube?: string | null;
      }
    }

    /**
     * A person, with any professional details available.
     */
    export interface SearchPersonEntity {
      /**
       * Full name.
       */
      name: string;

      /**
       * `self` describes the result itself. `mention` is something the result
       * references.
       */
      relation: 'self' | 'mention';

      /**
       * Always `person`.
       */
      type: 'person';

      /**
       * Stable ID of the record. Always present for `self`; missing for mentions that
       * couldn't be matched.
       */
      id?: string;

      /**
       * What the person does.
       */
      description?: string | null;

      /**
       * Whether the person is currently a founder or co-founder. `null` when unknown.
       */
      is_founder?: boolean | null;

      /**
       * Where the person lives.
       */
      location?: SearchPersonEntity.Location;

      /**
       * How well the person matches the query. Returned only in `ultra` mode.
       */
      match?: SearchPersonEntity.Match;

      /**
       * Public profile URLs. Send one to `POST /people/enrich` as `social_urls` for the
       * full profile.
       */
      profiles?: Array<string>;

      /**
       * The person's current role.
       */
      role?: SearchPersonEntity.Role;

      /**
       * Schools attended.
       */
      schools?: Array<string>;

      /**
       * Professional skills.
       */
      skills?: Array<string>;

      /**
       * Years of professional experience. `null` when unknown.
       */
      years_of_experience?: number | null;
    }

    export namespace SearchPersonEntity {
      /**
       * Where the person lives.
       */
      export interface Location {
        /**
         * City.
         */
        city: string | null;

        /**
         * ISO 3166-1 alpha-2 country code, such as `US`.
         */
        country_code: string | null;

        /**
         * State or region.
         */
        region: string | null;
      }

      /**
       * How well the person matches the query. Returned only in `ultra` mode.
       */
      export interface Match {
        /**
         * How well the person matches the query, from 0 to 1.
         */
        confidence: number;
      }

      /**
       * The person's current role.
       */
      export interface Role {
        /**
         * Current employer. `null` when unknown.
         */
        company: Role.Company | null;

        /**
         * Areas of responsibility, such as `sales`.
         */
        functions: Array<string>;

        /**
         * Seniority level, such as `executive`.
         */
        seniority: string | null;

        /**
         * When the role started, as `YYYY-MM-DD`.
         */
        started_on: string | null;

        /**
         * Job title.
         */
        title: string | null;
      }

      export namespace Role {
        /**
         * Current employer. `null` when unknown.
         */
        export interface Company {
          /**
           * Website domain of the company.
           */
          domain: string | null;

          /**
           * Company name.
           */
          name: string | null;
        }
      }
    }

    /**
     * A research paper, with any details available.
     */
    export interface SearchPaperEntity {
      /**
       * `self` describes the result itself. `mention` is something the result
       * references.
       */
      relation: 'self' | 'mention';

      /**
       * Title of the paper.
       */
      title: string;

      /**
       * Always `paper`.
       */
      type: 'paper';

      /**
       * Stable ID of the record. Always present for `self`; missing for mentions that
       * couldn't be matched.
       */
      id?: string;

      /**
       * Format of the full text at `full_text_url`. `jats` is JATS XML.
       */
      full_text_format?: 'pdf' | 'html' | 'jats';

      /**
       * Direct URL of the full text.
       */
      full_text_url?: string;

      /**
       * When the paper was published. `null` when unknown.
       */
      published_at?: string | null;

      /**
       * Passage that matches your query, or the opening passage when you send only a
       * paper ID.
       */
      snippet?: string;

      /**
       * URL of the paper's landing page.
       */
      url?: string;
    }
  }

  /**
   * Credits this request used and your remaining balance.
   */
  export interface KeyMetadata {
    /**
     * Credits charged for this request.
     */
    credits_consumed: number;

    /**
     * Credits your organization has left after this request.
     */
    credits_remaining: number;

    /**
     * True when this request ran above the normal concurrency limit at 2× the usual
     * credit cost.
     */
    burst?: boolean;
  }

  export interface Swarm {
    /**
     * Share this ID across agents in the same organization. Use a new ID for each
     * research run.
     */
    id: string;

    duplicates_skipped: number;

    /**
     * No remaining candidates in this retrieval window and no next page.
     */
    exhausted: boolean;
  }
}

export interface SearchParams {
  /**
   * What to search for, in plain language. Up to 500 characters, or 5000 in `ultra`
   * mode.
   */
  query: string;

  /**
   * `next_cursor` from the previous page. Keep the same `query`, `index`, and
   * `limit`. Not available on `web`, which returns every result in one page.
   */
  cursor?: string;

  /**
   * What to search: `web`, `news`, `scholar`, `people`, or `companies`, each with
   * its own filters. Defaults to `web`.
   */
  index?:
    | SearchParams.SearchWebIndex
    | SearchParams.SearchNewsIndex
    | SearchParams.SearchScholarIndex
    | SearchParams.SearchPeopleIndex
    | SearchParams.SearchCompaniesIndex;

  /**
   * Results per page.
   */
  limit?: number;

  /**
   * IDs of access policies to apply. A URL must pass all of them. Access policies
   * must be enabled for your organization.
   */
  policies?: Array<string>;

  /**
   * Return only results not yet claimed by this swarm in the last 24 hours. Requires
   * authentication and is unavailable with zero data retention.
   */
  swarm?: SearchParams.Swarm;

  /**
   * Labels for this request. Filter usage and logs by them in the dashboard or with
   * `GET /org/logs`.
   */
  tags?: Array<string>;

  /**
   * Time limit for the request. It fails with 408 when time runs out.
   */
  timeoutOpts?: SearchParams.TimeoutOpts;

  /**
   * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless
   * your organization has ZDR.
   */
  zdr?: 'enabled' | 'disabled';
}

export namespace SearchParams {
  export interface SearchWebIndex {
    /**
     * The entire internet: pages, articles, papers, and docs. 1 credit per 10 results.
     */
    id: 'web';

    /**
     * Publish date range. Pages with no known publish date are left out.
     */
    date?: SearchWebIndex.Date;

    /**
     * Leave out results from these domains, such as `pinterest.com`.
     */
    excludeDomains?: Array<string>;

    /**
     * Also return the passages that best match your query. Send `{}` for the defaults.
     * Adds 1 credit per 10 results.
     */
    highlights?: SearchWebIndex.Highlights;

    /**
     * Only return results from these domains, such as `arxiv.org`.
     */
    includeDomains?: Array<string>;

    /**
     * Only return results in these languages, as codes such as `en` or `de`.
     */
    languages?: Array<
      | 'am'
      | 'ar'
      | 'az'
      | 'be'
      | 'bg'
      | 'bn'
      | 'ca'
      | 'ceb'
      | 'cs'
      | 'cy'
      | 'da'
      | 'de'
      | 'el'
      | 'en'
      | 'es'
      | 'et'
      | 'eu'
      | 'fa'
      | 'fi'
      | 'fr'
      | 'gu'
      | 'ha'
      | 'haw'
      | 'he'
      | 'hi'
      | 'hr'
      | 'hu'
      | 'hy'
      | 'id'
      | 'is'
      | 'it'
      | 'ja'
      | 'ka'
      | 'kk'
      | 'kn'
      | 'ko'
      | 'ku'
      | 'ky'
      | 'lo'
      | 'lt'
      | 'lv'
      | 'mk'
      | 'ml'
      | 'mn'
      | 'mr'
      | 'ms'
      | 'ne'
      | 'nl'
      | 'no'
      | 'or'
      | 'pa'
      | 'pl'
      | 'ps'
      | 'pt'
      | 'ro'
      | 'ru'
      | 'sk'
      | 'sl'
      | 'so'
      | 'sq'
      | 'sr'
      | 'sv'
      | 'sw'
      | 'ta'
      | 'te'
      | 'th'
      | 'tl'
      | 'tr'
      | 'uk'
      | 'ur'
      | 'uz'
      | 'vi'
      | 'yo'
      | 'zh'
    >;
  }

  export namespace SearchWebIndex {
    /**
     * Publish date range. Pages with no known publish date are left out.
     */
    export interface Date {
      /**
       * Earliest publish date, such as `2026-11-01`. Accepts an ISO 8601 date or
       * date-time.
       */
      from?: (string & {}) | (string & {});

      /**
       * Latest publish date, such as `2026-11-30`. A date alone includes that whole day
       * (UTC).
       */
      to?: (string & {}) | (string & {});
    }

    /**
     * Also return the passages that best match your query. Send `{}` for the defaults.
     * Adds 1 credit per 10 results.
     */
    export interface Highlights {
      /**
       * Maximum combined length of the passages per result, in characters.
       */
      maxCharacters?: number;
    }
  }

  /**
   * Filter by one of `includeDomains`, `countries`, `languages`, or `types`, plus an
   * optional `date`.
   */
  export interface SearchNewsIndex {
    /**
     * News articles from publishers worldwide. 1 credit per 10 results.
     */
    id: 'news';

    /**
     * Only return articles from publishers in these countries (up to 3), as ISO 3166-1
     * alpha-2 codes such as `us`.
     */
    countries?: Array<
      | 'ae'
      | 'ar'
      | 'au'
      | 'bg'
      | 'br'
      | 'ca'
      | 'cg'
      | 'ch'
      | 'cl'
      | 'cn'
      | 'cz'
      | 'de'
      | 'fi'
      | 'fr'
      | 'gb'
      | 'hk'
      | 'ie'
      | 'il'
      | 'in'
      | 'it'
      | 'jp'
      | 'kr'
      | 'mx'
      | 'ng'
      | 'nl'
      | 'pk'
      | 'qa'
      | 'sa'
      | 'se'
      | 'sg'
      | 'tr'
      | 'ua'
      | 'us'
      | 'za'
    >;

    /**
     * Publish date range.
     */
    date?: SearchNewsIndex.Date;

    /**
     * Also return the passages that best match your query. Send `{}` for the defaults.
     * Adds 1 credit per 10 results.
     */
    highlights?: SearchNewsIndex.Highlights;

    /**
     * Only return articles from these publisher domains (up to 3), such as
     * `reuters.com`.
     */
    includeDomains?: Array<string>;

    /**
     * Only return articles in these languages (up to 3), as codes such as `en`.
     */
    languages?: Array<
      | 'am'
      | 'ar'
      | 'az'
      | 'be'
      | 'bg'
      | 'bn'
      | 'ca'
      | 'ceb'
      | 'cs'
      | 'cy'
      | 'da'
      | 'de'
      | 'el'
      | 'en'
      | 'es'
      | 'et'
      | 'eu'
      | 'fa'
      | 'fi'
      | 'fr'
      | 'gu'
      | 'ha'
      | 'haw'
      | 'he'
      | 'hi'
      | 'hr'
      | 'hu'
      | 'hy'
      | 'id'
      | 'is'
      | 'it'
      | 'ja'
      | 'ka'
      | 'kk'
      | 'kn'
      | 'ko'
      | 'ku'
      | 'ky'
      | 'lo'
      | 'lt'
      | 'lv'
      | 'mk'
      | 'ml'
      | 'mn'
      | 'mr'
      | 'ms'
      | 'ne'
      | 'nl'
      | 'no'
      | 'or'
      | 'pa'
      | 'pl'
      | 'ps'
      | 'pt'
      | 'ro'
      | 'ru'
      | 'sk'
      | 'sl'
      | 'so'
      | 'sq'
      | 'sr'
      | 'sv'
      | 'sw'
      | 'ta'
      | 'te'
      | 'th'
      | 'tl'
      | 'tr'
      | 'uk'
      | 'ur'
      | 'uz'
      | 'vi'
      | 'yo'
      | 'zh'
    >;

    /**
     * Only return these types of coverage (up to 3), such as `press_release`.
     */
    types?: Array<'editorial' | 'press_release' | 'regulatory_filing' | 'advisory'>;
  }

  export namespace SearchNewsIndex {
    /**
     * Publish date range.
     */
    export interface Date {
      /**
       * Earliest publish date, such as `2026-11-01`. Accepts an ISO 8601 date or
       * date-time.
       */
      from?: (string & {}) | (string & {});

      /**
       * Latest publish date, such as `2026-11-30`. A date alone includes that whole day
       * (UTC).
       */
      to?: (string & {}) | (string & {});
    }

    /**
     * Also return the passages that best match your query. Send `{}` for the defaults.
     * Adds 1 credit per 10 results.
     */
    export interface Highlights {
      /**
       * Maximum combined length of the passages per result, in characters.
       */
      maxCharacters?: number;
    }
  }

  export interface SearchScholarIndex {
    /**
     * Research papers from arXiv, Europe PMC, bioRxiv, medRxiv, ChemRxiv and PubMed. 1
     * credit per 10 results.
     */
    id: 'scholar';

    /**
     * Publication date range. Undated papers are left out.
     */
    date?: SearchScholarIndex.Date;

    /**
     * `relevance` puts the closest matches first. `date_desc` puts the newest first
     * and undated papers last. Both cover the top 250 matches.
     */
    sort?: 'relevance' | 'date_desc';
  }

  export namespace SearchScholarIndex {
    /**
     * Publication date range. Undated papers are left out.
     */
    export interface Date {
      /**
       * Earliest publish date, such as `2026-11-01`. Accepts an ISO 8601 date or
       * date-time.
       */
      from?: (string & {}) | (string & {});

      /**
       * Latest publish date, such as `2026-11-30`. A date alone includes that whole day
       * (UTC).
       */
      to?: (string & {}) | (string & {});
    }
  }

  export interface SearchPeopleIndex {
    /**
     * 1 billion professional profiles. 10 credits per 10 results, or 50 in `ultra`
     * mode.
     */
    id: 'people';

    /**
     * `fast` matches role, location, and background in seconds. `ultra` checks every
     * person against each part of your query and adds a `match` score; it can take up
     * to 30 seconds.
     */
    mode?: 'fast' | 'ultra';
  }

  export interface SearchCompaniesIndex {
    /**
     * 100 million company profiles. 2 credits per 10 results, or 10 in `ultra` mode.
     */
    id: 'companies';

    /**
     * `fast` returns in about 2 seconds. `ultra` checks every company against each
     * part of your query; it can take up to 20 seconds.
     */
    mode?: 'fast' | 'ultra';
  }

  /**
   * Return only results not yet claimed by this swarm in the last 24 hours. Requires
   * authentication and is unavailable with zero data retention.
   */
  export interface Swarm {
    /**
     * Share this ID across agents in the same organization. Use a new ID for each
     * research run.
     */
    id: string;
  }

  /**
   * Time limit for the request. It fails with 408 when time runs out.
   */
  export interface TimeoutOpts {
    /**
     * Time limit in milliseconds.
     */
    milliseconds: number;

    /**
     * Only `fail` is supported: the request returns 408 at the deadline.
     */
    behavior?: 'fail';
  }
}

export declare namespace TopLevel {
  export { type SearchResponse as SearchResponse, type SearchParams as SearchParams };
}
