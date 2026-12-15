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
}

export namespace SearchResponse {
  export interface Result {
    /**
     * Short summary of the result.
     */
    description: string;

    /**
     * Records describing the result (`self`) or referenced by it (`mention`). Multiple
     * records can share a type. Omitted details were not provided, `null` means
     * unknown, and an empty list means no known entries. Skip types you do not
     * recognize.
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
     * A company with its name and any available business details.
     */
    export interface SearchCompanyEntity {
      /**
       * Company name or, if unavailable, its domain.
       */
      name: string;

      /**
       * `self` describes the result itself. A `mention` is a record referenced by the
       * result.
       */
      relation: 'self' | 'mention';

      /**
       * Always `company`.
       */
      type: 'company';

      /**
       * Stable identifier for the record. Always present for `self`. An unresolved
       * mention has no ID.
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
         * Count including rounds of unknown type. Can exceed the length of `rounds`.
         */
        round_count: number;

        /**
         * Rounds of known type. Only a uniquely matched latest round can include an
         * amount.
         */
        rounds: Array<Funding.Round>;

        /**
         * Most recent round with a known type. `null` when no such round is known.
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
           * Round size in US dollars. `null` when unavailable in search, even if disclosed.
           */
          amount_usd?: number | null;

          /**
           * Whether the round is the `initial` financing or an `extension`. `null` when
           * unknown.
           */
          phase?: 'initial' | 'extension' | null;
        }

        /**
         * Most recent round with a known type. `null` when no such round is known.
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
           * Round size in US dollars. `null` when unavailable in search, even if disclosed.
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
     * A person with their name and any available professional details.
     */
    export interface SearchPersonEntity {
      /**
       * Full name.
       */
      name: string;

      /**
       * `self` describes the result itself. A `mention` is a record referenced by the
       * result.
       */
      relation: 'self' | 'mention';

      /**
       * Always `person`.
       */
      type: 'person';

      /**
       * Stable identifier for the record. Always present for `self`. An unresolved
       * mention has no ID.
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
       * Public professional profile URLs. Send one to `POST /people/enrich` as
       * `social_urls` for the full profile.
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
     * A paper with its title and any available metadata. The full text URL and format
     * are included together when available.
     */
    export interface SearchPaperEntity {
      /**
       * `self` describes the result itself. A `mention` is a record referenced by the
       * result.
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
       * Stable identifier for the record. Always present for `self`. An unresolved
       * mention has no ID.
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
       * Passage that matches the query, or the opening passage when the query is only a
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
  }
}

export interface SearchParams {
  /**
   * What to search for, in plain language.
   */
  query: string;

  /**
   * Send the previous page's `next_cursor` with the same `query`, `index`, and
   * `limit` to fetch the next page.
   */
  cursor?: string;

  /**
   * Where to search. `id` picks the index; the other fields are that index's
   * filters. Defaults to `{ "id": "web" }`.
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
   * Access policy IDs to apply; each URL must pass all of them. Requires access
   * policies enabled for your organization; otherwise returns
   * `ACCESS_POLICIES_NOT_ENABLED`.
   */
  policies?: Array<string>;

  /**
   * Labels for this request. Filter usage and request logs by them in the dashboard
   * or with `GET /org/logs`.
   */
  tags?: Array<string>;

  /**
   * Request deadline. The request fails with 408 when it passes.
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
     * The open web: pages, articles, papers, and docs. Queries up to 500 characters.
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
     * Also return the passages of each result that best match your query. Send `{}`
     * for the defaults.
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
       * Earliest publish date, inclusive, as an ISO 8601 date or date-time such as
       * `2026-11-01`.
       */
      from?: (string & {}) | (string & {});

      /**
       * Latest publish date, inclusive, as an ISO 8601 date or date-time. A date alone
       * includes that whole day (UTC).
       */
      to?: (string & {}) | (string & {});
    }

    /**
     * Also return the passages of each result that best match your query. Send `{}`
     * for the defaults.
     */
    export interface Highlights {
      /**
       * Maximum combined length of the passages per result, in characters.
       */
      maxCharacters?: number;
    }
  }

  /**
   * Use at most one of `includeDomains`, `countries`, `languages`, or `types`,
   * optionally with `date`.
   */
  export interface SearchNewsIndex {
    /**
     * News articles from publishers worldwide. Queries up to 500 characters.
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
      | 'ca'
      | 'cg'
      | 'ch'
      | 'cl'
      | 'cz'
      | 'de'
      | 'fi'
      | 'fr'
      | 'gb'
      | 'hk'
      | 'il'
      | 'in'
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
      | 'us'
      | 'za'
    >;

    /**
     * Publish date range.
     */
    date?: SearchNewsIndex.Date;

    /**
     * Also return the passages of each result that best match your query. Send `{}`
     * for the defaults.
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
       * Earliest publish date, inclusive, as an ISO 8601 date or date-time such as
       * `2026-11-01`.
       */
      from?: (string & {}) | (string & {});

      /**
       * Latest publish date, inclusive, as an ISO 8601 date or date-time. A date alone
       * includes that whole day (UTC).
       */
      to?: (string & {}) | (string & {});
    }

    /**
     * Also return the passages of each result that best match your query. Send `{}`
     * for the defaults.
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
     * Research papers. Queries up to 500 characters.
     */
    id: 'scholar';

    /**
     * Publication date range. Undated papers are left out.
     */
    date?: SearchScholarIndex.Date;

    /**
     * `relevance` puts the closest matches first; `date_desc` puts the newest papers
     * first, with undated papers last. Both orders apply to the top 250 matches.
     */
    sort?: 'relevance' | 'date_desc';
  }

  export namespace SearchScholarIndex {
    /**
     * Publication date range. Undated papers are left out.
     */
    export interface Date {
      /**
       * Earliest publish date, inclusive, as an ISO 8601 date or date-time such as
       * `2026-11-01`.
       */
      from?: (string & {}) | (string & {});

      /**
       * Latest publish date, inclusive, as an ISO 8601 date or date-time. A date alone
       * includes that whole day (UTC).
       */
      to?: (string & {}) | (string & {});
    }
  }

  export interface SearchPeopleIndex {
    /**
     * Professional profiles, matched on role, company, and background.
     */
    id: 'people';

    /**
     * `fast` matches on role, location, and background in seconds, with queries up to
     * 500 characters. `ultra` checks every person against each part of your query,
     * adds a `match` score, and takes queries up to 5000 characters; it can take up to
     * 30 seconds.
     */
    mode?: 'fast' | 'ultra';
  }

  export interface SearchCompaniesIndex {
    /**
     * Company profiles with industry, size, and location.
     */
    id: 'companies';

    /**
     * `fast` returns in about 2 seconds, with queries up to 500 characters. `ultra`
     * checks every company against each part of your query and takes queries up to
     * 5000 characters; it can take up to 20 seconds.
     */
    mode?: 'fast' | 'ultra';
  }

  /**
   * Request deadline. The request fails with 408 when it passes.
   */
  export interface TimeoutOpts {
    /**
     * Deadline in milliseconds.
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
