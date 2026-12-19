// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

/**
 * Search 1 billion people, or turn a work email or profile URL into a full professional profile.
 */
export class People extends APIResource {
  /**
   * Turn a work email, profile URL, or name into a full professional profile, with
   * work history, education, and a match score from 0 to 100.
   *
   * You always get the best candidate, even a weak one, so set a score threshold.
   * `not_found` results are free.
   *
   * @example
   * ```ts
   * const response = await client.people.enrich({
   *   company: {
   *     name: 'Analytical Engines',
   *     domain: 'analyticalengines.example',
   *   },
   *   name: { first: 'Ada', last: 'Lovelace' },
   *   social_urls: [
   *     'https://www.linkedin.com/in/ada-lovelace/',
   *   ],
   * });
   * ```
   */
  enrich(body: PersonEnrichParams, options?: RequestOptions): APIPromise<PersonEnrichResponse> {
    return this._client.post('/people/enrich', { body, ...options });
  }

  /**
   * Search 1 billion people in plain language, such as
   * `VPs of sales at solar companies in California`, or with exact filters. Get
   * their role, employer, skills, and profiles.
   *
   * Pages with no matches are free.
   *
   * @example
   * ```ts
   * const response = await client.people.search({
   *   query: 'VPs of sales at solar companies in California',
   * });
   * ```
   */
  search(body: PersonSearchParams, options?: RequestOptions): APIPromise<PersonSearchResponse> {
    return this._client.post('/people/search', { body, ...options });
  }
}

export interface PersonEnrichResponse {
  /**
   * The best-matching person, with an identity-match score.
   */
  match:
    | PersonEnrichResponse.PersonEnrichmentCandidateMatch
    | PersonEnrichResponse.PersonEnrichmentNotFoundMatch;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: PersonEnrichResponse.KeyMetadata;

  /**
   * `true` when time ran out, so only the fields that finished are included.
   */
  partial?: boolean;
}

export namespace PersonEnrichResponse {
  /**
   * The best-matching person, with an identity-match score.
   */
  export interface PersonEnrichmentCandidateMatch {
    /**
     * Profile of the matched person.
     */
    person: PersonEnrichmentCandidateMatch.Person;

    /**
     * Match score from 0 to 100. Higher is stronger; weak candidates are still
     * returned.
     */
    score: number;

    /**
     * Always `candidate` for a match.
     */
    status: 'candidate';
  }

  export namespace PersonEnrichmentCandidateMatch {
    /**
     * Profile of the matched person.
     */
    export interface Person {
      /**
       * Whether the person's current role is known. `present` means `current_role` is
       * filled in, `none` means every role has ended, and `unknown` means it couldn't be
       * confirmed either way.
       */
      current_role_status: 'present' | 'none' | 'unknown';

      /**
       * Education history.
       */
      education: Array<Person.Education>;

      /**
       * Work history. Each entry has the same fields as `current_role`.
       */
      experience: Array<Person.Experience>;

      /**
       * Professional skills.
       */
      skills: Array<string>;

      /**
       * Public profile URLs for the person.
       */
      social_urls: Array<string>;

      /**
       * Other websites associated with the person.
       */
      website_urls: Array<string>;

      /**
       * URL of the hosted profile picture. Omitted with zero data retention.
       */
      avatar_url?: string;

      /**
       * Short bio from the person's profile.
       */
      bio?: string;

      /**
       * When Context.dev last refreshed the profile.
       */
      checked_at?: string;

      /**
       * The person's current job. See `current_role_status` when it is missing.
       */
      current_role?: Person.CurrentRole;

      /**
       * Email address of the person.
       */
      email?: string;

      /**
       * When the profile last changed at its sources. Omitted when unknown.
       */
      last_updated?: string;

      /**
       * Where the person is based.
       */
      location?: Person.Location;

      /**
       * Name of the person.
       */
      name?: Person.Name;
    }

    export namespace Person {
      export interface Education {
        /**
         * School or university.
         */
        institution: Education.Institution;

        /**
         * Degree or qualification.
         */
        degree?: string;

        /**
         * Description of the studies.
         */
        description?: string;

        /**
         * When the studies ended.
         */
        end_date?: Education.EndDate;

        /**
         * Subject or major studied.
         */
        field_of_study?: string;

        /**
         * When the studies started.
         */
        start_date?: Education.StartDate;
      }

      export namespace Education {
        /**
         * School or university.
         */
        export interface Institution {
          /**
           * Name of the organization.
           */
          name: string;

          /**
           * Website domain of the organization. Omitted when unknown.
           */
          domain?: string;
        }

        /**
         * When the studies ended.
         */
        export interface EndDate {
          /**
           * Four-digit year.
           */
          year: number;

          /**
           * Day of the month. Omitted when unknown.
           */
          day?: number;

          /**
           * Month. Omitted when unknown.
           */
          month?: number;
        }

        /**
         * When the studies started.
         */
        export interface StartDate {
          /**
           * Four-digit year.
           */
          year: number;

          /**
           * Day of the month. Omitted when unknown.
           */
          day?: number;

          /**
           * Month. Omitted when unknown.
           */
          month?: number;
        }
      }

      export interface Experience {
        /**
         * Employer for this role.
         */
        organization: Experience.Organization;

        /**
         * Job title.
         */
        title: string;

        /**
         * Description of the role.
         */
        description?: string;

        /**
         * When the role ended.
         */
        end_date?: Experience.EndDate;

        /**
         * Whether the person still holds this role.
         */
        is_current?: boolean;

        /**
         * Where the role is based.
         */
        location?: string;

        /**
         * When the role started.
         */
        start_date?: Experience.StartDate;
      }

      export namespace Experience {
        /**
         * Employer for this role.
         */
        export interface Organization {
          /**
           * Name of the organization.
           */
          name: string;

          /**
           * Website domain of the organization. Omitted when unknown.
           */
          domain?: string;
        }

        /**
         * When the role ended.
         */
        export interface EndDate {
          /**
           * Four-digit year.
           */
          year: number;

          /**
           * Day of the month. Omitted when unknown.
           */
          day?: number;

          /**
           * Month. Omitted when unknown.
           */
          month?: number;
        }

        /**
         * When the role started.
         */
        export interface StartDate {
          /**
           * Four-digit year.
           */
          year: number;

          /**
           * Day of the month. Omitted when unknown.
           */
          day?: number;

          /**
           * Month. Omitted when unknown.
           */
          month?: number;
        }
      }

      /**
       * The person's current job. See `current_role_status` when it is missing.
       */
      export interface CurrentRole {
        /**
         * Employer for this role.
         */
        organization: CurrentRole.Organization;

        /**
         * Job title.
         */
        title: string;

        /**
         * Description of the role.
         */
        description?: string;

        /**
         * When the role ended.
         */
        end_date?: CurrentRole.EndDate;

        /**
         * Whether the person still holds this role.
         */
        is_current?: boolean;

        /**
         * Where the role is based.
         */
        location?: string;

        /**
         * When the role started.
         */
        start_date?: CurrentRole.StartDate;
      }

      export namespace CurrentRole {
        /**
         * Employer for this role.
         */
        export interface Organization {
          /**
           * Name of the organization.
           */
          name: string;

          /**
           * Website domain of the organization. Omitted when unknown.
           */
          domain?: string;
        }

        /**
         * When the role ended.
         */
        export interface EndDate {
          /**
           * Four-digit year.
           */
          year: number;

          /**
           * Day of the month. Omitted when unknown.
           */
          day?: number;

          /**
           * Month. Omitted when unknown.
           */
          month?: number;
        }

        /**
         * When the role started.
         */
        export interface StartDate {
          /**
           * Four-digit year.
           */
          year: number;

          /**
           * Day of the month. Omitted when unknown.
           */
          day?: number;

          /**
           * Month. Omitted when unknown.
           */
          month?: number;
        }
      }

      /**
       * Where the person is based.
       */
      export interface Location {
        /**
         * City.
         */
        city?: string;

        /**
         * Country name.
         */
        country?: string;

        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code?: string;

        /**
         * Location as a single display string.
         */
        display?: string;

        /**
         * State, province, or region.
         */
        region?: string;
      }

      /**
       * Name of the person.
       */
      export interface Name {
        /**
         * First or given name.
         */
        first?: string;

        /**
         * Full name.
         */
        full?: string;

        /**
         * Last or family name.
         */
        last?: string;
      }
    }
  }

  /**
   * No usable candidate was found.
   */
  export interface PersonEnrichmentNotFoundMatch {
    /**
     * Always `null`.
     */
    person: null;

    /**
     * Always `null`.
     */
    score: null;

    /**
     * Always `not_found` when no candidate exists.
     */
    status: 'not_found';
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
}

export interface PersonSearchResponse {
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * Up to 10 matching people, most relevant first.
   */
  results: Array<PersonSearchResponse.Result>;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: PersonSearchResponse.KeyMetadata;

  /**
   * Pass as `cursor` to fetch the next page. `null` on the last page.
   */
  next_cursor?: string | null;
}

export namespace PersonSearchResponse {
  /**
   * A person who matches your search. Unknown details are `null` or empty lists.
   */
  export interface Result {
    /**
     * What the person does.
     */
    description: string | null;

    /**
     * Whether the person is currently a founder or co-founder. `null` when unknown.
     */
    is_founder: boolean | null;

    /**
     * Where the person lives.
     */
    location: Result.Location;

    /**
     * Full name.
     */
    name: string | null;

    /**
     * Public profile URLs. Send one to `POST /people/enrich` as `social_urls` for the
     * full profile.
     */
    profiles: Array<string>;

    /**
     * The person's current role.
     */
    role: Result.Role;

    /**
     * Schools attended.
     */
    schools: Array<string>;

    /**
     * Professional skills.
     */
    skills: Array<string>;

    /**
     * Years of professional experience. `null` when unknown.
     */
    years_of_experience: number | null;

    /**
     * How well the person matches the query. Returned only in `ultra` mode.
     */
    match?: Result.Match;
  }

  export namespace Result {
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

    /**
     * How well the person matches the query. Returned only in `ultra` mode.
     */
    export interface Match {
      /**
       * How well the person matches the query, from 0 to 1.
       */
      confidence: number;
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
}

export interface PersonEnrichParams {
  /**
   * Company associated with the person. Send a `name`, a `domain`, or both.
   */
  company?: PersonEnrichParams.Company;

  /**
   * Education history to help distinguish people with similar names.
   */
  education?: Array<PersonEnrichParams.Education>;

  /**
   * Work email address of the person. Free and disposable email providers
   * return 422.
   */
  email?: string;

  /**
   * Location associated with the person. Send at least one of `city`, `region`, or
   * `country`.
   */
  location?: PersonEnrichParams.Location;

  /**
   * Name of the person. Without an email or profile URL, send `first`, `last`, and
   * `company`, `education`, or `location`.
   */
  name?: PersonEnrichParams.Name;

  /**
   * Public profile URLs for the person. One is enough to identify them.
   */
  social_urls?: Array<string>;

  /**
   * Labels for this request. Filter usage and logs by them in the dashboard or with
   * `GET /org/logs`.
   */
  tags?: Array<string>;

  /**
   * How long to wait, and what to return when time runs out.
   */
  timeoutOpts?: PersonEnrichParams.TimeoutOpts;

  /**
   * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless
   * your organization has ZDR.
   */
  zdr?: 'enabled' | 'disabled';
}

export namespace PersonEnrichParams {
  /**
   * Company associated with the person. Send a `name`, a `domain`, or both.
   */
  export interface Company {
    /**
     * Website domain of a company associated with the person.
     */
    domain?: string;

    /**
     * Name of a company associated with the person.
     */
    name?: string;
  }

  export interface Education {
    /**
     * Degree or qualification earned.
     */
    degree?: string;

    /**
     * Subject or major studied.
     */
    field_of_study?: string;

    /**
     * Four-digit graduation year.
     */
    graduation_year?: number;

    /**
     * School or university, identified by name or domain.
     */
    institution?: Education.Institution;
  }

  export namespace Education {
    /**
     * School or university, identified by name or domain.
     */
    export interface Institution {
      /**
       * Website domain of the school or university.
       */
      domain?: string;

      /**
       * Name of the school or university.
       */
      name?: string;
    }
  }

  /**
   * Location associated with the person. Send at least one of `city`, `region`, or
   * `country`.
   */
  export interface Location {
    /**
     * City associated with the person.
     */
    city?: string;

    /**
     * Country associated with the person.
     */
    country?: string;

    /**
     * State, province, or region associated with the person.
     */
    region?: string;
  }

  /**
   * Name of the person. Without an email or profile URL, send `first`, `last`, and
   * `company`, `education`, or `location`.
   */
  export interface Name {
    /**
     * First or given name.
     */
    first?: string;

    /**
     * Last or family name.
     */
    last?: string;
  }

  /**
   * How long to wait, and what to return when time runs out.
   */
  export interface TimeoutOpts {
    /**
     * Time limit in milliseconds.
     */
    milliseconds: number;

    /**
     * `fail` returns 408 at the deadline. `return-partial` returns whatever finished
     * in time.
     */
    behavior?: 'fail' | 'return-partial';
  }
}

export type PersonSearchParams = PersonSearchParams.Semantic | PersonSearchParams.Explicit;

export declare namespace PersonSearchParams {
  export interface Semantic {
    /**
     * Describe the people you want, in plain language. Up to 500 characters in `fast`
     * mode and 5000 in `ultra` mode.
     */
    query: string;

    /**
     * `next_cursor` from the previous page. Keep the same `query`, `mode`, and
     * `filters`.
     */
    cursor?: string;

    /**
     * Filters every result must match.
     */
    filters?: Semantic.Filters;

    /**
     * `fast` (10 credits) matches role, location, and background. `ultra` (50 credits)
     * checks every person against each part of your query and adds a `match` score. It
     * can take up to 30 seconds, so set your client timeout to match.
     */
    mode?: 'fast' | 'ultra';

    /**
     * Labels for this request. Filter usage and logs by them in the dashboard or with
     * `GET /org/logs`.
     */
    tags?: Array<string>;

    /**
     * Search from a plain-language description.
     */
    type?: 'semantic';

    /**
     * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless
     * your organization has ZDR.
     */
    zdr?: 'enabled' | 'disabled';
  }

  export namespace Semantic {
    /**
     * Filters every result must match.
     */
    export interface Filters {
      /**
       * Only return people who live in these countries, as ISO 3166-1 alpha-2 codes such
       * as `US`.
       */
      countries?: Array<string>;

      /**
       * Maximum years of professional experience.
       */
      years_of_experience_max?: number;

      /**
       * Minimum years of professional experience.
       */
      years_of_experience_min?: number;
    }
  }

  export interface Explicit {
    /**
     * Search with exact filters. Every result matches all of them.
     */
    type: 'explicit';

    /**
     * Cities people live in.
     */
    cities?: Array<string>;

    /**
     * Website domains of current employers to include, such as `stripe.com`.
     */
    company_domains?: Array<string>;

    /**
     * Countries people live in, as ISO 3166-1 alpha-2 codes such as `US`.
     */
    countries?: Array<string>;

    /**
     * `next_cursor` from the previous page. Keep the same filters.
     */
    cursor?: string;

    /**
     * Website domains of current employers to exclude.
     */
    excluded_company_domains?: Array<string>;

    /**
     * Job functions of the current role.
     */
    functions?: Array<
      | 'accounting'
      | 'administrative'
      | 'advertising'
      | 'analyst'
      | 'art_creative'
      | 'business_development'
      | 'consulting'
      | 'customer_service'
      | 'design'
      | 'distribution'
      | 'education'
      | 'engineering'
      | 'finance'
      | 'general_business'
      | 'health_care_provider'
      | 'human_resources'
      | 'information_technology'
      | 'legal'
      | 'management'
      | 'manufacturing'
      | 'marketing'
      | 'other'
      | 'product_management'
      | 'production'
      | 'project_management'
      | 'public_relations'
      | 'purchasing'
      | 'quality_assurance'
      | 'research'
      | 'sales'
      | 'science'
      | 'strategy_planning'
      | 'supply_chain'
      | 'training'
      | 'writing_editing'
    >;

    /**
     * States or provinces people live in, by full name, such as `California`.
     */
    regions?: Array<string>;

    /**
     * Seniority levels of the current role.
     */
    seniorities?: Array<
      'internship' | 'entry_level' | 'associate' | 'mid_senior_level' | 'director' | 'executive'
    >;

    /**
     * Skills listed on the profile; any one matches.
     */
    skills?: Array<string>;

    /**
     * Labels for this request. Filter usage and logs by them in the dashboard or with
     * `GET /org/logs`.
     */
    tags?: Array<string>;

    /**
     * Current job titles. A title matches when it contains every word of an entry, so
     * `vp sales` matches `VP of Sales, EMEA`.
     */
    titles?: Array<string>;

    /**
     * Maximum years of professional experience.
     */
    years_of_experience_max?: number;

    /**
     * Minimum years of professional experience.
     */
    years_of_experience_min?: number;

    /**
     * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless
     * your organization has ZDR.
     */
    zdr?: 'enabled' | 'disabled';
  }
}

export declare namespace People {
  export {
    type PersonEnrichResponse as PersonEnrichResponse,
    type PersonSearchResponse as PersonSearchResponse,
    type PersonEnrichParams as PersonEnrichParams,
    type PersonSearchParams as PersonSearchParams,
  };
}
