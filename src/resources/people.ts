// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../resource';
import { APIPromise } from '../api-promise';
import type { RequestOptions } from '../internal/request-options';

export class People extends APIResource {
  /**
   * Match a person from a work email, a profile URL, or a name with company, education, or location context, and get their profile with an identity-match score from 0 to 100. The best candidate is returned even when the match is weak, so set a score threshold for your workflow. `not_found` results are free.
   *
   * @param {PersonEnrichParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<PersonEnrichResponse>} The best candidate, even when the match is weak, or `not_found` when no usable candidate exists.
   *
   * @example
   * ```ts
   * const person = await client.people.enrich({
   *   social_urls: ['https://www.linkedin.com/in/ada-lovelace/'],
   *   name: { first: 'Ada', last: 'Lovelace' },
   *   company: { name: 'Analytical Engines', domain: 'analyticalengines.example' },
   * });
   * ```
   */
  enrich(body: PersonEnrichParams, options?: RequestOptions): APIPromise<PersonEnrichResponse> {
    return this._client.post('/people/enrich', { body, ...options });
  }

  /**
   * Find people from a plain-language description, such as `VPs of sales at solar companies in California` (`semantic`, the default), or from exact filters such as titles, location and years of experience (`explicit`). Each result includes the current role and employer, location, years of experience, skills, schools, and public profile URLs. Pages with no matches are free.
   *
   * @param {PersonSearchParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<PersonSearchResponse>} A page of people.
   *
   * @example
   * ```ts
   * const person = await client.people.search({ query: 'VPs of sales at solar companies in California' });
   * ```
   */
  search(body: PersonSearchParams, options?: RequestOptions): APIPromise<PersonSearchResponse> {
    return this._client.post('/people/search', { body, ...options });
  }
}

export interface PersonEnrichParams {
  /**
   * Public profile URLs for the person. A person-profile URL is enough to identify them without a name.
   * @minItems 1
   * @maxItems 20
   */
  social_urls?: Array<string>;
  /**
   * Name of the person. Without an email or profile URL, send both `first` and `last` plus `company`, `education`, or `location`.
   */
  name?: PersonEnrichParams.Name;
  /**
   * Work email address of the person. Free and disposable email providers return 422.
   * @format email
   * @maxLength 320
   */
  email?: string;
  /**
   * Company associated with the person. Send a `name`, a `domain`, or both.
   */
  company?: PersonEnrichParams.Company;
  /**
   * Education history to help distinguish people with similar names.
   * @minItems 1
   * @maxItems 10
   */
  education?: Array<PersonEnrichParams.Education>;
  /**
   * Location associated with the person. Send at least one of `city`, `region`, or `country`.
   */
  location?: PersonEnrichParams.Location;
  /**
   * Request deadline and what to return when it passes.
   */
  timeoutOpts?: PersonEnrichParams.TimeoutOpts;
  /**
   * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless your organization has ZDR.
   */
  zdr?: 'enabled' | 'disabled';
  /**
   * Labels for this request. Filter usage and request logs by them in the dashboard or with `GET /org/logs`.
   * @maxItems 20
   */
  tags?: Array<string>;
}

export namespace PersonEnrichParams {
  export interface Name {
    /**
     * First or given name.
     * @minLength 1
     * @maxLength 100
     */
    first?: string;
    /**
     * Last or family name.
     * @minLength 1
     * @maxLength 100
     */
    last?: string;
  }

  export interface Company {
    /**
     * Name of a company associated with the person.
     * @minLength 1
     * @maxLength 200
     */
    name?: string;
    /**
     * Website domain of a company associated with the person.
     * @minLength 1
     * @maxLength 253
     */
    domain?: string;
  }

  export interface Education {
    /**
     * School or university, identified by name or domain.
     */
    institution?: Education.Institution;
    /**
     * Degree or qualification earned.
     * @minLength 1
     * @maxLength 200
     */
    degree?: string;
    /**
     * Subject or major studied.
     * @minLength 1
     * @maxLength 200
     */
    field_of_study?: string;
    /**
     * Four-digit graduation year.
     * @minimum 1900
     * @maximum 2200
     */
    graduation_year?: number;
  }

  export namespace Education {
    export interface Institution {
      /**
       * Name of the school or university.
       * @minLength 1
       * @maxLength 200
       */
      name?: string;
      /**
       * Website domain of the school or university.
       * @minLength 1
       * @maxLength 253
       */
      domain?: string;
    }
  }

  export interface Location {
    /**
     * City associated with the person.
     * @minLength 1
     * @maxLength 200
     */
    city?: string;
    /**
     * State, province, or region associated with the person.
     * @minLength 1
     * @maxLength 200
     */
    region?: string;
    /**
     * Country associated with the person.
     * @minLength 1
     * @maxLength 200
     */
    country?: string;
  }

  export interface TimeoutOpts {
    /**
     * Deadline in milliseconds.
     * @minimum 1000
     * @maximum 300000
     */
    milliseconds: number;
    /**
     * `fail` returns 408 at the deadline. `return-partial` returns the results collected so far and marks the response as partial.
     * @default fail
     */
    behavior?: 'fail' | 'return-partial';
  }
}

export interface PersonEnrichResponse {
  match:
    | PersonEnrichResponse.PersonEnrichmentCandidateMatch
    | PersonEnrichResponse.PersonEnrichmentNotFoundMatch;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * `true` when the `timeoutOpts` deadline ended processing early. The response holds the data completed so far; unfinished fields are omitted.
   */
  partial?: boolean;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: PersonEnrichResponse.KeyMetadata;
}

export namespace PersonEnrichResponse {
  export interface PersonEnrichmentCandidateMatch {
    /**
     * Always `candidate` for a match.
     */
    status: 'candidate';
    /**
     * Identity-match score from 0 to 100. Higher is a stronger match; weak candidates are still returned.
     * @minimum 0
     * @maximum 100
     */
    score: number;
    /**
     * Profile of the matched person.
     */
    person: PersonEnrichmentCandidateMatch.Person;
  }

  export namespace PersonEnrichmentCandidateMatch {
    export interface Person {
      /**
       * Public profile URLs for the person.
       */
      social_urls: Array<string>;
      /**
       * Other websites associated with the person.
       */
      website_urls: Array<string>;
      /**
       * Whether the person's current role is known. `present` means `current_role` is filled in; `none` means the work history shows every role has ended; `unknown` means it could not be confirmed either way, so treat a missing `current_role` as unverified, not vacant.
       */
      current_role_status: 'present' | 'none' | 'unknown';
      /**
       * Work history. Each entry has the same fields as `current_role`.
       */
      experience: Array<Person.Experience>;
      /**
       * Education history.
       */
      education: Array<Person.Education>;
      /**
       * Professional skills.
       */
      skills: Array<string>;
      /**
       * Name of the person.
       */
      name?: Person.Name;
      /**
       * Email address of the person.
       * @format email
       */
      email?: string;
      /**
       * URL of the hosted profile picture. Omitted with zero data retention.
       * @pattern ^https:\/\/media\.brand\.dev\/pfp\/[0-9a-f-]{36}(?:\.png)?$
       */
      avatar_url?: string;
      /**
       * Short bio from the person's profile.
       */
      bio?: string;
      /**
       * Where the person is based.
       */
      location?: Person.Location;
      /**
       * The person's current job. See `current_role_status` when it is missing.
       */
      current_role?: Person.CurrentRole;
      /**
       * When the profile data last changed at its sources, as an ISO 8601 timestamp. Omitted when unknown.
       */
      last_updated?: string;
      /**
       * When Context.dev last refreshed the profile from its sources, as an ISO 8601 timestamp.
       */
      checked_at?: string;
    }

    export namespace Person {
      export interface Experience {
        /**
         * Job title.
         */
        title: string;
        /**
         * Employer for this role.
         */
        organization: Experience.Organization;
        /**
         * Where the role is based.
         */
        location?: string;
        /**
         * Description of the role.
         */
        description?: string;
        /**
         * When the role started.
         */
        start_date?: Experience.StartDate;
        /**
         * When the role ended.
         */
        end_date?: Experience.EndDate;
        /**
         * Whether the person still holds this role.
         */
        is_current?: boolean;
      }

      export namespace Experience {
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

        export interface StartDate {
          /**
           * Four-digit year.
           */
          year: number;
          /**
           * Month. Omitted when unknown.
           * @minimum 1
           * @maximum 12
           */
          month?: number;
          /**
           * Day of the month. Omitted when unknown.
           * @minimum 1
           * @maximum 31
           */
          day?: number;
        }

        export interface EndDate {
          /**
           * Four-digit year.
           */
          year: number;
          /**
           * Month. Omitted when unknown.
           * @minimum 1
           * @maximum 12
           */
          month?: number;
          /**
           * Day of the month. Omitted when unknown.
           * @minimum 1
           * @maximum 31
           */
          day?: number;
        }
      }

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
         * Subject or major studied.
         */
        field_of_study?: string;
        /**
         * Description of the studies.
         */
        description?: string;
        /**
         * When the studies started.
         */
        start_date?: Education.StartDate;
        /**
         * When the studies ended.
         */
        end_date?: Education.EndDate;
      }

      export namespace Education {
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

        export interface StartDate {
          /**
           * Four-digit year.
           */
          year: number;
          /**
           * Month. Omitted when unknown.
           * @minimum 1
           * @maximum 12
           */
          month?: number;
          /**
           * Day of the month. Omitted when unknown.
           * @minimum 1
           * @maximum 31
           */
          day?: number;
        }

        export interface EndDate {
          /**
           * Four-digit year.
           */
          year: number;
          /**
           * Month. Omitted when unknown.
           * @minimum 1
           * @maximum 12
           */
          month?: number;
          /**
           * Day of the month. Omitted when unknown.
           * @minimum 1
           * @maximum 31
           */
          day?: number;
        }
      }

      export interface Name {
        /**
         * Full name.
         */
        full?: string;
        /**
         * First or given name.
         */
        first?: string;
        /**
         * Last or family name.
         */
        last?: string;
      }

      export interface Location {
        /**
         * Location as a single display string.
         */
        display?: string;
        /**
         * City.
         */
        city?: string;
        /**
         * State, province, or region.
         */
        region?: string;
        /**
         * Country name.
         */
        country?: string;
        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country_code?: string;
      }

      export interface CurrentRole {
        /**
         * Job title.
         */
        title: string;
        /**
         * Employer for this role.
         */
        organization: CurrentRole.Organization;
        /**
         * Where the role is based.
         */
        location?: string;
        /**
         * Description of the role.
         */
        description?: string;
        /**
         * When the role started.
         */
        start_date?: CurrentRole.StartDate;
        /**
         * When the role ended.
         */
        end_date?: CurrentRole.EndDate;
        /**
         * Whether the person still holds this role.
         */
        is_current?: boolean;
      }

      export namespace CurrentRole {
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

        export interface StartDate {
          /**
           * Four-digit year.
           */
          year: number;
          /**
           * Month. Omitted when unknown.
           * @minimum 1
           * @maximum 12
           */
          month?: number;
          /**
           * Day of the month. Omitted when unknown.
           * @minimum 1
           * @maximum 31
           */
          day?: number;
        }

        export interface EndDate {
          /**
           * Four-digit year.
           */
          year: number;
          /**
           * Month. Omitted when unknown.
           * @minimum 1
           * @maximum 12
           */
          month?: number;
          /**
           * Day of the month. Omitted when unknown.
           * @minimum 1
           * @maximum 31
           */
          day?: number;
        }
      }
    }
  }

  export interface PersonEnrichmentNotFoundMatch {
    /**
     * Always `not_found` when no candidate exists.
     */
    status: 'not_found';
    /**
     * Always `null`.
     */
    score: null;
    /**
     * Always `null`.
     */
    person: null;
  }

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

export type PersonSearchParams = PersonSearchParams.Semantic | PersonSearchParams.Explicit;

export declare namespace PersonSearchParams {
  export interface Semantic {
    /**
     * Plain-language description of the people to find. Up to 500 characters in `fast` mode and 5000 in `ultra` mode.
     * @minLength 1
     * @maxLength 5000
     */
    query: string;
    /**
     * Search from a plain-language description.
     * @default semantic
     */
    type?: 'semantic';
    /**
     * `fast` matches people on basic criteria such as role, location, or background; `ultra` runs a deeper search, checks every candidate against each criterion in your query, and adds a `match` score. Complex `ultra` searches can take up to 30 seconds, so set your client timeout to match.
     * @default fast
     */
    mode?: 'fast' | 'ultra';
    /**
     * Constraints every result must match, in addition to `query`.
     */
    filters?: Semantic.Filters;
    /**
     * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless your organization has ZDR.
     */
    zdr?: 'enabled' | 'disabled';
    /**
     * Labels for this request. Filter usage and request logs by them in the dashboard or with `GET /org/logs`.
     * @maxItems 20
     */
    tags?: Array<string>;
    /**
     * Cursor from the previous page's `next_cursor`. Omit for the first page. Send the same `query`, `mode`, and `filters` with it.
     * @maxLength 65536
     */
    cursor?: string;
  }

  export namespace Semantic {
    export interface Filters {
      /**
       * Only return people who live in these countries, as ISO 3166-1 alpha-2 codes such as `US`.
       */
      countries?: Array<string>;
      /**
       * Minimum years of professional experience.
       * @minimum 0
       */
      years_of_experience_min?: number;
      /**
       * Maximum years of professional experience.
       * @minimum 0
       */
      years_of_experience_max?: number;
    }
  }

  export interface Explicit {
    /**
     * Search with exact filters. Every result matches all of them.
     */
    type: 'explicit';
    /**
     * Current job titles; a title matches when it contains every word of any one entry (`vp sales` matches `VP of Sales, EMEA`).
     * @default []
     * @maxItems 25
     */
    titles?: Array<string>;
    /**
     * Seniority levels of the current role.
     * @default []
     */
    seniorities?: Array<
      'internship' | 'entry_level' | 'associate' | 'mid_senior_level' | 'director' | 'executive'
    >;
    /**
     * Job functions of the current role.
     * @default []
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
     * Skills listed on the profile; any one matches.
     * @default []
     * @maxItems 25
     */
    skills?: Array<string>;
    /**
     * Countries people live in, as ISO 3166-1 alpha-2 codes such as `US`.
     * @default []
     */
    countries?: Array<string>;
    /**
     * States or provinces people live in, by full name, such as `California`.
     * @default []
     * @maxItems 25
     */
    regions?: Array<string>;
    /**
     * Cities people live in.
     * @default []
     * @maxItems 25
     */
    cities?: Array<string>;
    /**
     * Minimum years of professional experience.
     * @minimum 0
     */
    years_of_experience_min?: number;
    /**
     * Maximum years of professional experience.
     * @minimum 0
     */
    years_of_experience_max?: number;
    /**
     * Website domains of current employers to include, such as `stripe.com`.
     * @maxItems 25
     */
    company_domains?: Array<string>;
    /**
     * Website domains of current employers to exclude.
     * @maxItems 25
     */
    excluded_company_domains?: Array<string>;
    /**
     * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless your organization has ZDR.
     */
    zdr?: 'enabled' | 'disabled';
    /**
     * Labels for this request. Filter usage and request logs by them in the dashboard or with `GET /org/logs`.
     * @maxItems 20
     */
    tags?: Array<string>;
    /**
     * Cursor from the previous page's `next_cursor`. Omit for the first page. Send the same filters with it.
     * @maxLength 65536
     */
    cursor?: string;
  }
}

export interface PersonSearchResponse {
  /**
   * Up to 10 matching people, most relevant first.
   * @maxItems 10
   */
  results: Array<PersonSearchResponse.Result>;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * Pass as `cursor` to fetch the next page. `null` on the last page.
   */
  next_cursor?: string | null;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: PersonSearchResponse.KeyMetadata;
}

export namespace PersonSearchResponse {
  export interface Result {
    /**
     * Full name.
     */
    name: string | null;
    /**
     * What the person does.
     */
    description: string | null;
    /**
     * Public professional profile URLs. Send one to `POST /people/enrich` as `social_urls` for the full profile.
     */
    profiles: Array<string>;
    /**
     * Where the person lives.
     */
    location: Result.Location;
    /**
     * The person's current role.
     */
    role: Result.Role;
    /**
     * Years of professional experience. `null` when unknown.
     * @minimum 0
     */
    years_of_experience: number | null;
    /**
     * Whether the person is currently a founder or co-founder. `null` when unknown.
     */
    is_founder: boolean | null;
    /**
     * Professional skills.
     */
    skills: Array<string>;
    /**
     * Schools attended.
     */
    schools: Array<string>;
    /**
     * How well the person matches the query. Returned only in `ultra` mode.
     */
    match?: Result.Match;
  }

  export namespace Result {
    export interface Location {
      /**
       * City.
       */
      city: string | null;
      /**
       * State or region.
       */
      region: string | null;
      /**
       * ISO 3166-1 alpha-2 country code, such as `US`.
       */
      country_code: string | null;
    }

    export interface Role {
      /**
       * Job title.
       */
      title: string | null;
      /**
       * Seniority level, such as `executive`.
       */
      seniority: string | null;
      /**
       * Areas of responsibility, such as `sales`.
       */
      functions: Array<string>;
      /**
       * When the role started, as `YYYY-MM-DD`.
       */
      started_on: string | null;
      /**
       * Current employer. `null` when unknown.
       */
      company: Role.Company | null;
    }

    export namespace Role {
      export interface Company {
        /**
         * Company name.
         */
        name: string | null;
        /**
         * Website domain of the company.
         */
        domain: string | null;
      }
    }

    export interface Match {
      /**
       * How well the person matches the query, from 0 to 1.
       * @minimum 0
       * @maximum 1
       */
      confidence: number;
    }
  }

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
export declare namespace People {
  export {
    type PersonEnrichResponse as PersonEnrichResponse,
    type PersonSearchResponse as PersonSearchResponse,
    type PersonEnrichParams as PersonEnrichParams,
    type PersonSearchParams as PersonSearchParams,
  };
}
