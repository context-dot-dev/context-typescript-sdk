// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import * as ProfilesAPI from './profiles';
import { Profiles, type ProfileListResponse, type ProfileListParams } from './profiles';

export class Browser extends APIResource {
  profiles: ProfilesAPI.Profiles = new ProfilesAPI.Profiles(this._client);
}

Browser.Profiles = Profiles;

export declare namespace Browser {
  export {
    Profiles as Profiles,
    type ProfileListResponse as ProfileListResponse,
    type ProfileListParams as ProfileListParams,
  };
}
