import { TypedDocumentNode as DocumentNode } from "@graphql-typed-document-node/core";
export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null;
export type Exact<T extends { [key: string]: unknown }> = {
  [K in keyof T]: T[K];
};
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]?: Maybe<T[SubKey]>;
};
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]: Maybe<T[SubKey]>;
};
export type MakeEmpty<
  T extends { [key: string]: unknown },
  K extends keyof T,
> = { [_ in K]?: never };
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends " $fragmentName" | "__typename" ? T[P] : never;
    };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
  /** A date string with format `Y-m-d`, e.g. `2011-05-23`. */
  Date: { input: string; output: string };
  /** A datetime string with format `Y-m-d H:i:s`, e.g. `2018-05-23 13:43:32`. */
  DateTime: { input: string; output: string };
  /** Arbitrary JSON data */
  JSON: { input: any; output: any };
  /** Defines the type of a workflow structure */
  WorkflowStructure: {
    input: Record<string, unknown>;
    output: Record<string, unknown>;
  };
  /** Representation of entities from external services for the root `_entities` field. */
  _Any: { input: any; output: any };
  _FieldSet: { input: any; output: any };
};

export type DefaultPaginator = {
  __typename: "DefaultPaginator";
  count: Maybe<Scalars["Int"]["output"]>;
  currentPage: Maybe<Scalars["Int"]["output"]>;
  firstItem: Maybe<Scalars["Int"]["output"]>;
  hasMorePages: Maybe<Scalars["Boolean"]["output"]>;
  lastItem: Maybe<Scalars["Int"]["output"]>;
  lastPage: Maybe<Scalars["Int"]["output"]>;
  perPage: Maybe<Scalars["Int"]["output"]>;
  total: Maybe<Scalars["Int"]["output"]>;
};

export type FairuAdClipPosition =
  | "INTERVAL"
  | "MID_ROLL"
  | "POST_ROLL"
  | "PRE_ROLL";

/** Result type for fairuAllFilesFlat query - S3-compatible flat file listing */
export type FairuAllFilesFlatResult = {
  __typename: "FairuAllFilesFlatResult";
  /** List of entries (files and empty folders) */
  entries: Array<FairuFlatEntry>;
  /** True if there are more pages */
  hasMore: Scalars["Boolean"]["output"];
  /** Cursor for next page (null if no more pages) */
  nextCursor: Maybe<Scalars["String"]["output"]>;
};

export type FairuAsset = {
  __typename: "FairuAsset";
  /** Whether this asset was generated or manipulated by AI (EU AI Act labeling). */
  ai_generated: Maybe<Scalars["Boolean"]["output"]>;
  /** The metadata value the AI detection matched on. */
  ai_provenance_detail: Maybe<Scalars["String"]["output"]>;
  /** How the AI marker was determined: c2pa, iptc, credit, software, sd_parameters or manual. */
  ai_provenance_source: Maybe<Scalars["String"]["output"]>;
  alt: Maybe<Scalars["String"]["output"]>;
  archived: Maybe<Scalars["Boolean"]["output"]>;
  blocked: Maybe<Scalars["Boolean"]["output"]>;
  /**
   * The blueprints that apply to this asset — inherited from its folders and
   * pinned to it — in the order a metadata panel should read them.
   */
  blueprints: Maybe<Array<FairuAssetBlueprint>>;
  blurhash: Maybe<Scalars["String"]["output"]>;
  caption: Maybe<Scalars["String"]["output"]>;
  copyright_text: Maybe<Scalars["String"]["output"]>;
  copyright_year: Maybe<Scalars["Int"]["output"]>;
  copyrights: Maybe<Array<FairuCopyright>>;
  created_at: Maybe<Scalars["DateTime"]["output"]>;
  description: Maybe<Scalars["String"]["output"]>;
  /** Whether the stored description was written by AI and not yet replaced by a person. */
  description_ai_generated: Maybe<Scalars["Boolean"]["output"]>;
  /**
   * How long the media runs, in seconds, with millisecond precision.
   *
   * Null for anything that is not audio or video, for media uploaded before the
   * length was recorded, and for media whose length could not be read at all —
   * a player should fall back to what the browser measures rather than show a
   * zero.
   *
   * Not owner-only: the number is what a podcast client puts next to an episode
   * before anyone has agreed to download it.
   */
  duration: Maybe<Scalars["Float"]["output"]>;
  /**
   * Whether the signed-in person keeps this asset at hand.
   *
   * A favourite belongs to a person, not to a workspace, so this answers `null`
   * when the request is authenticated by a workspace API key or a Raku
   * credential — a machine has no shortlist. `false` means a signed-in person
   * has not starred it.
   */
  favorite: Maybe<Scalars["Boolean"]["output"]>;
  /**
   * SHA1 of the file's content, used for deduplication.
   *
   * Owner-only: a content hash identifies the bytes, so handing it to a caller
   * outside the workspace would let them confirm which files it holds.
   */
  fingerprint: Maybe<Scalars["String"]["output"]>;
  /** Stored crop focus, available to public image consumers. Null when unset. */
  focal_point: Maybe<Scalars["String"]["output"]>;
  has_error: Maybe<Scalars["Boolean"]["output"]>;
  height: Maybe<Scalars["Int"]["output"]>;
  id: Scalars["ID"]["output"];
  /**
   * What the file's own IPTC block says: creator, credit, copyright notice,
   * usage terms and the rest of the allow-list in `App\\Services\\IptcReader`.
   *
   * Owner-only, unlike `duration`. A credit line is meant to be shown and a
   * licence is meant to be read, but the same record carries `instructions` —
   * an editor's private note to the desk — and the city a picture was taken in.
   * Handing the block to every caller would publish the internal half to reach
   * the public one; a workspace that wants a credit line rendered can ask for it
   * and choose what to print.
   *
   * Null while the file has not been read, and for a workspace that has not
   * switched `use_iptc_metadata` on.
   */
  iptc: Maybe<Scalars["JSON"]["output"]>;
  /** The state this asset is in, out of the set the workspace defined. */
  label: Maybe<FairuLabel>;
  licenses: Maybe<Array<FairuLicense>>;
  /**
   * Every field that applies to this asset, with the values it holds.
   *
   * Values recorded under a blueprint that has since been detached are left out
   * rather than deleted; ask with `includeUnassigned` to see them.
   *
   * On the open queries this answers for everyone, but a caller outside the
   * owning workspace sees only the fields of blueprints marked `public` —
   * and never the unassigned leftovers.
   */
  metadata: Maybe<Array<FairuAssetMetadata>>;
  /** Whether every required field that applies to this asset has a value. */
  metadata_complete: Maybe<Scalars["Boolean"]["output"]>;
  mime: Maybe<Scalars["String"]["output"]>;
  name: Maybe<Scalars["String"]["output"]>;
  original_height: Maybe<Scalars["Int"]["output"]>;
  original_width: Maybe<Scalars["Int"]["output"]>;
  /**
   * Whether the asset is withheld from anonymous access.
   *
   * A private asset resolves to null on the open URL queries and is only served
   * by the proxy against a valid access signature. This is what the S3 gateway
   * reports as the object ACL, and what `Storage::setVisibility()` writes.
   */
  private: Maybe<Scalars["Boolean"]["output"]>;
  size: Maybe<Scalars["Int"]["output"]>;
  tags: Maybe<Array<FairuTag>>;
  updated_at: Maybe<Scalars["DateTime"]["output"]>;
  /**
   * The delivery URL. `watermark: false` signs this exact rendition so it is
   * delivered without the visible watermark (`wm=0&wms=…`). It is honoured only
   * for callers allowed to update the workspace while it has the visible
   * watermark add-on; for everyone else the argument is ignored.
   */
  url: Maybe<Scalars["String"]["output"]>;
  versions: Maybe<Array<FairuAssetVideoVersions>>;
  /**
   * The visible watermark (logo overlay) set on this asset itself: `true` on,
   * `false` off, `null` inherits from its folders or the workspace default.
   */
  watermark: Maybe<Scalars["Boolean"]["output"]>;
  /**
   * Whether the visible watermark applies to this asset after inheritance:
   * the asset's own value, else the nearest folder's, else the workspace default.
   * Null only for callers outside the owning workspace.
   */
  watermarkEffective: Maybe<Scalars["Boolean"]["output"]>;
  width: Maybe<Scalars["Int"]["output"]>;
};

export type FairuAssetCaptionArgs = {
  raw?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type FairuAssetDescriptionArgs = {
  raw?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type FairuAssetMetadataArgs = {
  includeUnassigned?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type FairuAssetUrlArgs = {
  focal_point?: InputMaybe<Scalars["String"]["input"]>;
  height?: InputMaybe<Scalars["Int"]["input"]>;
  quality?: InputMaybe<Scalars["Int"]["input"]>;
  sign?: InputMaybe<Scalars["Int"]["input"]>;
  version?: InputMaybe<FairuAssetVideoVersions>;
  watermark?: InputMaybe<Scalars["Boolean"]["input"]>;
  width?: InputMaybe<Scalars["Int"]["input"]>;
  withStoredFocalPoint?: InputMaybe<Scalars["Boolean"]["input"]>;
};

/** A blueprint that applies to an asset, and how it got there. */
export type FairuAssetBlueprint = {
  __typename: "FairuAssetBlueprint";
  blueprint: FairuBlueprint;
  /** The folder carrying the assignment. Null when the blueprint is pinned to the asset. */
  folder_id: Maybe<Scalars["ID"]["output"]>;
  source: FairuBlueprintSource;
};

export type FairuAssetList = {
  __typename: "FairuAssetList";
  data: Maybe<Array<FairuAsset>>;
  paginatorInfo: Maybe<DefaultPaginator>;
};

/** One field that applies to an asset, together with what the asset holds for it. */
export type FairuAssetMetadata = {
  __typename: "FairuAssetMetadata";
  field: FairuField;
  folder_id: Maybe<Scalars["ID"]["output"]>;
  source: FairuBlueprintSource;
  /** The value, for every field that holds one. Null for a multi-select. */
  value: Maybe<Scalars["String"]["output"]>;
  /** Every value, in order. A single-value field answers with at most one entry. */
  values: Array<Scalars["String"]["output"]>;
};

export type FairuAssetVideoVersions =
  | "HIGH"
  | "LOW"
  | "MEDIUM"
  | "P720"
  | "P1080";

/** A backup target: where this workspace's originals are copied to. */
export type FairuBackup = {
  __typename: "FairuBackup";
  active: Maybe<Scalars["Boolean"]["output"]>;
  /**
   * Bytes copied to this target so far, counted as workspace egress.
   *
   * Float rather than Int on purpose. GraphQL's Int is 32-bit, and graphql-php
   * raises a serialization error above 2147483647 rather than truncating — so a
   * target that has moved more than 2 GB, which is the ordinary case, would fail
   * the whole query. Float is a double and exact for integers up to 2^53.
   */
  bytes_transferred: Maybe<Scalars["Float"]["output"]>;
  created_at: Maybe<Scalars["DateTime"]["output"]>;
  /** Reuses the disk credential shapes: a backup target is the same remote, with the traffic going the other way. Password and secret key are write-only and come back null. */
  credentials: Maybe<FairuDiskCredentials>;
  /** The root of the mirrored subtree. Null means the whole workspace. */
  folder: Maybe<FairuFolder>;
  healthy: Maybe<Scalars["Boolean"]["output"]>;
  id: Scalars["ID"]["output"];
  last_completed_at: Maybe<Scalars["DateTime"]["output"]>;
  last_run_at: Maybe<Scalars["DateTime"]["output"]>;
  name: Maybe<Scalars["String"]["output"]>;
  /** Directory on the target that everything is written below. */
  path: Maybe<Scalars["String"]["output"]>;
  /** Optional regular expression. Only files whose name matches it are backed up. */
  pattern: Maybe<Scalars["String"]["output"]>;
  progress: Maybe<FairuBackupProgress>;
  syncing: Maybe<Scalars["Boolean"]["output"]>;
  type: Maybe<FairuDiskType>;
  updated_at: Maybe<Scalars["DateTime"]["output"]>;
};

export type FairuBackupDto = {
  active?: InputMaybe<Scalars["Boolean"]["input"]>;
  credentials?: InputMaybe<FairuDiskCredentialsDto>;
  /** The root of the subtree to mirror. Leave empty to back up the whole workspace. */
  folder_id?: InputMaybe<Scalars["ID"]["input"]>;
  /** Required when updating, ignored when creating. */
  id?: InputMaybe<Scalars["ID"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  path?: InputMaybe<Scalars["String"]["input"]>;
  pattern?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<FairuDiskType>;
};

export type FairuBackupList = {
  __typename: "FairuBackupList";
  data: Maybe<Array<FairuBackup>>;
  paginatorInfo: Maybe<DefaultPaginator>;
};

/** How far a backup has got through the files it planned. */
export type FairuBackupProgress = {
  __typename: "FairuBackupProgress";
  /** See FairuBackup.bytes_transferred for why this is a Float. */
  bytes: Maybe<Scalars["Float"]["output"]>;
  failed: Maybe<Scalars["Int"]["output"]>;
  pending: Maybe<Scalars["Int"]["output"]>;
  /** Whole percent of planned files already copied. */
  percent: Maybe<Scalars["Int"]["output"]>;
  synced: Maybe<Scalars["Int"]["output"]>;
  total: Maybe<Scalars["Int"]["output"]>;
};

/**
 * A named collection of fieldsets — the unit that is assigned to a folder, where
 * it inherits down the tree, or pinned to a single asset.
 *
 * A blueprint holds fieldsets and only fieldsets; a fieldset holds fields and only
 * fields. The hierarchy is exactly two levels deep and cannot be nested further.
 */
export type FairuBlueprint = {
  __typename: "FairuBlueprint";
  /** Which assets this blueprint governs. MANUAL unless somebody widened it. */
  applies_to: Maybe<FairuBlueprintApplies>;
  created_at: Maybe<Scalars["DateTime"]["output"]>;
  description: Maybe<Scalars["String"]["output"]>;
  fieldsets: Maybe<Array<FairuFieldset>>;
  /** The stable name to address this by. Display names change; handles do not. */
  handle: Scalars["String"]["output"];
  id: Scalars["ID"]["output"];
  name: Scalars["String"]["output"];
  /**
   * Whether this blueprint's fields and values are readable on the open asset
   * queries without owner authentication. Private (the default) keeps them
   * visible to the owning workspace only.
   */
  public: Maybe<Scalars["Boolean"]["output"]>;
  updated_at: Maybe<Scalars["DateTime"]["output"]>;
};

/**
 * How a blueprint finds the assets it governs.
 *
 * MANUAL is the default and reaches an asset only where the blueprint is attached
 * to one of its folders or pinned to the asset itself. ALL reaches every asset in
 * the workspace with nothing to attach — which also means that turning it on
 * re-evaluates the completeness flag of the entire library.
 */
export type FairuBlueprintApplies = "ALL" | "MANUAL";

export type FairuBlueprintDto = {
  /**
   * Widen the blueprint to every asset in the workspace, or narrow it back to
   * where it is attached. Changing this recomputes the completeness flag across
   * the whole library, so it is queued rather than done in the request.
   */
  appliesTo?: InputMaybe<FairuBlueprintApplies>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  /** The fieldsets this blueprint holds, in this order. Replaces the current list. */
  fieldsetIds?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  /** Derived from the name when omitted. Lowercase, starting with a letter: a-z, 0-9 and _. */
  handle?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  /** Expose this blueprint's fields and values on the open asset queries. Off by default. */
  public?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type FairuBlueprintList = {
  __typename: "FairuBlueprintList";
  data: Maybe<Array<FairuBlueprint>>;
  paginatorInfo: Maybe<DefaultPaginator>;
};

/**
 * How a blueprint reached the asset it applies to: pinned to the asset itself,
 * contributed by one of its folders, or applied across the whole workspace.
 */
export type FairuBlueprintSource = "AUTOMATIC" | "DIRECT" | "INHERITED";

/** One run of a delivery-cache purge. */
export type FairuCachePurgeResult = {
  __typename: "FairuCachePurgeResult";
  /** The ids nothing was queued for — unknown here, or owned by somebody else. */
  missing: Array<Scalars["ID"]["output"]>;
  /** The ids a purge was queued for. */
  queued: Array<Scalars["ID"]["output"]>;
};

/** A list of options that select fields choose from. */
export type FairuCatalog = {
  __typename: "FairuCatalog";
  created_at: Maybe<Scalars["DateTime"]["output"]>;
  entries: Maybe<Array<FairuCatalogEntry>>;
  handle: Scalars["String"]["output"];
  id: Scalars["ID"]["output"];
  last_sync_count: Maybe<Scalars["Int"]["output"]>;
  last_sync_message: Maybe<Scalars["String"]["output"]>;
  last_sync_status: Maybe<Scalars["String"]["output"]>;
  /** When the last sync ran, whether it worked, and what it said if it did not. */
  last_synced_at: Maybe<Scalars["DateTime"]["output"]>;
  name: Scalars["String"]["output"];
  /** See the note on FairuField.type. */
  scope: FairuCatalogScope;
  sort_mode: Maybe<FairuCatalogSortMode>;
  /**
   * Where the options come from. MANUAL is maintained in the workspace; URL is
   * fetched from `source_url` whenever a sync runs.
   */
  source_type: Maybe<FairuCatalogSourceType>;
  /** The address a URL-backed catalog reads. Any credentials it sends are never returned. */
  source_url: Maybe<Scalars["String"]["output"]>;
  updated_at: Maybe<Scalars["DateTime"]["output"]>;
};

export type FairuCatalogDto = {
  entries?: InputMaybe<Array<FairuCatalogEntryInput>>;
  handle?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  sort_mode?: InputMaybe<FairuCatalogSortMode>;
  /** Headers the fetch sends, usually an API key. Stored encrypted and never returned. */
  source_headers?: InputMaybe<Array<FairuCatalogHeaderInput>>;
  /** Set to URL together with source_url to make this catalog a mirror of something else. */
  source_type?: InputMaybe<FairuCatalogSourceType>;
  source_url?: InputMaybe<Scalars["String"]["input"]>;
};

export type FairuCatalogEntry = {
  __typename: "FairuCatalogEntry";
  /**
   * Retired: cannot be chosen for a new value, and still resolves for every
   * asset that already carries it.
   */
  archived: Scalars["Boolean"]["output"];
  id: Scalars["ID"]["output"];
  /** What a person reads. Falls back to the value. */
  label: Maybe<Scalars["String"]["output"]>;
  position: Maybe<Scalars["Int"]["output"]>;
  /** What is stored and filtered on. */
  value: Scalars["String"]["output"];
};

export type FairuCatalogEntryDto = {
  archived?: InputMaybe<Scalars["Boolean"]["input"]>;
  catalogId?: InputMaybe<Scalars["ID"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
  label?: InputMaybe<Scalars["String"]["input"]>;
  position?: InputMaybe<Scalars["Int"]["input"]>;
  value?: InputMaybe<Scalars["String"]["input"]>;
};

export type FairuCatalogEntryInput = {
  archived?: InputMaybe<Scalars["Boolean"]["input"]>;
  label?: InputMaybe<Scalars["String"]["input"]>;
  position?: InputMaybe<Scalars["Int"]["input"]>;
  value: Scalars["String"]["input"];
};

export type FairuCatalogHeaderInput = {
  name: Scalars["String"]["input"];
  value: Scalars["String"]["input"];
};

export type FairuCatalogList = {
  __typename: "FairuCatalogList";
  data: Maybe<Array<FairuCatalog>>;
  paginatorInfo: Maybe<DefaultPaginator>;
};

/**
 * Whether an option list is a workspace-wide catalog several fields may point at,
 * or the private list behind one field.
 */
export type FairuCatalogScope = "FIELD" | "SHARED";

/** The order a catalog offers its options in. */
export type FairuCatalogSortMode = "LABEL" | "MANUAL" | "VALUE";

/** How a catalog's options are kept up to date. */
export type FairuCatalogSourceType = "MANUAL" | "URL";

export type FairuChannelAdClipInput = {
  click_url?: InputMaybe<Scalars["String"]["input"]>;
  duration: Scalars["Float"]["input"];
  file_id: Scalars["ID"]["input"];
  id: Scalars["ID"]["input"];
  position: FairuAdClipPosition;
  skip_after?: InputMaybe<Scalars["Float"]["input"]>;
  time: Scalars["Float"]["input"];
  title?: InputMaybe<Scalars["String"]["input"]>;
};

export type FairuChannelAdClipsInput = {
  enabled: Scalars["Boolean"]["input"];
  placements: Array<FairuChannelAdClipInput>;
  radio_interval?: InputMaybe<Scalars["Int"]["input"]>;
};

export type FairuChannelKind = "AUDIO" | "RADIO" | "VIDEO";

export type FairuChannelPublicDesign = {
  __typename: "FairuChannelPublicDesign";
  accent: Maybe<Scalars["String"]["output"]>;
  background: Maybe<Scalars["String"]["output"]>;
  border: Maybe<Scalars["String"]["output"]>;
  border_width: Maybe<Scalars["Int"]["output"]>;
  radius: Maybe<Scalars["Int"]["output"]>;
  surface: Maybe<Scalars["String"]["output"]>;
};

export type FairuCopyright = {
  __typename: "FairuCopyright";
  active: Maybe<Scalars["Boolean"]["output"]>;
  blocked: Maybe<Scalars["Boolean"]["output"]>;
  created_at: Maybe<Scalars["DateTime"]["output"]>;
  email: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  name: Maybe<Scalars["String"]["output"]>;
  phone: Maybe<Scalars["String"]["output"]>;
  reviewed: Maybe<Scalars["Boolean"]["output"]>;
  type: Maybe<Scalars["String"]["output"]>;
  updated_at: Maybe<Scalars["DateTime"]["output"]>;
  website: Maybe<Scalars["String"]["output"]>;
};

export type FairuCopyrightDto = {
  active?: InputMaybe<Scalars["Boolean"]["input"]>;
  blocked?: InputMaybe<Scalars["Boolean"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  phone?: InputMaybe<Scalars["String"]["input"]>;
  reviewed?: InputMaybe<Scalars["Boolean"]["input"]>;
  type?: InputMaybe<Scalars["String"]["input"]>;
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type FairuCopyrightList = {
  __typename: "FairuCopyrightList";
  data: Maybe<Array<FairuCopyright>>;
  paginatorInfo: Maybe<DefaultPaginator>;
};

export type FairuCustomDomainStatus =
  | "CHECKING"
  | "FAILED"
  | "NONE"
  | "SUCCESS";

export type FairuDisk = {
  __typename: "FairuDisk";
  active: Maybe<Scalars["Boolean"]["output"]>;
  created_at: Maybe<Scalars["DateTime"]["output"]>;
  /** Password and secret key are write-only and come back null. */
  credentials: Maybe<FairuDiskCredentials>;
  delete_at_origin: Maybe<Scalars["Boolean"]["output"]>;
  folder: Maybe<FairuFolder>;
  healthy: Maybe<Scalars["Boolean"]["output"]>;
  id: Scalars["ID"]["output"];
  name: Maybe<Scalars["String"]["output"]>;
  path: Maybe<Scalars["String"]["output"]>;
  pattern: Maybe<Scalars["String"]["output"]>;
  syncing: Maybe<Scalars["Boolean"]["output"]>;
  type: Maybe<FairuDiskType>;
  updated_at: Maybe<Scalars["DateTime"]["output"]>;
};

export type FairuDiskCredentials =
  | FairuDiskFtpCredentials
  | FairuDiskS3Credentials;

export type FairuDiskCredentialsDto = {
  /** For S3 */
  bucket?: InputMaybe<Scalars["String"]["input"]>;
  /** For S3 */
  endpoint?: InputMaybe<Scalars["String"]["input"]>;
  /** For FTP/SFTP */
  ftp_host?: InputMaybe<Scalars["String"]["input"]>;
  /** For FTP/SFTP */
  ftp_password?: InputMaybe<Scalars["String"]["input"]>;
  /** For FTP/SFTP */
  ftp_port?: InputMaybe<Scalars["Int"]["input"]>;
  /** For FTP/SFTP */
  ftp_username?: InputMaybe<Scalars["String"]["input"]>;
  /** For S3 */
  key?: InputMaybe<Scalars["String"]["input"]>;
  /** For S3 */
  region?: InputMaybe<Scalars["String"]["input"]>;
  /** For S3 */
  secret?: InputMaybe<Scalars["String"]["input"]>;
  /** For S3 */
  url?: InputMaybe<Scalars["String"]["input"]>;
};

export type FairuDiskDto = {
  active?: InputMaybe<Scalars["Boolean"]["input"]>;
  credentials?: InputMaybe<FairuDiskCredentialsDto>;
  delete_at_origin?: InputMaybe<Scalars["Boolean"]["input"]>;
  folder_id?: InputMaybe<Scalars["ID"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  path?: InputMaybe<Scalars["String"]["input"]>;
  pattern?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<FairuDiskType>;
};

export type FairuDiskFtpCredentials = {
  __typename: "FairuDiskFTPCredentials";
  ftp_host: Maybe<Scalars["String"]["output"]>;
  ftp_password: Maybe<Scalars["String"]["output"]>;
  ftp_port: Maybe<Scalars["Int"]["output"]>;
  ftp_username: Maybe<Scalars["String"]["output"]>;
};

export type FairuDiskList = {
  __typename: "FairuDiskList";
  data: Maybe<Array<FairuDisk>>;
  paginatorInfo: Maybe<DefaultPaginator>;
};

export type FairuDiskS3Credentials = {
  __typename: "FairuDiskS3Credentials";
  bucket: Maybe<Scalars["String"]["output"]>;
  endpoint: Maybe<Scalars["String"]["output"]>;
  key: Maybe<Scalars["String"]["output"]>;
  region: Maybe<Scalars["String"]["output"]>;
  secret: Maybe<Scalars["String"]["output"]>;
  url: Maybe<Scalars["String"]["output"]>;
};

export type FairuDiskStatus = {
  __typename: "FairuDiskStatus";
  failed: Maybe<Scalars["Int"]["output"]>;
  id: Scalars["ID"]["output"];
  open: Maybe<Scalars["Int"]["output"]>;
  pending: Maybe<Scalars["Int"]["output"]>;
  synced: Maybe<Scalars["Int"]["output"]>;
  syncing: Maybe<Scalars["Boolean"]["output"]>;
};

export type FairuDiskType = "FTP" | "S3" | "SFTP";

export type FairuDmca = {
  __typename: "FairuDmca";
  email: Maybe<Scalars["String"]["output"]>;
  file: Maybe<FairuAsset>;
  id: Scalars["ID"]["output"];
  name: Maybe<Scalars["String"]["output"]>;
  reply: Maybe<Scalars["String"]["output"]>;
  reply_send: Maybe<Scalars["Boolean"]["output"]>;
  status: Maybe<FairuDmcaStatus>;
};

export type FairuDmcaComplainDto = {
  email: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  text?: InputMaybe<Scalars["String"]["input"]>;
  url: Scalars["String"]["input"];
};

export type FairuDmcaDto = {
  email?: InputMaybe<Scalars["String"]["input"]>;
  id: Scalars["ID"]["input"];
  name?: InputMaybe<Scalars["String"]["input"]>;
  reply?: InputMaybe<Scalars["String"]["input"]>;
  reply_send?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type FairuDmcaList = {
  __typename: "FairuDmcaList";
  data: Maybe<Array<FairuDmca>>;
  paginatorInfo: Maybe<DefaultPaginator>;
};

export type FairuDmcaStatus = "ACCEPTED" | "DENIES" | "FAILED" | "OPEN";

export type FairuEntry = FairuAsset | FairuFolder;

export type FairuEpisodeAdTag = {
  __typename: "FairuEpisodeAdTag";
  at: Scalars["Float"]["output"];
  tagUrl: Scalars["String"]["output"];
};

export type FairuEpisodeAdvertising = {
  __typename: "FairuEpisodeAdvertising";
  clips: Maybe<Array<FairuResolvedAdClip>>;
  midRolls: Array<FairuEpisodeAdTag>;
  preRoll: Maybe<Scalars["String"]["output"]>;
  vmap: Maybe<Scalars["String"]["output"]>;
};

/**
 * One custom metadata field. Handles are unique per workspace, so `market` names
 * the same field wherever it is reached from.
 */
export type FairuField = {
  __typename: "FairuField";
  /** The options a select field chooses from. Null for every other type. */
  catalog: Maybe<FairuCatalog>;
  /**
   * Visibility conditions, all of which must hold for the field to be asked:
   * a list of {handle, operator, value} where operator is one of equals,
   * not_equals, filled, empty. A required field behind an unmet condition
   * does not count against completeness.
   */
  conditions: Maybe<Scalars["JSON"]["output"]>;
  default_value: Maybe<Scalars["String"]["output"]>;
  handle: Scalars["String"]["output"];
  id: Scalars["ID"]["output"];
  instructions: Maybe<Scalars["String"]["output"]>;
  name: Scalars["String"]["output"];
  /** Shown inside the empty input on the asset panel. */
  placeholder: Maybe<Scalars["String"]["output"]>;
  position: Maybe<Scalars["Int"]["output"]>;
  /**
   * Whether the asset counts as complete without it. A required field never
   * refuses a write — it marks the asset, and `metadata_complete` is filterable.
   */
  required: Scalars["Boolean"]["output"];
  /**
   * Laravel-style validation rules for the value, e.g. "min:3|max:120" or
   * "email". Unlike `required`, a violated rule refuses the write.
   */
  rules: Maybe<Scalars["String"]["output"]>;
  /**
   * Read through `field_type` rather than the model's `type`, which is a native
   * PHP enum. graphql-php serialises one of those by its PHP case name
   * (`MultiSelect`), and this schema declares `MULTI_SELECT` — the accessor hands
   * over the backing string so the two cannot drift apart.
   */
  type: FairuFieldType;
};

export type FairuFieldDto = {
  /** Point a select field at an existing shared catalog. */
  catalogId?: InputMaybe<Scalars["ID"]["input"]>;
  /**
   * Visibility conditions as a list of {handle, operator, value}, operator one
   * of equals, not_equals, filled, empty. All must hold for the field to be
   * asked.
   */
  conditions?: InputMaybe<Scalars["JSON"]["input"]>;
  default_value?: InputMaybe<Scalars["String"]["input"]>;
  /** Required when creating. The fieldset the field belongs to; a field cannot be moved later. */
  fieldsetId?: InputMaybe<Scalars["ID"]["input"]>;
  handle?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
  instructions?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  /**
   * Or give it options inline, which creates a catalog private to this field.
   * Replaces the current list; an option still in use is archived, not removed.
   */
  options?: InputMaybe<Array<FairuCatalogEntryInput>>;
  /** Shown inside the empty input on the asset panel. */
  placeholder?: InputMaybe<Scalars["String"]["input"]>;
  position?: InputMaybe<Scalars["Int"]["input"]>;
  /** Marks the asset as incomplete when empty. Never refuses the write. */
  required?: InputMaybe<Scalars["Boolean"]["input"]>;
  /**
   * Laravel-style validation rules for the value, e.g. "min:3|max:120" or
   * "email". A violated rule refuses the write. Allowed rules are limited to
   * ones that judge the submitted string itself.
   */
  rules?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<FairuFieldType>;
};

/** The kind of value a custom metadata field holds. */
export type FairuFieldType =
  | "BOOLEAN"
  | "DATE"
  | "MULTI_SELECT"
  | "NUMBER"
  | "SELECT"
  | "TEXT"
  | "TEXTAREA"
  | "URL";

/** A reusable group of fields. Cannot contain a blueprint or another fieldset. */
export type FairuFieldset = {
  __typename: "FairuFieldset";
  created_at: Maybe<Scalars["DateTime"]["output"]>;
  description: Maybe<Scalars["String"]["output"]>;
  fields: Maybe<Array<FairuField>>;
  handle: Scalars["String"]["output"];
  id: Scalars["ID"]["output"];
  name: Scalars["String"]["output"];
  updated_at: Maybe<Scalars["DateTime"]["output"]>;
};

export type FairuFieldsetDto = {
  description?: InputMaybe<Scalars["String"]["input"]>;
  handle?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
};

export type FairuFieldsetList = {
  __typename: "FairuFieldsetList";
  data: Maybe<Array<FairuFieldset>>;
  paginatorInfo: Maybe<DefaultPaginator>;
};

export type FairuFileAccessSignature = {
  __typename: "FairuFileAccessSignature";
  expires_at: Scalars["String"]["output"];
  file_id: Scalars["ID"]["output"];
  signature: Scalars["String"]["output"];
};

export type FairuFileComment = {
  __typename: "FairuFileComment";
  author: Maybe<FairuFileCommentAuthor>;
  /** The comment text */
  body: Scalars["String"]["output"];
  created_at: Maybe<Scalars["DateTime"]["output"]>;
  /** ID of the file this comment belongs to */
  file_id: Scalars["ID"]["output"];
  id: Scalars["ID"]["output"];
  /** Array of mentioned user IDs */
  mentions: Maybe<Scalars["JSON"]["output"]>;
  /** PDF page number (null for non-PDF assets) */
  page: Maybe<Scalars["Int"]["output"]>;
  /** Relative pin position { x, y } in 0-1 range (null = unpinned) */
  position: Maybe<Scalars["JSON"]["output"]>;
  resolved_at: Maybe<Scalars["DateTime"]["output"]>;
  /** ID of the user who resolved this comment */
  resolved_by: Maybe<Scalars["ID"]["output"]>;
  /** Timestamp in seconds (for video/audio) */
  timestamp: Maybe<Scalars["Float"]["output"]>;
  updated_at: Maybe<Scalars["DateTime"]["output"]>;
};

export type FairuFileCommentAuthor = {
  __typename: "FairuFileCommentAuthor";
  color: Maybe<Scalars["String"]["output"]>;
  email: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  initials: Maybe<Scalars["String"]["output"]>;
  name: Maybe<Scalars["String"]["output"]>;
};

export type FairuFileDto = {
  active?: InputMaybe<Scalars["Boolean"]["input"]>;
  /** Mark the asset as AI-generated. The proxy then embeds a machine-readable IPTC marker in every rendition (EU AI Act labeling). */
  ai_generated?: InputMaybe<Scalars["Boolean"]["input"]>;
  /** Define an alternative text */
  alt?: InputMaybe<Scalars["String"]["input"]>;
  blocked?: InputMaybe<Scalars["Boolean"]["input"]>;
  /**
   * Blueprints pinned to this file, on top of whatever its folders contribute.
   * Replaces the current list; it never removes an inherited blueprint.
   */
  blueprintIds?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  /** This text should be used for text below the asset - html supported */
  caption?: InputMaybe<Scalars["String"]["input"]>;
  /** Use the copyright ids to pass the list to the file */
  copyrightIds?: InputMaybe<Array<InputMaybe<Scalars["ID"]["input"]>>>;
  /** Add an internal description to the file - html supported */
  description?: InputMaybe<Scalars["String"]["input"]>;
  /** Define an focal point in terms of y-x-zoom eg. 0-10-1 */
  focal_point?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
  /**
   * The state to put the asset in — a label id or its handle, `null` to clear it.
   *
   * Changing it writes an audit entry and fires the `label_changed` webhook.
   * Omit the field to leave the state alone; sending `null` is a change.
   */
  label?: InputMaybe<Scalars["ID"]["input"]>;
  /** Use the ids from license to define a license fo this file */
  licenseIds?: InputMaybe<Array<InputMaybe<Scalars["ID"]["input"]>>>;
  /** Custom metadata values. Partial — a field nobody names keeps what it had. */
  metadata?: InputMaybe<Array<FairuFileMetadataInput>>;
  /** Enter a name without the file extension - otherwise it will be part of the name */
  name?: InputMaybe<Scalars["String"]["input"]>;
  /** Use tag ids to assign tags to the file */
  tagIds?: InputMaybe<Array<InputMaybe<Scalars["ID"]["input"]>>>;
  /**
   * Visible watermark for this asset: `true` on, `false` off, `null` inherits.
   * Omit the field to leave it alone. Requires the visible watermark add-on.
   */
  watermark?: InputMaybe<Scalars["Boolean"]["input"]>;
};

/**
 * One field's worth of change.
 *
 * Address the field by handle. Send `value` for a single-value field and `values`
 * for a multi-select — not both. Emptying a field is `clear: true`, an empty
 * `values` list, or an empty string; all three mean the same thing.
 */
export type FairuFileMetadataInput = {
  clear?: InputMaybe<Scalars["Boolean"]["input"]>;
  handle: Scalars["String"]["input"];
  value?: InputMaybe<Scalars["String"]["input"]>;
  values?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type FairuFilePdfSignatureRequest = {
  __typename: "FairuFilePdfSignatureRequest";
  config_url: Maybe<Scalars["String"]["output"]>;
  emails: Maybe<Array<Maybe<Scalars["String"]["output"]>>>;
  file: Maybe<FairuAsset>;
  id: Scalars["ID"]["output"];
  signature_id: Maybe<Scalars["ID"]["output"]>;
  status: Maybe<FairuPdfSignatureRequestStatus>;
};

export type FairuFilePdfSignatureRequestDto = {
  emails?: InputMaybe<Array<InputMaybe<Scalars["String"]["input"]>>>;
  file_id?: InputMaybe<Scalars["ID"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
};

/** Single entry in flat file listing (file or empty folder) */
export type FairuFlatEntry = {
  __typename: "FairuFlatEntry";
  /** SHA1 of the file's content. Null for folders. Serves as the S3 ETag. */
  fingerprint: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  /** True if this is an empty folder (S3: 0-byte key with trailing /) */
  isFolder: Scalars["Boolean"]["output"];
  /** MIME type (null for folders) */
  mime: Maybe<Scalars["String"]["output"]>;
  /** File or folder name */
  name: Scalars["String"]["output"];
  /** Full path including name (e.g., 'marketing/2024/hero.jpg' or 'archive/') */
  path: Scalars["String"]["output"];
  /** Size in bytes (0 for folders) */
  size: Scalars["Int"]["output"];
  /** Last update timestamp */
  updatedAt: Maybe<Scalars["DateTime"]["output"]>;
};

export type FairuFolder = {
  __typename: "FairuFolder";
  /** Get all files recursively from this folder and all subfolders */
  allAssets: Maybe<Array<FairuAsset>>;
  auto_assign_copyright: Maybe<Scalars["Boolean"]["output"]>;
  content: Maybe<FairuFolderList>;
  copyrights: Maybe<Array<Maybe<FairuCopyright>>>;
  created_at: Maybe<Scalars["DateTime"]["output"]>;
  id: Scalars["ID"]["output"];
  name: Maybe<Scalars["String"]["output"]>;
  updated_at: Maybe<Scalars["DateTime"]["output"]>;
  /** Visible watermark for this folder and everything below it: `true` on, `false` off, `null` inherits. */
  watermark: Maybe<Scalars["Boolean"]["output"]>;
};

export type FairuFolderAllAssetsArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
};

export type FairuFolderContentArgs = {
  folder?: InputMaybe<Scalars["ID"]["input"]>;
  globalSearch?: InputMaybe<Scalars["Boolean"]["input"]>;
  onlyFolder?: InputMaybe<Scalars["Boolean"]["input"]>;
  orderBy?: InputMaybe<Scalars["String"]["input"]>;
  orderDirection?: InputMaybe<FairuSortingDirection>;
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
};

export type FairuFolderDto = {
  autoAssignCopyright?: InputMaybe<Scalars["Boolean"]["input"]>;
  /**
   * Blueprints assigned to this folder. They apply to every asset below it.
   * Replaces the current list.
   */
  blueprintIds?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  copyrightIds?: InputMaybe<Array<InputMaybe<Scalars["ID"]["input"]>>>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
  /**
   * Whether this folder also picks up the blueprints of its ancestors. Default
   * true; false keeps this folder's own assignments and stops the walk here.
   */
  inheritBlueprints?: InputMaybe<Scalars["Boolean"]["input"]>;
  inhertiCopyrightAssignment?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  parent?: InputMaybe<Scalars["ID"]["input"]>;
  /**
   * Visible watermark for this folder and its subtree: `true` on, `false` off,
   * `null` inherits. Omit the field to leave it alone. Requires the visible
   * watermark add-on.
   */
  watermark?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type FairuFolderFilter = {
  /** Only files marked AI-generated (true) or not AI-generated (false). Omit for no constraint. */
  aiGenerated?: InputMaybe<Scalars["Boolean"]["input"]>;
  /**
   * Only what the signed-in person starred.
   *
   * A favourite belongs to a person, so this needs a session: sent with a
   * workspace API key or a Raku credential the query is refused rather than
   * answered without the constraint.
   */
  favorite?: InputMaybe<Scalars["Boolean"]["input"]>;
  /** Only assets in this state — the id of a label from fairuLabels. Folders are excluded while it is set. */
  label?: InputMaybe<Scalars["ID"]["input"]>;
  mimeFilter?: InputMaybe<Scalars["String"]["input"]>;
  onlyAudio?: InputMaybe<Scalars["Boolean"]["input"]>;
  onlyImage?: InputMaybe<Scalars["Boolean"]["input"]>;
  onlyVideo?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type FairuFolderList = {
  __typename: "FairuFolderList";
  data: Maybe<Array<FairuEntry>>;
  paginatorInfo: Maybe<DefaultPaginator>;
};

export type FairuFolderUploadShareLink = {
  __typename: "FairuFolderUploadShareLink";
  /** When the link expires (null if never) */
  expires_at: Maybe<Scalars["String"]["output"]>;
  /** The folder ID this link uploads to */
  folder_id: Scalars["ID"]["output"];
  /** The ID of the upload share link */
  id: Scalars["ID"]["output"];
  /** Optional name for the link */
  name: Maybe<Scalars["String"]["output"]>;
  /** The shareable URL that can be used to upload files */
  url: Scalars["String"]["output"];
};

export type FairuGallery = {
  __typename: "FairuGallery";
  active: Maybe<Scalars["Boolean"]["output"]>;
  copyright_text: Maybe<Scalars["String"]["output"]>;
  copyrights: Maybe<Array<FairuCopyright>>;
  cover_image: Maybe<FairuAsset>;
  date: Maybe<Scalars["String"]["output"]>;
  description: Maybe<Scalars["String"]["output"]>;
  exclude_from_list: Maybe<Scalars["Boolean"]["output"]>;
  id: Scalars["ID"]["output"];
  /** Gallery items (loaded on-demand, default 50, max 100). Use itemsPaginated for more. */
  items: Maybe<Array<FairuAsset>>;
  itemsPaginated: Maybe<FairuGalleryItemList>;
  location: Maybe<Scalars["String"]["output"]>;
  name: Maybe<Scalars["String"]["output"]>;
  sorting_direction: Maybe<Scalars["String"]["output"]>;
  sorting_field: Maybe<Scalars["String"]["output"]>;
};

export type FairuGalleryDescriptionArgs = {
  raw?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type FairuGalleryItemsArgs = {
  first?: InputMaybe<Scalars["Int"]["input"]>;
};

export type FairuGalleryItemsPaginatedArgs = {
  orderBy?: InputMaybe<Scalars["String"]["input"]>;
  orderDirection?: InputMaybe<Scalars["String"]["input"]>;
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
};

export type FairuGalleryDto = {
  active?: InputMaybe<Scalars["Boolean"]["input"]>;
  date?: InputMaybe<Scalars["DateTime"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  exclude_from_list?: InputMaybe<Scalars["Boolean"]["input"]>;
  folder_id?: InputMaybe<Scalars["ID"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
  location?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  sorting_direction?: InputMaybe<FairuSortingDirection>;
  sorting_field?: InputMaybe<FairuGallerySortingField>;
};

export type FairuGalleryItemList = {
  __typename: "FairuGalleryItemList";
  data: Maybe<Array<FairuAsset>>;
  paginatorInfo: Maybe<DefaultPaginator>;
};

export type FairuGalleryList = {
  __typename: "FairuGalleryList";
  data: Maybe<Array<FairuGallery>>;
  paginatorInfo: Maybe<DefaultPaginator>;
};

export type FairuGallerySortingField = "CREATED_AT" | "NAME";

export type FairuHealthStatus = {
  __typename: "FairuHealthStatus";
  /**
   * The commit the running image was built from.
   *
   * Null when the build did not record one, never a substitute: the underlying
   * setting falls back to a timestamp for cache-busting, and a timestamp shaped
   * like an answer is worse here than no answer.
   */
  commit: Maybe<Scalars["String"]["output"]>;
  healthy: Maybe<Scalars["Boolean"]["output"]>;
  /** The release this instance is running — APP_VERSION, from the release-please tag. */
  version: Maybe<Scalars["String"]["output"]>;
};

/**
 * One state a workspace can put an asset in — approved, on hold, needs retouching.
 *
 * Unlike a tag, an asset wears exactly one, and the set is curated by the
 * workspace rather than typed per file. `handle` is the stable machine name to
 * filter on: renaming a label for the people reading it never changes it.
 */
export type FairuLabel = {
  __typename: "FairuLabel";
  /** Six-digit hex, as picked in the workspace settings. */
  color: Scalars["String"]["output"];
  handle: Scalars["String"]["output"];
  id: Scalars["ID"]["output"];
  name: Scalars["String"]["output"];
  position: Scalars["Int"]["output"];
};

export type FairuLabelDto = {
  /** Six-digit hex, e.g. #00a99d. */
  color?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  /** Where it sits in the set. */
  position?: InputMaybe<Scalars["Int"]["input"]>;
};

export type FairuLicense = {
  __typename: "FairuLicense";
  active: Maybe<Scalars["Boolean"]["output"]>;
  copyright: Maybe<FairuCopyright>;
  created_at: Maybe<Scalars["DateTime"]["output"]>;
  days: Maybe<Scalars["Int"]["output"]>;
  default: Maybe<Scalars["Boolean"]["output"]>;
  end: Maybe<Scalars["DateTime"]["output"]>;
  id: Scalars["ID"]["output"];
  interval: Maybe<Scalars["Int"]["output"]>;
  name: Maybe<Scalars["String"]["output"]>;
  replace_date: Maybe<Scalars["DateTime"]["output"]>;
  replace_license: Maybe<Scalars["Boolean"]["output"]>;
  replace_license_entry: Maybe<FairuLicense>;
  replaced_by_license_entry: Maybe<FairuLicense>;
  start: Maybe<Scalars["DateTime"]["output"]>;
  type: Maybe<FairuLicenseType>;
  updated_at: Maybe<Scalars["DateTime"]["output"]>;
};

export type FairuLicenseDto = {
  active?: InputMaybe<Scalars["Boolean"]["input"]>;
  copyright_id?: InputMaybe<Scalars["ID"]["input"]>;
  days?: InputMaybe<Scalars["Int"]["input"]>;
  default?: InputMaybe<Scalars["Boolean"]["input"]>;
  end?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
  interval?: InputMaybe<Scalars["Int"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  replace_date?: InputMaybe<Scalars["DateTime"]["input"]>;
  replace_license?: InputMaybe<Scalars["Boolean"]["input"]>;
  replace_license_id?: InputMaybe<Scalars["ID"]["input"]>;
  start?: InputMaybe<Scalars["DateTime"]["input"]>;
  type?: InputMaybe<FairuLicenseType>;
};

export type FairuLicenseList = {
  __typename: "FairuLicenseList";
  data: Maybe<Array<FairuLicense>>;
  paginatorInfo: Maybe<DefaultPaginator>;
};

export type FairuLicenseType = "PERIOD" | "STANDARD";

/** One field's options with how many assets each would still leave. */
export type FairuMetadataFacet = {
  __typename: "FairuMetadataFacet";
  handle: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  options: Array<FairuMetadataFacetOption>;
  type: FairuFieldType;
};

export type FairuMetadataFacetOption = {
  __typename: "FairuMetadataFacetOption";
  label: Maybe<Scalars["String"]["output"]>;
  /**
   * Assets matching this option under every *other* condition currently set.
   * A field's own condition is excluded from its own counts, so the number
   * answers "what would I get if I ticked this" rather than "what did I get".
   * Options nothing matches are kept, at zero.
   */
  total: Scalars["Int"]["output"];
  value: Scalars["String"]["output"];
};

/**
 * One condition on a metadata field.
 *
 * Conditions on different fields are combined with AND; the values inside one
 * condition with OR. Ticking "DE" and "AT" under Market means either, ticking
 * "Vanilla" under Flavour as well means both.
 *
 * Values are written the same way for every field type: an option value for a
 * select, the text for a short text, `true`/`false` for a checkbox, `YYYY-MM-DD`
 * for a date.
 */
export type FairuMetadataFilterInput = {
  handle: Scalars["String"]["input"];
  /**
   * Match on presence instead: false finds the assets holding nothing at all for
   * this field, which is how you find what still needs filling in.
   */
  present?: InputMaybe<Scalars["Boolean"]["input"]>;
  /** Match assets holding any of these. */
  values?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

/** Presigned URL for uploading a single part */
export type FairuMultipartPart = {
  __typename: "FairuMultipartPart";
  /** Part number (1-indexed) */
  partNumber: Scalars["Int"]["output"];
  /** Presigned URL for PUT request */
  uploadUrl: Scalars["String"]["output"];
};

/** Input type for multipart upload part completion */
export type FairuMultipartPartInput = {
  /** ETag returned by S3 after uploading the part */
  etag: Scalars["String"]["input"];
  /** Part number (1-indexed) */
  partNumber: Scalars["Int"]["input"];
};

/** Response from initializing a multipart upload */
export type FairuMultipartUploadInit = {
  __typename: "FairuMultipartUploadInit";
  /** File ID */
  id: Scalars["ID"]["output"];
  /** Size of each part in bytes (only if fileSize was provided) */
  partSize: Maybe<Scalars["Int"]["output"]>;
  /** Presigned URLs for uploading each part (only if fileSize was provided) */
  parts: Maybe<Array<FairuMultipartPart>>;
  /** URL to call after upload completion to sync metadata */
  sync_url: Scalars["String"]["output"];
  /** Total number of parts (only if fileSize was provided) */
  totalParts: Maybe<Scalars["Int"]["output"]>;
  /** S3 Upload ID - required for completing the upload */
  uploadId: Scalars["String"]["output"];
};

export type FairuPdfSignatureRequestStatus =
  | "CANCELED"
  | "CREATED"
  | "DONE"
  | "FAILED"
  | "STARTED";

/**
 * One run of a podcast import.
 *
 * The counters are separate because they answer separate questions: how big the
 * feed was, how much of it was taken on, what was declined, and what broke.
 * `episodes_skipped` is the ordinary, non-alarming one — a trailer item carrying
 * no audio has nothing to import.
 *
 * `status` reaching `success` means the feed was read and its episodes were queued,
 * not that every download has finished. The audio arrives afterwards, and an
 * episode that fails on the way in is counted on `episodes_failed`.
 */
export type FairuPodcastImport = {
  __typename: "FairuPodcastImport";
  /** The channel the feed maps to. Null until the feed has been read. */
  channel_id: Maybe<Scalars["ID"]["output"]>;
  created_at: Maybe<Scalars["DateTime"]["output"]>;
  episodes_failed: Maybe<Scalars["Int"]["output"]>;
  episodes_queued: Maybe<Scalars["Int"]["output"]>;
  /** Feed items with no audio attached. Nothing to import, so nothing was. */
  episodes_skipped: Maybe<Scalars["Int"]["output"]>;
  episodes_total: Maybe<Scalars["Int"]["output"]>;
  /** What that resolved to and what was actually fetched. */
  feed_url: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  /** Why it failed, in a sentence. Null while it is going well. */
  message: Maybe<Scalars["String"]["output"]>;
  /** The address the import was started with. */
  source_url: Maybe<Scalars["String"]["output"]>;
  /** pending, importing, success or failed. */
  status: Scalars["String"]["output"];
  updated_at: Maybe<Scalars["DateTime"]["output"]>;
};

/** One channel's running playlist. Millisecond timestamps are Floats to avoid GraphQL's 32-bit Int limit. */
export type FairuRadioCommand =
  | "NEXT"
  | "PAUSE"
  | "PLAY"
  | "RESUME"
  | "RETRY"
  | "ROTATE_LINK"
  | "SEEK"
  | "STOP";

export type FairuRadioStation = {
  __typename: "FairuRadioStation";
  accent: Maybe<Scalars["String"]["output"]>;
  cover: Maybe<Scalars["String"]["output"]>;
  description: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  logo: Maybe<Scalars["String"]["output"]>;
  name: Scalars["String"]["output"];
  player_settings: Maybe<FairuVideoPlayerSettings>;
  publicDesign: Maybe<FairuChannelPublicDesign>;
  /** The current public programme, or null when off air. */
  radio: Maybe<FairuVideoChannelRadio>;
  url: Scalars["String"]["output"];
  website: Maybe<Scalars["String"]["output"]>;
};

export type FairuRadioTrack = {
  __typename: "FairuRadioTrack";
  artwork_url: Maybe<Scalars["String"]["output"]>;
  duration_seconds: Scalars["Float"]["output"];
  /** Null for inserted jingles and advertisements, which reference a file rather than an episode. */
  episode_id: Maybe<Scalars["ID"]["output"]>;
  kind: Scalars["String"]["output"];
  offset_seconds: Scalars["Float"]["output"];
  title: Scalars["String"]["output"];
};

export type FairuRakuCredential = {
  __typename: "FairuRakuCredential";
  access_key_id: Scalars["String"]["output"];
  active: Scalars["Boolean"]["output"];
  bucket: Maybe<Scalars["String"]["output"]>;
  created_at: Scalars["DateTime"]["output"];
  expires_at: Maybe<Scalars["DateTime"]["output"]>;
  id: Scalars["ID"]["output"];
  last_used_at: Maybe<Scalars["DateTime"]["output"]>;
  name: Maybe<Scalars["String"]["output"]>;
  permissions: Array<Scalars["String"]["output"]>;
};

export type FairuRakuCredentialWithSecret = {
  __typename: "FairuRakuCredentialWithSecret";
  access_key_id: Scalars["String"]["output"];
  bucket: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  name: Maybe<Scalars["String"]["output"]>;
  permissions: Array<Scalars["String"]["output"]>;
  secret_access_key: Scalars["String"]["output"];
};

export type FairuResolvedAdClip = {
  __typename: "FairuResolvedAdClip";
  click_url: Maybe<Scalars["String"]["output"]>;
  duration: Scalars["Float"]["output"];
  id: Scalars["ID"]["output"];
  position: Scalars["String"]["output"];
  skip_after: Maybe<Scalars["Float"]["output"]>;
  src: Scalars["String"]["output"];
  time: Scalars["Float"]["output"];
  title: Scalars["String"]["output"];
};

export type FairuRole = {
  __typename: "FairuRole";
  created_at: Maybe<Scalars["DateTime"]["output"]>;
  id: Scalars["ID"]["output"];
  name: Maybe<Scalars["String"]["output"]>;
  permissions: Maybe<Array<Scalars["String"]["output"]>>;
  updated_at: Maybe<Scalars["DateTime"]["output"]>;
};

export type FairuRoleDto = {
  id?: InputMaybe<Scalars["ID"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  permissions?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type FairuRoleList = {
  __typename: "FairuRoleList";
  data: Maybe<Array<FairuRole>>;
  paginatorInfo: Maybe<DefaultPaginator>;
};

export type FairuSortingDirection = "ASC" | "DESC";

export type FairuTag = {
  __typename: "FairuTag";
  color: Maybe<Scalars["String"]["output"]>;
  created_at: Maybe<Scalars["DateTime"]["output"]>;
  description: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  name: Maybe<Scalars["String"]["output"]>;
  updated_at: Maybe<Scalars["DateTime"]["output"]>;
};

export type FairuTagDto = {
  color?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
};

export type FairuTagList = {
  __typename: "FairuTagList";
  data: Maybe<Array<FairuTag>>;
  paginatorInfo: Maybe<DefaultPaginator>;
};

export type FairuTenant = {
  __typename: "FairuTenant";
  ai_language: Maybe<Scalars["String"]["output"]>;
  avatar: Maybe<FairuAsset>;
  /** Block files with error - if true, files with errors will not have a URL (default: true) */
  block_files_with_error: Maybe<Scalars["Boolean"]["output"]>;
  created_at: Maybe<Scalars["DateTime"]["output"]>;
  /** Custom domain */
  custom_domain: Maybe<Scalars["String"]["output"]>;
  /** Status of the custom domain creatoin process */
  custom_domain_status: Maybe<FairuCustomDomainStatus>;
  /** If this flag is true we have identified a valid CNAME entry */
  custom_domain_verified: Maybe<Scalars["Boolean"]["output"]>;
  /** Fallback image shown when a file is not found */
  fallback_image: Maybe<FairuAsset>;
  /** Fallback image shown when a file is blocked (e.g. missing license) */
  fallback_image_blocked: Maybe<FairuAsset>;
  /** File policy entry - should at least one copyright entry be enforced */
  force_filce_copyright: Maybe<Scalars["Boolean"]["output"]>;
  /** File policy entry - should alternative text for files be enforced */
  force_file_alt: Maybe<Scalars["Boolean"]["output"]>;
  /** File policy entry - should a caption text be enforced */
  force_file_caption: Maybe<Scalars["Boolean"]["output"]>;
  /** File policy entry - should a description be enforced */
  force_file_description: Maybe<Scalars["Boolean"]["output"]>;
  /** File policy active? */
  force_file_policy: Maybe<Scalars["Boolean"]["output"]>;
  /** Will license use enforced - if this flag is set to true - files without a valid license will be blocked */
  force_license: Maybe<Scalars["Boolean"]["output"]>;
  id: Scalars["ID"]["output"];
  /** Whether this tenant is a sub-tenant */
  is_sub_tenant: Maybe<Scalars["Boolean"]["output"]>;
  name: Maybe<Scalars["String"]["output"]>;
  /** Parent tenant ID (null if standalone) */
  parent_id: Maybe<Scalars["ID"]["output"]>;
  /** Sub-tenants of this tenant */
  sub_tenants: Maybe<Array<FairuTenant>>;
  trial_ends_at: Maybe<Scalars["DateTime"]["output"]>;
  updated_at: Maybe<Scalars["DateTime"]["output"]>;
  use_ai: Maybe<Scalars["Boolean"]["output"]>;
  use_ai_onupload: Maybe<Scalars["Boolean"]["output"]>;
};

/**
 * Result of creating a new tenant via the createFairuTenant mutation.
 *
 * This type contains all the information needed to start using the new tenant,
 * including a full-access API key that is only shown once.
 */
export type FairuTenantCreationResult = {
  __typename: "FairuTenantCreationResult";
  /**
   * Full-access API key for the new tenant.
   *
   * IMPORTANT: This key is only shown once! Store it securely.
   * The key has all permissions and can be used immediately to:
   * - Upload and manage files
   * - Create folders
   * - Manage copyrights and licenses
   * - Configure tenant settings
   * - And more...
   *
   * If lost, generate a new key via the tenant settings or API.
   */
  api_key: Scalars["String"]["output"];
  /** ISO 8601 timestamp when the tenant was created */
  created_at: Scalars["String"]["output"];
  /** Unique identifier for the new tenant (UUID) */
  id: Scalars["ID"]["output"];
  /** Name of the tenant */
  name: Scalars["String"]["output"];
};

export type FairuUploadLink = {
  __typename: "FairuUploadLink";
  /** This will be the ID for the File after uploading */
  id: Scalars["ID"]["output"];
  /** Mime type is returned to help you identify the file type */
  mime: Maybe<Scalars["String"]["output"]>;
  /** Call this url via GET-Request after uploading. This step is required. */
  sync_url: Maybe<Scalars["String"]["output"]>;
  /** Use this url to upload the file */
  upload_url: Scalars["String"]["output"];
};

export type FairuUploadShareLinkExpiration =
  | "NEVER"
  | "ONE_DAY"
  | "ONE_HOUR"
  | "SEVEN_DAYS"
  | "SIX_HOURS"
  | "THIRTY_DAYS";

export type FairuUploadType = "DOWNLOAD" | "STANDARD";

export type FairuUser = {
  __typename: "FairuUser";
  email: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  name: Maybe<Scalars["String"]["output"]>;
  owner: Maybe<Scalars["Boolean"]["output"]>;
  status: Maybe<FairuUserStatus>;
};

export type FairuUserList = {
  __typename: "FairuUserList";
  data: Maybe<Array<FairuUser>>;
  paginatorInfo: Maybe<DefaultPaginator>;
};

export type FairuUserStatus = "ACCEPTED" | "CREATED" | "DECLINED" | "PENDING";

/**
 * A series of videos, organised into seasons.
 *
 * Additive: no existing type or field changes shape. `videoChannels` is gated by
 * the `video_channels` feature — a workspace that has not switched it on gets an
 * empty list rather than an error, so a client can ask unconditionally.
 *
 * One type serves two callers. The workspace that owns the channel reaches it
 * through `fairuVideoChannel`; a stranger reaches a published one through
 * `fairuPublicVideoChannel`. Rather than a second type — which a federated gateway
 * would have to compose separately — the boundary is drawn per field with
 * `@ownerOnly`, exactly as it is on FairuAsset. Public by design, because a visitor
 * to the channel page already sees them: `name`, `slug`, `description`,
 * `cover_image`, `seasons`, `episodes`, `embed`. Everything else answers null
 * outside the workspace.
 */
export type FairuVideoChannel = {
  __typename: "FairuVideoChannel";
  /** Whether the channel is published. A publishing setting, not a visitor's business. */
  active: Maybe<Scalars["Boolean"]["output"]>;
  /** Private creative selection and placement configuration. */
  ad_clips: Maybe<Scalars["JSON"]["output"]>;
  /** Who made the show, the rights line, and 'episodic' or 'serial'. */
  author: Maybe<Scalars["String"]["output"]>;
  /** Automatically import ready public files from the channel and season folders. Off by default. */
  auto_import_files: Scalars["Boolean"]["output"];
  /** Clients should automatically join and follow the shared playback clock. Off by default. */
  auto_sync: Scalars["Boolean"]["output"];
  copyright: Maybe<Scalars["String"]["output"]>;
  /** The still shown before anything plays. Falls back to the first episode's poster. */
  cover_image: Maybe<FairuAsset>;
  created_at: Maybe<Scalars["DateTime"]["output"]>;
  description: Maybe<Scalars["String"]["output"]>;
  /**
   * A ready-made embed of the channel's public page.
   *
   * Null until the channel is published, for the same reason the channel screen
   * hides its public link before then: the page answers 404, so handing out its
   * address would be a promise the app cannot keep.
   */
  embed: Maybe<FairuVideoEmbed>;
  /**
   * The aspect ratio this channel enforces at intake — '4:3', '16:9' or '9:16',
   * or null when anything goes. A video that does not fit is refused when an
   * episode is created; episodes that predate the setting stay and are hinted at.
   */
  enforced_format: Maybe<Scalars["String"]["output"]>;
  /** The channel's saved episode order. */
  episode_order: Maybe<FairuVideoChannelEpisodeOrder>;
  /**
   * Every episode of every season. Omit orderBy to use the channel's saved
   * order grouped by season. An explicit publication-date order sorts across
   * seasons; undated episodes come last in either direction.
   */
  episodes: Maybe<Array<FairuVideoChannelEpisode>>;
  /** Whether the show declares explicit content. */
  explicit: Maybe<Scalars["Boolean"]["output"]>;
  id: Scalars["ID"]["output"];
  /** The Apple Podcasts category and subcategory this show is submitted under. */
  itunes_category: Maybe<Scalars["String"]["output"]>;
  itunes_subcategory: Maybe<Scalars["String"]["output"]>;
  itunes_type: Maybe<Scalars["String"]["output"]>;
  /**
   * What the channel is: `video`, `audio` or `radio`.
   *
   * A podcast is heard rather than watched, and the difference is not cosmetic —
   * it decides which player renders. A client building its own surface has to be
   * able to make the same choice, which is why this is public.
   */
  kind: Maybe<Scalars["String"]["output"]>;
  name: Maybe<Scalars["String"]["output"]>;
  owner_email: Maybe<Scalars["String"]["output"]>;
  /**
   * The ownership address, withheld outside the workspace.
   *
   * It is a real mailbox belonging to a real person, published in the feed
   * because Apple requires it there — that is a decision the workspace made,
   * not a reason to hand it to every caller of this API.
   */
  owner_name: Maybe<Scalars["String"]["output"]>;
  /**
   * Plays per day across the whole channel, newest first.
   *
   * `days` counts back from today inclusive, so `days: 7` is a week. Capped at
   * 365, defaults to 30.
   */
  play_statistics: Maybe<Array<FairuVideoPlayStatistic>>;
  /**
   * The shared clock started by startFairuVideoChannelPlaylist. Null when stopped,
   * disabled, unpublished, or a snapshotted episode is no longer playable.
   * Disabling or unpublishing the channel clears its clock; re-enable and start
   * explicitly to broadcast again.
   * Clients use server_time_ms to estimate clock skew, then advance from
   * started_at_ms over items' frozen durations, looping when loop is true.
   * New episodes join on the next start, so a running timeline never shifts.
   * auto_sync instructs clients to join the current position and correct drift;
   * it does not bypass browser autoplay consent or change local volume.
   */
  playback: Maybe<FairuVideoChannelPlayback>;
  /**
   * How the player behaves on this channel.
   *
   * Every field answers, whether or not the channel was ever configured — the
   * settings are normalised on the way out, so "never configured" arrives as the
   * defaults rather than as null. Public for the same reason `embed` is: a CMS
   * building its own player around the same video has to be able to build the
   * one the channel's own page shows.
   */
  player_settings: Maybe<FairuVideoPlayerSettings>;
  /**
   * This channel's published, playable episodes as one list. Empty unless
   * playlist_enabled is on. Omit shuffle to follow playlist_shuffle; use false
   * for the saved episode order. The same seed produces the same shuffle for
   * every caller. Without a seed, the channel ID is used.
   */
  playlist: Array<FairuVideoChannelEpisode>;
  /** Treat this channel's published episodes as a playlist. Off by default. */
  playlist_enabled: Scalars["Boolean"]["output"];
  /** Shuffle by default when a playlist request omits its shuffle argument. */
  playlist_shuffle: Scalars["Boolean"]["output"];
  /**
   * Total plays across every episode of the channel.
   *
   * Null outside the workspace rather than 0 — `@ownerOnly` comes first in the
   * directive list so it wraps the sum and the sum never runs, because 0 would
   * read as "nobody watched it" instead of "you may not ask".
   */
  plays: Maybe<Scalars["Int"]["output"]>;
  /** Private station programming settings (jingle interval and sources). */
  radio_settings: Maybe<Scalars["JSON"]["output"]>;
  seasons: Maybe<Array<FairuVideoChannelSeason>>;
  /** URL-safe name, unique inside the workspace. */
  slug: Maybe<Scalars["String"]["output"]>;
  updated_at: Maybe<Scalars["DateTime"]["output"]>;
};

/**
 * A series of videos, organised into seasons.
 *
 * Additive: no existing type or field changes shape. `videoChannels` is gated by
 * the `video_channels` feature — a workspace that has not switched it on gets an
 * empty list rather than an error, so a client can ask unconditionally.
 *
 * One type serves two callers. The workspace that owns the channel reaches it
 * through `fairuVideoChannel`; a stranger reaches a published one through
 * `fairuPublicVideoChannel`. Rather than a second type — which a federated gateway
 * would have to compose separately — the boundary is drawn per field with
 * `@ownerOnly`, exactly as it is on FairuAsset. Public by design, because a visitor
 * to the channel page already sees them: `name`, `slug`, `description`,
 * `cover_image`, `seasons`, `episodes`, `embed`. Everything else answers null
 * outside the workspace.
 */
export type FairuVideoChannelEmbedArgs = {
  height?: InputMaybe<Scalars["Int"]["input"]>;
  width?: InputMaybe<Scalars["Int"]["input"]>;
};

/**
 * A series of videos, organised into seasons.
 *
 * Additive: no existing type or field changes shape. `videoChannels` is gated by
 * the `video_channels` feature — a workspace that has not switched it on gets an
 * empty list rather than an error, so a client can ask unconditionally.
 *
 * One type serves two callers. The workspace that owns the channel reaches it
 * through `fairuVideoChannel`; a stranger reaches a published one through
 * `fairuPublicVideoChannel`. Rather than a second type — which a federated gateway
 * would have to compose separately — the boundary is drawn per field with
 * `@ownerOnly`, exactly as it is on FairuAsset. Public by design, because a visitor
 * to the channel page already sees them: `name`, `slug`, `description`,
 * `cover_image`, `seasons`, `episodes`, `embed`. Everything else answers null
 * outside the workspace.
 */
export type FairuVideoChannelEpisodesArgs = {
  orderBy?: InputMaybe<FairuVideoChannelEpisodeOrder>;
};

/**
 * A series of videos, organised into seasons.
 *
 * Additive: no existing type or field changes shape. `videoChannels` is gated by
 * the `video_channels` feature — a workspace that has not switched it on gets an
 * empty list rather than an error, so a client can ask unconditionally.
 *
 * One type serves two callers. The workspace that owns the channel reaches it
 * through `fairuVideoChannel`; a stranger reaches a published one through
 * `fairuPublicVideoChannel`. Rather than a second type — which a federated gateway
 * would have to compose separately — the boundary is drawn per field with
 * `@ownerOnly`, exactly as it is on FairuAsset. Public by design, because a visitor
 * to the channel page already sees them: `name`, `slug`, `description`,
 * `cover_image`, `seasons`, `episodes`, `embed`. Everything else answers null
 * outside the workspace.
 */
export type FairuVideoChannelPlay_StatisticsArgs = {
  days?: InputMaybe<Scalars["Int"]["input"]>;
};

/**
 * A series of videos, organised into seasons.
 *
 * Additive: no existing type or field changes shape. `videoChannels` is gated by
 * the `video_channels` feature — a workspace that has not switched it on gets an
 * empty list rather than an error, so a client can ask unconditionally.
 *
 * One type serves two callers. The workspace that owns the channel reaches it
 * through `fairuVideoChannel`; a stranger reaches a published one through
 * `fairuPublicVideoChannel`. Rather than a second type — which a federated gateway
 * would have to compose separately — the boundary is drawn per field with
 * `@ownerOnly`, exactly as it is on FairuAsset. Public by design, because a visitor
 * to the channel page already sees them: `name`, `slug`, `description`,
 * `cover_image`, `seasons`, `episodes`, `embed`. Everything else answers null
 * outside the workspace.
 */
export type FairuVideoChannelPlaylistArgs = {
  seed?: InputMaybe<Scalars["String"]["input"]>;
  shuffle?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type FairuVideoChannelEpisode = {
  __typename: "FairuVideoChannelEpisode";
  /** A publishing setting. Withheld outside the workspace — and an episode that is off is not listed to a visitor at all. */
  active: Maybe<Scalars["Boolean"]["output"]>;
  /** The effective public playback plan. Only eligible public media is resolved. */
  advertising: Maybe<FairuEpisodeAdvertising>;
  /** Width divided by height, for a CSS aspect-ratio on the frame. */
  aspect_ratio: Maybe<Scalars["Float"]["output"]>;
  /** The video itself. Null if it was deleted or moved out of the workspace. */
  asset: Maybe<FairuAsset>;
  /**
   * The picture for this episode: its own cover, or the show's when it has none.
   *
   * Not the same as `asset`. That is the episode itself — the video or the
   * audio file — and for a podcast it has no picture in it at all, which is why
   * a client that drew rows from `asset` drew nothing. This resolves the
   * fallback once, here, instead of in every caller.
   *
   * Null only when neither the episode nor the channel has a cover.
   */
  cover_image: Maybe<FairuAsset>;
  description: Maybe<Scalars["String"]["output"]>;
  /**
   * A ready-made embed of the episode's video.
   *
   * Points at `/embed/{file}`, the player page the app already hands out for a
   * single video. Null when the video is gone, because there is nothing to play.
   */
  embed: Maybe<FairuVideoEmbed>;
  /**
   * What this item is in the run of the show: `full`, `trailer` or `bonus`.
   *
   * A client is expected to keep the last two out of the numbered sequence — a
   * trailer for next season sitting in the list as episode 11 is the mistake the
   * tag exists to prevent.
   */
  episode_type: Maybe<Scalars["String"]["output"]>;
  /**
   * Whether this one episode declares itself explicit.
   *
   * Raises the show's own declaration, never lowers it: the feed emits the tag
   * on an item only when the episode says yes, because at item level it
   * overrides the channel and a `false` would clear an explicit show's
   * declaration on every episode of it.
   */
  explicit: Maybe<Scalars["Boolean"]["output"]>;
  id: Scalars["ID"]["output"];
  number: Maybe<Scalars["Int"]["output"]>;
  /**
   * How the episode should be framed: landscape, portrait or square.
   *
   * A channel can hold both a 16:9 documentary and a vertical clip, and a player
   * sized for one letterboxes the other into a stripe. Carried on the episode so
   * a surface can size its frame before the video loads.
   */
  orientation: Maybe<FairuVideoOrientation>;
  /**
   * Plays per day for this episode, newest first.
   *
   * `days` counts back from today inclusive, so `days: 7` is a week. Capped at
   * 365, defaults to 30.
   */
  play_statistics: Maybe<Array<FairuVideoPlayStatistic>>;
  /**
   * How often the episode was played.
   *
   * The running total on the episode itself, so a list of thirty rows does not
   * cost thirty aggregates. Null outside the workspace rather than 0.
   */
  plays: Maybe<Scalars["Int"]["output"]>;
  position: Maybe<Scalars["Int"]["output"]>;
  /**
   * The release window, and both ends may be open.
   *
   * `publish_at` is the moment the episode starts answering on every public
   * surface — the channel page, its own address, the feed and its chapters file
   * — and `unpublish_at` the moment it stops. Null on either side means no bound
   * there. Nothing is flipped by a job: the window is read on every request, so
   * an episode is out the second it is due and never a queue's delay later.
   *
   * Not to be confused with `published_at`, which is the date the episode
   * carries — what the feed puts in `pubDate` and what the list is sorted by. A
   * back catalogue has thirty different `published_at` values and no
   * `publish_at` at all.
   *
   * Publishing settings, so withheld outside the workspace: to a visitor an
   * episode that is not out yet does not exist, which is a stronger answer than
   * telling them when it will.
   */
  publish_at: Maybe<Scalars["DateTime"]["output"]>;
  /** The date the episode carries. Sorted on, and published as `pubDate`. */
  published_at: Maybe<Scalars["DateTime"]["output"]>;
  /**
   * The notes under the episode, as markup.
   *
   * Where `description` is the blurb a list shows, this is the links, the
   * timestamps and the credits — the feed publishes it as `content:encoded`.
   * Sanitised on the way in: an allowlist of ordinary text markup and links,
   * because it is rendered into pages Fairu does not control.
   *
   * Answers the description for an episode that has no notes of its own, so a
   * caller rendering this never has to fall back for itself.
   */
  show_notes: Maybe<Scalars["String"]["output"]>;
  title: Maybe<Scalars["String"]["output"]>;
  unpublish_at: Maybe<Scalars["DateTime"]["output"]>;
};

export type FairuVideoChannelEpisodeEmbedArgs = {
  height?: InputMaybe<Scalars["Int"]["input"]>;
  width?: InputMaybe<Scalars["Int"]["input"]>;
};

export type FairuVideoChannelEpisodePlay_StatisticsArgs = {
  days?: InputMaybe<Scalars["Int"]["input"]>;
};

export type FairuVideoChannelEpisodeInput = {
  active?: InputMaybe<Scalars["Boolean"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  /** `full`, `trailer` or `bonus`. Anything else is refused rather than corrected. */
  episode_type?: InputMaybe<Scalars["String"]["input"]>;
  /** Whether this episode declares itself explicit. Raises the show's declaration, never lowers it. */
  explicit?: InputMaybe<Scalars["Boolean"]["input"]>;
  /** The video. Has to be an active video file in the same workspace. */
  file_id: Scalars["ID"]["input"];
  /**
   * The whole timeline, replaced wholesale.
   *
   * The complete list every time — a marker left out of the list is a marker
   * deleted, because there is no way to tell the two apart. Up to 100 of them,
   * and each has to sit inside the episode's own running time.
   */
  markers?: InputMaybe<Array<FairuVideoMarkerInput>>;
  number?: InputMaybe<Scalars["Int"]["input"]>;
  position?: InputMaybe<Scalars["Int"]["input"]>;
  /**
   * When the episode becomes visible, and when it stops being.
   *
   * Both optional and independent of `active`, which still has the last word: an
   * episode that is switched off stays off whatever the dates say. Leave both out
   * and it is public as soon as it is active, which is how every episode behaved
   * before this existed.
   *
   * Read on every request rather than applied by a job, so a release is accurate
   * to the second — and `unpublish_at` has to come after `publish_at`.
   */
  publish_at?: InputMaybe<Scalars["DateTime"]["input"]>;
  /** The date the episode carries — `pubDate` in the feed, and what the list is sorted by. Defaults to now. */
  published_at?: InputMaybe<Scalars["DateTime"]["input"]>;
  /**
   * The notes under the episode, as markup, published as `content:encoded`.
   *
   * Sanitised on the way in rather than trusted: paragraphs, lists, emphasis and
   * links survive, everything else is unwrapped and scripts are dropped whole.
   * Leave it out and the feed falls back to `description`.
   */
  show_notes?: InputMaybe<Scalars["String"]["input"]>;
  title: Scalars["String"]["input"];
  unpublish_at?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type FairuVideoChannelEpisodeOrder =
  | "MANUAL"
  | "PUBLISHED_AT_ASC"
  | "PUBLISHED_AT_DESC";

export type FairuVideoChannelEpisodeUpdateInput = {
  active?: InputMaybe<Scalars["Boolean"]["input"]>;
  /** Null restores channel inheritance. */
  ad_clips?: InputMaybe<FairuChannelAdClipsInput>;
  ads_enabled?: InputMaybe<Scalars["Boolean"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  markers?: InputMaybe<Array<FairuVideoMarkerInput>>;
  position?: InputMaybe<Scalars["Int"]["input"]>;
  publish_at?: InputMaybe<Scalars["DateTime"]["input"]>;
  published_at?: InputMaybe<Scalars["DateTime"]["input"]>;
  title: Scalars["String"]["input"];
  unpublish_at?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type FairuVideoChannelInput = {
  active?: InputMaybe<Scalars["Boolean"]["input"]>;
  ad_clips?: InputMaybe<FairuChannelAdClipsInput>;
  /** Who made the show, and the rights line under it. */
  author?: InputMaybe<Scalars["String"]["input"]>;
  auto_import_files?: InputMaybe<Scalars["Boolean"]["input"]>;
  auto_sync?: InputMaybe<Scalars["Boolean"]["input"]>;
  copyright?: InputMaybe<Scalars["String"]["input"]>;
  cover_file_id?: InputMaybe<Scalars["ID"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  /** '4:3', '16:9' or '9:16' to enforce that ratio at intake; null enforces nothing. */
  enforced_format?: InputMaybe<Scalars["String"]["input"]>;
  episode_order?: InputMaybe<FairuVideoChannelEpisodeOrder>;
  exclude_from_list?: InputMaybe<Scalars["Boolean"]["input"]>;
  /** The show's own declaration. Each episode may raise it, never lower it. */
  explicit?: InputMaybe<Scalars["Boolean"]["input"]>;
  folder_id?: InputMaybe<Scalars["ID"]["input"]>;
  folder_recursive?: InputMaybe<Scalars["Boolean"]["input"]>;
  /**
   * The Apple Podcasts category, e.g. "Technology". Required by their
   * submission form and by nothing else — a show without one can be subscribed
   * to by hand and listed nowhere.
   */
  itunes_category?: InputMaybe<Scalars["String"]["input"]>;
  /** A subcategory of the above, e.g. "Software How-To". Rendered nested inside it. */
  itunes_subcategory?: InputMaybe<Scalars["String"]["input"]>;
  /**
   * 'episodic' or 'serial' — whether the newest episode belongs at the top or
   * the first one does. Anything else is read as 'episodic'.
   */
  itunes_type?: InputMaybe<Scalars["String"]["input"]>;
  kind?: InputMaybe<FairuChannelKind>;
  logo_file_id?: InputMaybe<Scalars["ID"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  owner_email?: InputMaybe<Scalars["String"]["input"]>;
  /** The address Apple sends the ownership mail to. Without it the show cannot be claimed. */
  owner_name?: InputMaybe<Scalars["String"]["input"]>;
  playlist_enabled?: InputMaybe<Scalars["Boolean"]["input"]>;
  playlist_shuffle?: InputMaybe<Scalars["Boolean"]["input"]>;
  public_design?: InputMaybe<Scalars["JSON"]["input"]>;
  radio_settings?: InputMaybe<Scalars["JSON"]["input"]>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
  website_url?: InputMaybe<Scalars["String"]["input"]>;
};

export type FairuVideoChannelList = {
  __typename: "FairuVideoChannelList";
  data: Maybe<Array<FairuVideoChannel>>;
  paginatorInfo: Maybe<DefaultPaginator>;
};

export type FairuVideoChannelPlayback = {
  __typename: "FairuVideoChannelPlayback";
  auto_sync: Scalars["Boolean"]["output"];
  current_episode: Maybe<FairuVideoChannelEpisode>;
  /** Zero-based index in items. Null when the non-looping playlist has finished. */
  current_index: Maybe<Scalars["Int"]["output"]>;
  duration_seconds: Scalars["Float"]["output"];
  elapsed_seconds: Scalars["Float"]["output"];
  items: Array<FairuVideoChannelPlaylistItem>;
  loop: Scalars["Boolean"]["output"];
  playing: Scalars["Boolean"]["output"];
  /** Seconds into the current episode; zero when the non-looping playlist has finished. */
  position_seconds: Scalars["Float"]["output"];
  seed: Scalars["String"]["output"];
  server_time_ms: Scalars["Float"]["output"];
  shuffle: Scalars["Boolean"]["output"];
  started_at_ms: Scalars["Float"]["output"];
};

export type FairuVideoChannelPlaylistItem = {
  __typename: "FairuVideoChannelPlaylistItem";
  duration_seconds: Scalars["Float"]["output"];
  episode: FairuVideoChannelEpisode;
  offset_seconds: Scalars["Float"]["output"];
};

export type FairuVideoChannelRadio = {
  __typename: "FairuVideoChannelRadio";
  /** Public read-only broadcast channel, scoped to this listener token. */
  broadcast_channel: Scalars["String"]["output"];
  /** Broadcast event name. Events omit items; refetch the full state when program_revision changes. */
  broadcast_event: Scalars["String"]["output"];
  channel_id: Scalars["ID"]["output"];
  current_index: Maybe<Scalars["Int"]["output"]>;
  current_title: Maybe<Scalars["String"]["output"]>;
  duration_seconds: Scalars["Float"]["output"];
  elapsed_seconds: Scalars["Float"]["output"];
  /** Null for a permanent radio. Otherwise the ISO 8601 expiry of its listening link. */
  expires_at: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  items: Array<FairuRadioTrack>;
  /** Active browser playback sessions, renewed every 15 seconds and expired after 45 seconds. */
  listener_count: Scalars["Int"]["output"];
  /** Anonymous POST heartbeat endpoint: listener_id (UUID), sequence (increasing integer), listening (boolean). */
  listener_url: Scalars["String"]["output"];
  loop: Scalars["Boolean"]["output"];
  name: Scalars["String"]["output"];
  position_seconds: Scalars["Float"]["output"];
  /** Changes when the programme items are replaced. Refetch the full state on change. */
  program_revision: Scalars["Int"]["output"];
  /** preparing, ready, scheduled or failed; null without a pending jingle update. */
  program_update: Maybe<Scalars["String"]["output"]>;
  revision: Scalars["Int"]["output"];
  /** Unix milliseconds as a string to avoid GraphQL Int overflow. */
  server_time_ms: Scalars["String"]["output"];
  share_url: Scalars["String"]["output"];
  shuffle: Scalars["Boolean"]["output"];
  state_url: Scalars["String"]["output"];
  /** preparing, failed, playing, paused, stopped, ended or unavailable */
  status: Scalars["String"]["output"];
  stream_origin_ms: Maybe<Scalars["String"]["output"]>;
  /** Live HLS rendition. Reattach on revision changes and synchronize against server_time_ms. */
  stream_url: Maybe<Scalars["String"]["output"]>;
};

export type FairuVideoChannelRadioInput = {
  autoplay?: InputMaybe<Scalars["Boolean"]["input"]>;
  expires_in_hours?: InputMaybe<Scalars["Int"]["input"]>;
  loop?: InputMaybe<Scalars["Boolean"]["input"]>;
  name: Scalars["String"]["input"];
  /** Create a listening link without an expiry. Playback can still be stopped and links can still be replaced. */
  permanent?: InputMaybe<Scalars["Boolean"]["input"]>;
  shuffle?: InputMaybe<Scalars["Boolean"]["input"]>;
};

/**
 * One episode moving in or out of view, for a workspace's release calendar.
 *
 * A flat row rather than a nested episode, because a calendar draws a line per
 * event and needs the channel's name beside the title — the show is what tells two
 * rows on the same afternoon apart. It is not `FairuVideoChannelEpisode`: that type
 * answers for one channel a caller already has, while this crosses all of them.
 */
export type FairuVideoChannelScheduleEntry = {
  __typename: "FairuVideoChannelScheduleEntry";
  /** Whether the episode is switched on at all. A draft with a date is still a plan. */
  active: Scalars["Boolean"]["output"];
  channel: FairuVideoChannelSummary;
  /** The episode this row is about. Ask `fairuVideoChannel` for the rest of it. */
  id: Scalars["ID"]["output"];
  /** The two ends of the release window. At least one of them falls in the range. */
  publish_at: Maybe<Scalars["DateTime"]["output"]>;
  /** The date the episode carries, which is not when it goes live. See the episode type. */
  published_at: Maybe<Scalars["DateTime"]["output"]>;
  /** Optional: a season may be called Specials and have no number. */
  season_number: Maybe<Scalars["Int"]["output"]>;
  state: FairuVideoReleaseState;
  title: Scalars["String"]["output"];
  unpublish_at: Maybe<Scalars["DateTime"]["output"]>;
};

export type FairuVideoChannelSeason = {
  __typename: "FairuVideoChannelSeason";
  /** A publishing setting. Withheld outside the workspace — and a season that is off is not listed to a visitor at all. */
  active: Maybe<Scalars["Boolean"]["output"]>;
  description: Maybe<Scalars["String"]["output"]>;
  /** Override the saved episode order for this season. Undated episodes come last. */
  episodes: Maybe<Array<FairuVideoChannelEpisode>>;
  id: Scalars["ID"]["output"];
  name: Maybe<Scalars["String"]["output"]>;
  /** Optional: a season may be called Specials and have no number. */
  number: Maybe<Scalars["Int"]["output"]>;
  position: Maybe<Scalars["Int"]["output"]>;
};

export type FairuVideoChannelSeasonEpisodesArgs = {
  orderBy?: InputMaybe<FairuVideoChannelEpisodeOrder>;
};

export type FairuVideoChannelSeasonInput = {
  active?: InputMaybe<Scalars["Boolean"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  number?: InputMaybe<Scalars["Int"]["input"]>;
  position?: InputMaybe<Scalars["Int"]["input"]>;
};

/** Just enough of a channel to name it in a list that crosses several. */
export type FairuVideoChannelSummary = {
  __typename: "FairuVideoChannelSummary";
  id: Scalars["ID"]["output"];
  /** `video` or `audio` — what the player does with it. */
  kind: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  slug: Maybe<Scalars["String"]["output"]>;
};

/**
 * One embed, ready to paste.
 *
 * The same two surfaces the UI has and no third one invented for the API: a
 * channel embeds its public page, an episode embeds the player page for its video.
 */
export type FairuVideoEmbed = {
  __typename: "FairuVideoEmbed";
  /** Width over height, for a container that reserves the space before the frame loads. */
  aspect_ratio: Maybe<Scalars["Float"]["output"]>;
  height: Maybe<Scalars["Int"]["output"]>;
  /**
   * The snippet to paste: a placeholder and Fairu's loader script.
   *
   * The loader mounts the frame and then keeps it at the height the frame
   * reports, which is the part a plain iframe cannot do — a height written into a
   * snippet is a guess made once, and it is still there when the channel turns
   * out to be audio, grows a playlist, or is read on a phone.
   */
  html: Maybe<Scalars["String"]["output"]>;
  /**
   * The same embed as a bare iframe, sized and titled.
   *
   * For hosts where a script cannot run — an editor that strips `<script>`, a
   * newsletter, a sandbox. Same frame, same player settings; only the height
   * stops following the content.
   */
  iframe: Maybe<Scalars["String"]["output"]>;
  /** What goes in an iframe's `src`. */
  url: Maybe<Scalars["String"]["output"]>;
  /** The size written into the iframe. Height is derived from the width unless it is given. */
  width: Maybe<Scalars["Int"]["output"]>;
};

/**
 * One mark on an episode's timeline.
 *
 * Four kinds share one list because they are one thing to the person setting them:
 * a time on a line, marked while watching. What the kind decides is who sees it —
 * `chapter` is the only one that reaches the public chapters file, and `ad` is
 * deliberately not in it: publishing an ad break as a chapter would hand a podcast
 * client the timings of the adverts and invite it to jump straight past them.
 */
export type FairuVideoMarkerInput = {
  /** A plain `#rrggbb` for the timeline, or nothing. */
  color?: InputMaybe<Scalars["String"]["input"]>;
  /**
   * Kept when it is given, minted when it is not.
   *
   * The player tells markers apart by it between renders, so an id that changed
   * on every save would make the active chapter jump while somebody is watching.
   */
  id?: InputMaybe<Scalars["ID"]["input"]>;
  /** `chapter`, `ad`, `infocard` or `overlay`. Defaults to `chapter`. */
  kind?: InputMaybe<Scalars["String"]["input"]>;
  /** An ad marker's own VAST tag. Empty means the episode's, then the channel's. */
  tag_url?: InputMaybe<Scalars["String"]["input"]>;
  /** Seconds from the start of the episode. Has to be inside it. */
  time: Scalars["Float"]["input"];
  /** What the mark is called. Optional — a chapter with no name is a jump point. */
  title?: InputMaybe<Scalars["String"]["input"]>;
};

export type FairuVideoOrientation = "landscape" | "portrait" | "square";

/** Plays on one day. */
export type FairuVideoPlayStatistic = {
  __typename: "FairuVideoPlayStatistic";
  date: Maybe<Scalars["Date"]["output"]>;
  plays: Maybe<Scalars["Int"]["output"]>;
};

/**
 * How the player behaves on a channel.
 *
 * Every option maps to a prop `@fairu/player` actually reads, and the names are
 * the server's own — `App\\Support\\VideoPlayerSettings` is the list, and the
 * mapping onto player props lives in one place on the client. A field here that
 * the player has no prop for would be a setting nobody could obey.
 *
 * Note `allow_seeking`: it is named for what it grants, while the player names it
 * `seekingDisabled`. Every switch in this type reads "true means the viewer has
 * it", which is worth one inversion in one place rather than one member of the set
 * that reads backwards.
 */
export type FairuVideoPlayerSettings = {
  __typename: "FairuVideoPlayerSettings";
  /**
   * The player's accent as `#rrggbb`, or empty for the one its own stylesheet
   * carries.
   *
   * Empty rather than the default spelled out, so a channel that never chose a
   * colour still follows the default if it ever moves.
   */
  accent_color: Maybe<Scalars["String"]["output"]>;
  /** True means the viewer may scrub. False is for material that has to be watched through. */
  allow_seeking: Maybe<Scalars["Boolean"]["output"]>;
  auto_hide_controls: Maybe<Scalars["Boolean"]["output"]>;
  /** Start playing on its own. Most browsers only allow this while muted. */
  autoplay: Maybe<Scalars["Boolean"]["output"]>;
  /** When one episode ends, the next one starts. */
  autoplay_next: Maybe<Scalars["Boolean"]["output"]>;
  cast: Maybe<Scalars["Boolean"]["output"]>;
  /** Milliseconds, between 500 and 15000. */
  controls_hide_delay: Maybe<Scalars["Int"]["output"]>;
  fullscreen: Maybe<Scalars["Boolean"]["output"]>;
  muted: Maybe<Scalars["Boolean"]["output"]>;
  /** Pause while the viewer is looking at another tab. */
  pause_on_hidden: Maybe<Scalars["Boolean"]["output"]>;
  picture_in_picture: Maybe<Scalars["Boolean"]["output"]>;
  playback_speed: Maybe<Scalars["Boolean"]["output"]>;
  quality_selector: Maybe<Scalars["Boolean"]["output"]>;
  /** One of `none`, `one`, `all`. */
  repeat: Maybe<Scalars["String"]["output"]>;
  /** Only ever true alongside `pause_on_hidden` — the player cannot resume what it never paused. */
  resume_on_visible: Maybe<Scalars["Boolean"]["output"]>;
  show_chapters: Maybe<Scalars["Boolean"]["output"]>;
  /** The other episodes, drawn inside the player's own frame. */
  show_playlist: Maybe<Scalars["Boolean"]["output"]>;
  skip_backward_seconds: Maybe<Scalars["Int"]["output"]>;
  skip_buttons: Maybe<Scalars["Boolean"]["output"]>;
  /** Seconds, between 1 and 300. */
  skip_forward_seconds: Maybe<Scalars["Int"]["output"]>;
  subtitles: Maybe<Scalars["Boolean"]["output"]>;
  volume_control: Maybe<Scalars["Boolean"]["output"]>;
};

/**
 * Where an episode stands right now.
 *
 * Worked out by the same predicate the public surfaces read, never by the caller:
 * an episode that says `live` here is one a visitor can open, and a calendar that
 * derived that for itself would eventually disagree with the feed.
 *
 * `draft` is switched off, whatever its dates say — the switch beats the schedule,
 * so an episode nobody has turned on is not merely waiting. `scheduled` is on and
 * due, `live` is out now, `ended` has come back down.
 */
export type FairuVideoReleaseState = "draft" | "ended" | "live" | "scheduled";

export type FairuWebhook = {
  __typename: "FairuWebhook";
  active: Scalars["Boolean"]["output"];
  auth_type: FairuWebhookAuthType;
  created_at: Maybe<Scalars["DateTime"]["output"]>;
  has_auth: Scalars["Boolean"]["output"];
  id: Scalars["ID"]["output"];
  name: Scalars["String"]["output"];
  subscriptions: Scalars["JSON"]["output"];
  tenant_id: Scalars["ID"]["output"];
  updated_at: Maybe<Scalars["DateTime"]["output"]>;
  url: Scalars["String"]["output"];
};

export type FairuWebhookAuthType = "BASIC" | "BEARER" | "NONE";

export type FairuWebhookDto = {
  active?: InputMaybe<Scalars["Boolean"]["input"]>;
  auth_type?: InputMaybe<FairuWebhookAuthType>;
  auth_value?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  subscriptions?: InputMaybe<Scalars["JSON"]["input"]>;
  url?: InputMaybe<Scalars["String"]["input"]>;
};

export type FairuWebhookList = {
  __typename: "FairuWebhookList";
  data: Maybe<Array<FairuWebhook>>;
  paginatorInfo: Maybe<DefaultPaginator>;
};

export type FairuWorkflow = {
  __typename: "FairuWorkflow";
  active: Maybe<Scalars["Boolean"]["output"]>;
  created_at: Maybe<Scalars["DateTime"]["output"]>;
  has_error: Maybe<Scalars["Boolean"]["output"]>;
  id: Scalars["ID"]["output"];
  last_at: Maybe<Scalars["DateTime"]["output"]>;
  name: Maybe<Scalars["String"]["output"]>;
  status: FairuWorkflowStatus;
  type: FairuWorkflowType;
  updated_at: Maybe<Scalars["DateTime"]["output"]>;
};

export type FairuWorkflowDto = {
  active?: InputMaybe<Scalars["Boolean"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  structure?: InputMaybe<Scalars["WorkflowStructure"]["input"]>;
  type?: InputMaybe<FairuWorkflowType>;
};

export type FairuWorkflowList = {
  __typename: "FairuWorkflowList";
  data: Maybe<Array<FairuWorkflow>>;
  paginatorInfo: Maybe<DefaultPaginator>;
};

export type FairuWorkflowStatus =
  | "FAILED"
  | "NONE"
  | "PROCESSING"
  | "SUCCESS"
  | "TRIGGERED";

export type FairuWorkflowType =
  | "COPYRIGHT_REPLACING"
  | "COPYRIGHT_REPLACING_SEARCH"
  | "COPYRIGHT_SPLITTING"
  | "COPYRIGHT_SPLITTING_SEARCH";

export type Mutation = {
  __typename: "Mutation";
  /** Abort a multipart upload and clean up */
  abortFairuMultipartUpload: Scalars["Boolean"]["output"];
  /** Archive a file (permanent, cannot be undone). Archived files cannot be renamed or deleted. */
  archiveFairuFile: Maybe<FairuAsset>;
  /** Block a file */
  blockFairuFile: Maybe<Scalars["Boolean"]["output"]>;
  /** Cancel a pdf signatur request */
  cancelFairuPdfSignatureRequest: Maybe<Scalars["Boolean"]["output"]>;
  /** Complete a multipart upload after all parts have been uploaded */
  completeFairuMultipartUpload: FairuUploadLink;
  /** Commands require the latest revision. Reload stream_url whenever revision changes. */
  controlFairuVideoChannelRadio: FairuVideoChannelRadio;
  /** Create a backup target. The credentials are checked against the remote before the entry is stored. */
  createFairuBackup: Maybe<FairuBackup>;
  /** Create a metadata blueprint */
  createFairuBlueprint: Maybe<FairuBlueprint>;
  /** Create a shared option catalog */
  createFairuCatalog: Maybe<FairuCatalog>;
  /** Add an option to a catalog */
  createFairuCatalogEntry: Maybe<FairuCatalogEntry>;
  /** Create a copyright */
  createFairuCopyright: Maybe<FairuCopyright>;
  /** Create a sync disk entry */
  createFairuDisk: Maybe<FairuDisk>;
  /** Create a dcma complain */
  createFairuDmcaComplain: Maybe<Scalars["Boolean"]["output"]>;
  /** Add a field to a fieldset */
  createFairuField: Maybe<FairuField>;
  /** Create a fieldset */
  createFairuFieldset: Maybe<FairuFieldset>;
  /** Generate HMAC access signatures for private files */
  createFairuFileAccessSignature: Array<FairuFileAccessSignature>;
  /** Create a folder */
  createFairuFolder: Maybe<FairuFolder>;
  /** Create a ftp connectoin to the folder */
  createFairuFolderFTP: Maybe<FairuDisk>;
  /** Create an upload share link for a folder - anyone with this link can upload files to the folder */
  createFairuFolderUploadShareLink: Maybe<FairuFolderUploadShareLink>;
  /** Create a gallery */
  createFairuGallery: Maybe<FairuGallery>;
  /** Create shareable gallery link */
  createFairuGalleryShareLink: Maybe<Scalars["String"]["output"]>;
  /** Add a state to the workspace label set */
  createFairuLabel: Maybe<FairuLabel>;
  /** Create a license */
  createFairuLicense: Maybe<FairuLicense>;
  /** Create a pdf signatur request */
  createFairuPdfSignatureRequest: Maybe<FairuFilePdfSignatureRequest>;
  /** Create Raku credentials (S3-compatible storage) for the tenant */
  createFairuRakuCredential: FairuRakuCredentialWithSecret;
  /** Create a role */
  createFairuRole: Maybe<FairuRole>;
  /**
   * Create a sub-tenant under the current tenant.
   * The current tenant must not be a sub-tenant itself (no nesting).
   * Requires an active subscription or trial.
   */
  createFairuSubTenant: FairuTenantCreationResult;
  /** Create a tag */
  createFairuTag: Maybe<FairuTag>;
  /**
   * Create a new tenant (workspace) via API.
   *
   * This mutation is designed for programmatic tenant provisioning, typically used by:
   * - Partner integrations that need to create workspaces for their customers
   * - Automated onboarding systems
   * - White-label deployments
   *
   * ## Authentication
   *
   * Requires a special "provisioning token" with the `tenant::create` ability.
   * This is a global permission (not tied to any existing tenant).
   *
   * To obtain a provisioning token, contact your administrator or use the
   * admin panel to generate one for your user account.
   *
   * ## What happens on creation
   *
   * 1. A new tenant (workspace) is created with the given name
   * 2. The authenticated user becomes the owner with full admin rights
   * 3. A full-access API key is generated for the new tenant
   * 4. The API key is returned in the response (store it securely!)
   *
   * ## Response
   *
   * The mutation returns:
   * - `id`: The unique tenant ID (UUID)
   * - `name`: The tenant name
   * - `api_key`: A full-access API key for the new tenant (shown only once!)
   * - `created_at`: ISO 8601 timestamp
   *
   * ## Example
   *
   * ```graphql
   * mutation {
   *   createFairuTenant(name: "My New Workspace") {
   *     id
   *     name
   *     api_key
   *     created_at
   *   }
   * }
   * ```
   *
   * ## Important
   *
   * The `api_key` is only shown once in this response. Store it securely!
   * If lost, you'll need to generate a new one via the tenant settings.
   */
  createFairuTenant: FairuTenantCreationResult;
  createFairuUploadLink: Maybe<FairuUploadLink>;
  createFairuVideoChannel: Maybe<FairuVideoChannel>;
  createFairuVideoChannelEpisode: Maybe<FairuVideoChannelEpisode>;
  createFairuVideoChannelSeason: Maybe<FairuVideoChannelSeason>;
  /** Create a webhook */
  createFairuWebhook: Maybe<FairuWebhook>;
  /** Create a workflow */
  createFairuWorkflow: Maybe<FairuWorkflow>;
  /** Delete a backup target. Only the configuration goes — the files already copied stay on the target. */
  deleteFairuBackup: Maybe<Scalars["Boolean"]["output"]>;
  /** Delete a metadata blueprint. The values collected under it are kept, not destroyed. */
  deleteFairuBlueprint: Maybe<Scalars["Boolean"]["output"]>;
  /** Delete a catalog. Refused while any of its options are in use. */
  deleteFairuCatalog: Maybe<Scalars["Boolean"]["output"]>;
  /** Delete an option. Refused while in use unless force is given, which detaches the values first. */
  deleteFairuCatalogEntry: Maybe<Scalars["Boolean"]["output"]>;
  /** Delete a copyright entry */
  deleteFairuCopyright: Maybe<Scalars["Boolean"]["output"]>;
  /** Delete a disk */
  deleteFairuDisk: Maybe<Scalars["Boolean"]["output"]>;
  /** Remove a field from its fieldset. The values recorded under it are kept and restorable. */
  deleteFairuField: Maybe<Scalars["Boolean"]["output"]>;
  /** Delete a fieldset and its fields. The values are kept. */
  deleteFairuFieldset: Maybe<Scalars["Boolean"]["output"]>;
  /** Delete a single file */
  deleteFairuFile: Maybe<Scalars["Boolean"]["output"]>;
  /** Delete a single folder */
  deleteFairuFolder: Maybe<Scalars["Boolean"]["output"]>;
  /** Delete a gallery */
  deleteFairuGallery: Maybe<Scalars["Boolean"]["output"]>;
  /** Remove a label from the set. Assets that wore it keep existing and lose the state. */
  deleteFairuLabel: Maybe<Scalars["Boolean"]["output"]>;
  /** Delete a license entry */
  deleteFairuLicense: Maybe<Scalars["Boolean"]["output"]>;
  /** Delete Raku credentials permanently */
  deleteFairuRakuCredential: Scalars["Boolean"]["output"];
  /** Delete a role */
  deleteFairuRole: Maybe<Scalars["Boolean"]["output"]>;
  /**
   * Permanently delete one of the current tenant's direct sub-tenants, without a grace period.
   * Authenticate with the parent's API key, with tenant::delete permission on the parent.
   * Removes all files (including archived files), folders, galleries and memberships,
   * and revokes the sub-tenant's API keys. Users' accounts are preserved.
   * S3 originals, video versions and cached renditions are removed by queued cleanup jobs.
   * Returns true once the deletion request is durably stored and access is revoked.
   * Cleanup runs in retryable batches; file records remain until storage deletion succeeds.
   * Retrying a pending request returns true; a missing or fully deleted ID returns extensions.code: 404.
   * Other tenants receive the usual permission error. No active addon or subscription is required.
   * Parent usage statistics are refreshed; billing retains its existing period maximum rule.
   */
  deleteFairuSubTenant: Scalars["Boolean"]["output"];
  /** Delete a tag entry */
  deleteFairuTag: Maybe<Scalars["Boolean"]["output"]>;
  /** Delete an user from the tenant - user will not be deleted by itself */
  deleteFairuUser: Maybe<Scalars["Boolean"]["output"]>;
  deleteFairuVideoChannel: Maybe<Scalars["Boolean"]["output"]>;
  /** Delete webhooks */
  deleteFairuWebhooks: Maybe<Scalars["Boolean"]["output"]>;
  /** Delete a workflow */
  deleteFairuWorkflow: Maybe<Scalars["Boolean"]["output"]>;
  /**
   * Detach a sub-tenant, making it a fully independent tenant.
   * The sub-tenant gets a trial period to set up its own subscription.
   */
  detachFairuSubTenant: FairuTenant;
  /** Duplicate a file */
  duplicateFairuFile: Maybe<Scalars["Boolean"]["output"]>;
  /**
   * Get the proxy URL for a file by its path (no authentication required).
   *
   * Returns null if:
   * - The tenant or file doesn't exist
   * - The file is private
   * - The file has errors (if block_files_with_error is enabled)
   *
   * ## Example
   *
   * ```graphql
   * mutation {
   *   fairuFileUrlByPath(
   *     tenant: "550e8400-e29b-41d4-a716-446655440000"
   *     path: "/marketing/hero.jpg"
   *     width: 800
   *     quality: 80
   *   )
   * }
   * ```
   */
  fairuFileUrlByPath: Maybe<Scalars["String"]["output"]>;
  /** Get a presigned URL for uploading a specific part (for S3 Gateway use) */
  getFairuMultipartPartUrl: FairuMultipartPart;
  /**
   * Import a podcast from its RSS feed as an audio channel with episodes.
   *
   * `url` is the feed, or a podigee.io podcast address — those resolve to their
   * feed and import identically. Running it again on the same feed updates the
   * channel it already made instead of creating a second one: episodes are
   * matched on the feed's own `<guid>`.
   *
   * Answers with the import, not with the channel. The feed belongs to somebody
   * else's server, so the work is queued and this returns as soon as it is —
   * query `fairuPodcastImport(id: ...)` for `status`, and for `message` when that is `failed`.
   */
  importFairuPodcast: Maybe<FairuPodcastImport>;
  /** Initialize a multipart upload for large files (>5MB) */
  initFairuMultipartUpload: FairuMultipartUploadInit;
  /** Invite an user to the tenant */
  inviteFairuUser: Maybe<Scalars["Boolean"]["output"]>;
  /** Move a file */
  moveFairuFile: Maybe<Scalars["Boolean"]["output"]>;
  /** Move a folder */
  moveFairuFolder: Maybe<Scalars["Boolean"]["output"]>;
  /** Make a field's private option list available to every other field */
  promoteFairuCatalog: Maybe<FairuCatalog>;
  /**
   * Purge the delivery cache for files of this workspace.
   *
   * The API half of the /cache page, for the caller that needs it most: a CMS
   * that has just replaced the bytes behind an id knows exactly which files went
   * stale, and until now could do nothing with that.
   *
   * Answers as soon as the purges are queued, not when the edges are cold — the
   * work is a job per file. `queued` is what was found and dispatched, `missing`
   * is everything else: an id that does not exist, and an id belonging to another
   * workspace, which read the same on purpose.
   *
   * Rotates each file's etag along the way, so a CDN that kept the response
   * revalidates into a miss rather than being told its copy is still good.
   *
   * Up to 50 ids, refused rather than truncated above that. Requires
   * `cache::purge` — its own permission because a purge is cheap to ask for and
   * expensive to serve.
   */
  purgeFairuCache: Maybe<FairuCachePurgeResult>;
  /** Trigger file download process */
  redownloadFairuFile: Maybe<Scalars["Boolean"]["output"]>;
  /** Rename a file */
  renameFairuFile: Maybe<FairuAsset>;
  /** Rename a folder */
  renameFairuFolder: Maybe<FairuFolder>;
  /** Create an upload link to replace an existing file's content in S3 */
  replaceFairuFile: Maybe<FairuUploadLink>;
  /** Revoke Raku credentials (deactivate but keep for audit) */
  revokeFairuRakuCredential: Scalars["Boolean"]["output"];
  /**
   * Make a single asset public or private.
   *
   * The write half of the S3 gateway's ACL support: `Storage::setVisibility()`
   * reaches this through PutObjectAcl. Requires the `file::update` permission.
   *
   * Turning an asset private evicts it from the proxy cache, so the change takes
   * effect immediately rather than after the cached copy expires.
   */
  setFairuFileVisibility: Maybe<FairuAsset>;
  /**
   * Set the visible watermark of many assets at once: `true` on, `false` off,
   * `null` inherit from the folder or workspace. Returns the number of assets.
   *
   * Refused as a whole if any asset may not be updated. At most 2000 ids.
   * Requires the visible watermark add-on.
   */
  setFairuWatermark: Maybe<Scalars["Int"]["output"]>;
  /** Start a pdf signatur request */
  startFairuPdfSignatureRequest: Maybe<FairuFilePdfSignatureRequest>;
  /** Start or restart the channel's shared playlist clock. Requires channel update permission. */
  startFairuVideoChannelPlaylist: Maybe<FairuVideoChannelPlayback>;
  /** Create an independent room radio; encoding is queued once per source. Poll until ready. */
  startFairuVideoChannelRadio: FairuVideoChannelRadio;
  /** Stop the channel playlist for every listener. Requires channel update permission. */
  stopFairuVideoChannelPlaylist: Scalars["Boolean"]["output"];
  /**
   * Refresh a catalog from the URL it points at.
   *
   * Answers as soon as the work is queued — the fetch is somebody else's server.
   * Read `last_sync_status` on the catalog for the result: `running`, `ok`, or
   * `failed` with `last_sync_message` saying why.
   *
   * The source has to answer with a list of options, as JSON or CSV:
   *
   * ```json
   * {"entries": [{"value": "de", "label": "Germany", "position": 0}]}
   * ```
   *
   * A bare array works, as does a bare list of strings, and `data`/`items`/
   * `results` are accepted as wrappers. In CSV the columns are found by header
   * name, or taken as value,label,position when there is no header. Only `value`
   * is required. A source that answers with nothing usable is refused rather
   * than emptying the catalog.
   */
  syncFairuCatalog: Maybe<FairuCatalog>;
  /** Import at most 100 ready source-folder files. Requires channel update permission. */
  syncFairuVideoChannelFiles: Scalars["Int"]["output"];
  /** Remove block a file */
  unblockFairuFile: Maybe<Scalars["Boolean"]["output"]>;
  /** Update a backup target. Changing its folder or path re-plans the mirror from scratch; what is already at the old target is left alone. */
  updateFairuBackup: Maybe<FairuBackup>;
  /** Update a metadata blueprint. Changing its fieldsets changes which fields every asset below it has. */
  updateFairuBlueprint: Maybe<FairuBlueprint>;
  /** Update a catalog */
  updateFairuCatalog: Maybe<FairuCatalog>;
  /** Update an option. Archiving retires it without touching the assets that carry it. */
  updateFairuCatalogEntry: Maybe<FairuCatalogEntry>;
  /** Update a copyright */
  updateFairuCopyright: Maybe<FairuCopyright>;
  /** Update a sync disk and it's meta data */
  updateFairuDisk: Maybe<FairuDisk>;
  /** Create a dcma complain */
  updateFairuDmcaComplain: Maybe<FairuDmca>;
  /** Update a field. A type may only change where the stored values survive it. */
  updateFairuField: Maybe<FairuField>;
  /** Update a fieldset */
  updateFairuFieldset: Maybe<FairuFieldset>;
  /** Update meta data for a file */
  updateFairuFile: Maybe<FairuAsset>;
  /**
   * Write the same metadata to many assets at once.
   *
   * Returns the number of assets updated. Refused as a whole if any value is
   * invalid for its field, so a bad option cannot leave half a selection written.
   */
  updateFairuFilesMetadata: Maybe<Scalars["Int"]["output"]>;
  /** Update a folder and it's meta data */
  updateFairuFolder: Maybe<FairuFolder>;
  /** Update a gallery and it's meta data */
  updateFairuGallery: Maybe<FairuGallery>;
  /** Rename, recolour or reorder a label. Its handle never changes — integrations filter on it. */
  updateFairuLabel: Maybe<FairuLabel>;
  /** Update a license */
  updateFairuLicense: Maybe<FairuLicense>;
  /** Update a role */
  updateFairuRole: Maybe<FairuRole>;
  /** Update a tag */
  updateFairuTag: Maybe<FairuTag>;
  /**
   * Update the current tenant's settings.
   *
   * Requires the `tenant::update` permission on the current tenant.
   * All fields are optional - only provided fields will be updated.
   *
   * ## Example
   *
   * ```graphql
   * mutation {
   *   updateFairuTenant(
   *     name: "My Renamed Workspace"
   *     use_ai: true
   *     force_file_alt: true
   *   ) {
   *     id
   *     name
   *     use_ai
   *   }
   * }
   * ```
   */
  updateFairuTenant: Maybe<FairuTenant>;
  updateFairuVideoChannel: Maybe<FairuVideoChannel>;
  updateFairuVideoChannelEpisode: Maybe<FairuVideoChannelEpisode>;
  /** Update a webhook */
  updateFairuWebhook: Maybe<FairuWebhook>;
  /** Update a workflow and it's meta data */
  updateFairuWorkflow: Maybe<FairuWorkflow>;
};

export type MutationAbortFairuMultipartUploadArgs = {
  fileId: Scalars["ID"]["input"];
  uploadId: Scalars["String"]["input"];
};

export type MutationArchiveFairuFileArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationBlockFairuFileArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationCancelFairuPdfSignatureRequestArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationCompleteFairuMultipartUploadArgs = {
  fileId: Scalars["ID"]["input"];
  parts: Array<FairuMultipartPartInput>;
  uploadId: Scalars["String"]["input"];
};

export type MutationControlFairuVideoChannelRadioArgs = {
  command: FairuRadioCommand;
  id: Scalars["ID"]["input"];
  position_seconds?: InputMaybe<Scalars["Float"]["input"]>;
  revision: Scalars["Int"]["input"];
};

export type MutationCreateFairuBackupArgs = {
  data: FairuBackupDto;
};

export type MutationCreateFairuBlueprintArgs = {
  data: FairuBlueprintDto;
};

export type MutationCreateFairuCatalogArgs = {
  data: FairuCatalogDto;
};

export type MutationCreateFairuCatalogEntryArgs = {
  data: FairuCatalogEntryDto;
};

export type MutationCreateFairuCopyrightArgs = {
  data: FairuCopyrightDto;
};

export type MutationCreateFairuDiskArgs = {
  data: FairuDiskDto;
};

export type MutationCreateFairuDmcaComplainArgs = {
  data: FairuDmcaComplainDto;
};

export type MutationCreateFairuFieldArgs = {
  data: FairuFieldDto;
};

export type MutationCreateFairuFieldsetArgs = {
  data: FairuFieldsetDto;
};

export type MutationCreateFairuFileAccessSignatureArgs = {
  ids: Array<Scalars["ID"]["input"]>;
  valid_for_minutes?: InputMaybe<Scalars["Int"]["input"]>;
};

export type MutationCreateFairuFolderArgs = {
  data: FairuFolderDto;
};

export type MutationCreateFairuFolderFtpArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationCreateFairuFolderUploadShareLinkArgs = {
  expires_in?: InputMaybe<FairuUploadShareLinkExpiration>;
  id: Scalars["ID"]["input"];
  name?: InputMaybe<Scalars["String"]["input"]>;
};

export type MutationCreateFairuGalleryArgs = {
  data: FairuGalleryDto;
};

export type MutationCreateFairuGalleryShareLinkArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationCreateFairuLabelArgs = {
  data: FairuLabelDto;
};

export type MutationCreateFairuLicenseArgs = {
  data: FairuLicenseDto;
};

export type MutationCreateFairuPdfSignatureRequestArgs = {
  data: FairuFilePdfSignatureRequestDto;
};

export type MutationCreateFairuRakuCredentialArgs = {
  bucket?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  permissions: Array<Scalars["String"]["input"]>;
};

export type MutationCreateFairuRoleArgs = {
  data: FairuRoleDto;
};

export type MutationCreateFairuSubTenantArgs = {
  name: Scalars["String"]["input"];
};

export type MutationCreateFairuTagArgs = {
  data: FairuTagDto;
};

export type MutationCreateFairuTenantArgs = {
  name: Scalars["String"]["input"];
};

export type MutationCreateFairuUploadLinkArgs = {
  alt?: InputMaybe<Scalars["String"]["input"]>;
  caption?: InputMaybe<Scalars["String"]["input"]>;
  copyright?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  download_url?: InputMaybe<Scalars["String"]["input"]>;
  fileSize?: InputMaybe<Scalars["Int"]["input"]>;
  filename: Scalars["String"]["input"];
  focal_point?: InputMaybe<Scalars["String"]["input"]>;
  folder?: InputMaybe<Scalars["ID"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
  type?: InputMaybe<FairuUploadType>;
};

export type MutationCreateFairuVideoChannelArgs = {
  input: FairuVideoChannelInput;
};

export type MutationCreateFairuVideoChannelEpisodeArgs = {
  input: FairuVideoChannelEpisodeInput;
  season: Scalars["ID"]["input"];
};

export type MutationCreateFairuVideoChannelSeasonArgs = {
  channel: Scalars["ID"]["input"];
  input: FairuVideoChannelSeasonInput;
};

export type MutationCreateFairuWebhookArgs = {
  data: FairuWebhookDto;
};

export type MutationCreateFairuWorkflowArgs = {
  data: FairuWorkflowDto;
};

export type MutationDeleteFairuBackupArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuBlueprintArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuCatalogArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuCatalogEntryArgs = {
  force?: InputMaybe<Scalars["Boolean"]["input"]>;
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuCopyrightArgs = {
  deleteAssets?: InputMaybe<Scalars["Boolean"]["input"]>;
  deleteLicenses?: InputMaybe<Scalars["Boolean"]["input"]>;
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuDiskArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuFieldArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuFieldsetArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuFileArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuFolderArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuGalleryArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuLabelArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuLicenseArgs = {
  deleteAssets?: InputMaybe<Scalars["Boolean"]["input"]>;
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuRakuCredentialArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuRoleArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuSubTenantArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuTagArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuUserArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuVideoChannelArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDeleteFairuWebhooksArgs = {
  ids: Array<Scalars["ID"]["input"]>;
};

export type MutationDeleteFairuWorkflowArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDetachFairuSubTenantArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationDuplicateFairuFileArgs = {
  id: Scalars["ID"]["input"];
  parent?: InputMaybe<Scalars["ID"]["input"]>;
};

export type MutationFairuFileUrlByPathArgs = {
  focal_point?: InputMaybe<Scalars["String"]["input"]>;
  height?: InputMaybe<Scalars["Int"]["input"]>;
  path: Scalars["String"]["input"];
  quality?: InputMaybe<Scalars["Int"]["input"]>;
  tenant: Scalars["ID"]["input"];
  version?: InputMaybe<FairuAssetVideoVersions>;
  width?: InputMaybe<Scalars["Int"]["input"]>;
  withStoredFocalPoint?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type MutationGetFairuMultipartPartUrlArgs = {
  fileId: Scalars["ID"]["input"];
  partNumber: Scalars["Int"]["input"];
  uploadId: Scalars["String"]["input"];
};

export type MutationImportFairuPodcastArgs = {
  url: Scalars["String"]["input"];
};

export type MutationInitFairuMultipartUploadArgs = {
  alt?: InputMaybe<Scalars["String"]["input"]>;
  caption?: InputMaybe<Scalars["String"]["input"]>;
  contentType?: InputMaybe<Scalars["String"]["input"]>;
  copyright?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  fileSize?: InputMaybe<Scalars["Int"]["input"]>;
  filename: Scalars["String"]["input"];
  folder?: InputMaybe<Scalars["ID"]["input"]>;
};

export type MutationInviteFairuUserArgs = {
  email: Scalars["String"]["input"];
  role: Scalars["ID"]["input"];
};

export type MutationMoveFairuFileArgs = {
  id: Scalars["ID"]["input"];
  parent?: InputMaybe<Scalars["ID"]["input"]>;
};

export type MutationMoveFairuFolderArgs = {
  id: Scalars["ID"]["input"];
  parent?: InputMaybe<Scalars["ID"]["input"]>;
};

export type MutationPromoteFairuCatalogArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationPurgeFairuCacheArgs = {
  ids: Array<Scalars["ID"]["input"]>;
};

export type MutationRedownloadFairuFileArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationRenameFairuFileArgs = {
  id: Scalars["ID"]["input"];
  name: Scalars["String"]["input"];
};

export type MutationRenameFairuFolderArgs = {
  id: Scalars["ID"]["input"];
  name: Scalars["String"]["input"];
};

export type MutationReplaceFairuFileArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationRevokeFairuRakuCredentialArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationSetFairuFileVisibilityArgs = {
  id: Scalars["ID"]["input"];
  private: Scalars["Boolean"]["input"];
};

export type MutationSetFairuWatermarkArgs = {
  ids: Array<Scalars["ID"]["input"]>;
  value?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type MutationStartFairuPdfSignatureRequestArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationStartFairuVideoChannelPlaylistArgs = {
  id: Scalars["ID"]["input"];
  loop?: InputMaybe<Scalars["Boolean"]["input"]>;
  seed?: InputMaybe<Scalars["String"]["input"]>;
  shuffle?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type MutationStartFairuVideoChannelRadioArgs = {
  channel: Scalars["ID"]["input"];
  input: FairuVideoChannelRadioInput;
};

export type MutationStopFairuVideoChannelPlaylistArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationSyncFairuCatalogArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationSyncFairuVideoChannelFilesArgs = {
  channel: Scalars["ID"]["input"];
  limit?: InputMaybe<Scalars["Int"]["input"]>;
};

export type MutationUnblockFairuFileArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationUpdateFairuBackupArgs = {
  data: FairuBackupDto;
};

export type MutationUpdateFairuBlueprintArgs = {
  data: FairuBlueprintDto;
};

export type MutationUpdateFairuCatalogArgs = {
  data: FairuCatalogDto;
};

export type MutationUpdateFairuCatalogEntryArgs = {
  data: FairuCatalogEntryDto;
};

export type MutationUpdateFairuCopyrightArgs = {
  data: FairuCopyrightDto;
};

export type MutationUpdateFairuDiskArgs = {
  data: FairuDiskDto;
};

export type MutationUpdateFairuDmcaComplainArgs = {
  data: FairuDmcaDto;
};

export type MutationUpdateFairuFieldArgs = {
  data: FairuFieldDto;
};

export type MutationUpdateFairuFieldsetArgs = {
  data: FairuFieldsetDto;
};

export type MutationUpdateFairuFileArgs = {
  data: FairuFileDto;
};

export type MutationUpdateFairuFilesMetadataArgs = {
  ids: Array<Scalars["ID"]["input"]>;
  metadata: Array<FairuFileMetadataInput>;
};

export type MutationUpdateFairuFolderArgs = {
  data: FairuFolderDto;
};

export type MutationUpdateFairuGalleryArgs = {
  data: FairuGalleryDto;
};

export type MutationUpdateFairuLabelArgs = {
  data: FairuLabelDto;
};

export type MutationUpdateFairuLicenseArgs = {
  data: FairuLicenseDto;
};

export type MutationUpdateFairuRoleArgs = {
  data: FairuRoleDto;
};

export type MutationUpdateFairuTagArgs = {
  data: FairuTagDto;
};

export type MutationUpdateFairuTenantArgs = {
  ai_blur_faces?: InputMaybe<Scalars["Boolean"]["input"]>;
  ai_language?: InputMaybe<Scalars["String"]["input"]>;
  ai_nsfw?: InputMaybe<Scalars["Boolean"]["input"]>;
  avatar_id?: InputMaybe<Scalars["ID"]["input"]>;
  block_files_with_error?: InputMaybe<Scalars["Boolean"]["input"]>;
  custom_domain?: InputMaybe<Scalars["String"]["input"]>;
  fallback_image_blocked_id?: InputMaybe<Scalars["ID"]["input"]>;
  fallback_image_id?: InputMaybe<Scalars["ID"]["input"]>;
  force_file_alt?: InputMaybe<Scalars["Boolean"]["input"]>;
  force_file_caption?: InputMaybe<Scalars["Boolean"]["input"]>;
  force_file_copyright?: InputMaybe<Scalars["Boolean"]["input"]>;
  force_file_description?: InputMaybe<Scalars["Boolean"]["input"]>;
  force_file_policy?: InputMaybe<Scalars["Boolean"]["input"]>;
  force_license?: InputMaybe<Scalars["Boolean"]["input"]>;
  hide_dotfiles?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  use_ai?: InputMaybe<Scalars["Boolean"]["input"]>;
  use_ai_onupload?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type MutationUpdateFairuVideoChannelArgs = {
  id: Scalars["ID"]["input"];
  input: FairuVideoChannelInput;
};

export type MutationUpdateFairuVideoChannelEpisodeArgs = {
  channel: Scalars["ID"]["input"];
  id: Scalars["ID"]["input"];
  input: FairuVideoChannelEpisodeUpdateInput;
};

export type MutationUpdateFairuWebhookArgs = {
  data: FairuWebhookDto;
};

export type MutationUpdateFairuWorkflowArgs = {
  data: FairuWorkflowDto;
};

/** Allows ordering a list of records. */
export type OrderByClause = {
  /** The column that is used for ordering. */
  column: Scalars["String"]["input"];
  /** The direction that is used for ordering. */
  order: SortOrder;
};

/** Aggregate functions when ordering by a relation without specifying a column. */
export type OrderByRelationAggregateFunction =
  /** Amount of items. */
  "COUNT";

/** Aggregate functions when ordering by a relation that may specify a column. */
export type OrderByRelationWithColumnAggregateFunction =
  /** Average. */
  | "AVG"
  /** Amount of items. */
  | "COUNT"
  /** Maximum. */
  | "MAX"
  /** Minimum. */
  | "MIN"
  /** Sum. */
  | "SUM";

export type Query = {
  __typename: "Query";
  _entities: Array<Maybe<_Entity>>;
  _service: _Service;
  /** Get all files AND empty folders with full path, cursor-paginated for S3-compatible listing (max 5000 entries per page) */
  fairuAllFilesFlat: FairuAllFilesFlatResult;
  /** Get a single backup target */
  fairuBackup: Maybe<FairuBackup>;
  /** Get a list of backup targets for the tenant */
  fairuBackups: Maybe<FairuBackupList>;
  /** Get a single blueprint, by id or by handle */
  fairuBlueprint: Maybe<FairuBlueprint>;
  /** Get the metadata blueprints defined in the tenant */
  fairuBlueprints: Maybe<FairuBlueprintList>;
  /** Get a single catalog, by id or by handle */
  fairuCatalog: Maybe<FairuCatalog>;
  /** Get the shared option catalogs defined in the tenant */
  fairuCatalogs: Maybe<FairuCatalogList>;
  /** Get a single copyright entry in the tenant */
  fairuCopyright: Maybe<FairuCopyright>;
  /** Get a list of copyrights for the tenant */
  fairuCopyrights: Maybe<FairuCopyrightList>;
  /** Get a single sync disk configuration */
  fairuDisk: Maybe<FairuDisk>;
  /** Get a single sync disk status */
  fairuDiskStatus: Maybe<FairuDiskStatus>;
  /** Get a list of sync configuration for the tenant */
  fairuDisks: Maybe<FairuDiskList>;
  /** Get a single dmca report */
  fairuDmca: Maybe<FairuDmca>;
  /** Get a list of sync configuration for the tenant */
  fairuDmcas: Maybe<FairuDmcaList>;
  /** Get a single fieldset, by id or by handle */
  fairuFieldset: Maybe<FairuFieldset>;
  /** Get the fieldsets defined in the tenant */
  fairuFieldsets: Maybe<FairuFieldsetList>;
  /** Get a single file data */
  fairuFile: Maybe<FairuAsset>;
  /**
   * Find an existing file by the SHA1 of its content, before uploading it.
   *
   * Answers with the oldest asset in the workspace that still holds those bytes
   * — never an archived, license-blocked or missing one — or null. A null is not
   * proof the content is new: the hash is written by a queued job after upload,
   * so a file that arrived moments ago may not be findable yet, and any asset
   * whose bytes were rewritten after upload (AI provenance marker, face blur)
   * carries the hash of the rewritten object rather than of what was sent.
   */
  fairuFileByFingerprint: Maybe<FairuAsset>;
  /** Get a single file by its path (e.g., '/marketing/2024/hero.jpg') */
  fairuFileByPath: Maybe<FairuAsset>;
  /** Get all comments for a single file. Requires file::view permission on the tenant. Not exposed on FairuAsset. */
  fairuFileComments: Maybe<Array<FairuFileComment>>;
  /** Get only the files for a folder */
  fairuFiles: Maybe<FairuAssetList>;
  /**
   * Find assets by their custom metadata.
   *
   * Values are matched exactly, in the database, so anything written through the
   * API is findable on the next request with no reindex in between.
   */
  fairuFilesByMetadata: Maybe<FairuAssetList>;
  /** Get files filtered by tags (OR logic - files matching any of the given tags) */
  fairuFilesByTag: Maybe<FairuAssetList>;
  /** Calculate total size in bytes for a list of file IDs (max 2000) */
  fairuFilesTotalSize: Scalars["Float"]["output"];
  /** Get the folder data (files and folder) for a folder */
  fairuFolder: Maybe<FairuFolderList>;
  /**
   * The blueprints that apply to a folder — its own and everything it inherits —
   * which is what a file placed in it would get.
   */
  fairuFolderBlueprints: Maybe<Array<FairuAssetBlueprint>>;
  /** Get a single folder by its path (e.g., '/marketing/2024/summer') */
  fairuFolderByPath: Maybe<FairuFolder>;
  /** Get list of galleries that should be displayed */
  fairuGalleries: Maybe<FairuGalleryList>;
  /** Get single gallery */
  fairuGallery: Maybe<FairuGallery>;
  /** Simple health check query */
  fairuHealthCheck: Maybe<FairuHealthStatus>;
  /** The label set of this workspace, in the order it was arranged in. */
  fairuLabels: Maybe<Array<FairuLabel>>;
  /** Get a single license information */
  fairuLicense: Maybe<FairuLicense>;
  /** Get a list of licenses defined in the tenant */
  fairuLicenses: Maybe<FairuLicenseList>;
  /**
   * The counts behind a filter panel: every option of every select, multi-select
   * and checkbox field, with how many assets it would leave.
   */
  fairuMetadataFacets: Maybe<Array<FairuMetadataFacet>>;
  /** Get a list of files */
  fairuMultipleFiles: Maybe<Array<Maybe<FairuAsset>>>;
  /** Read a podcast import of this workspace. Requires channel read permission; missing and foreign IDs both return null. */
  fairuPodcastImport: Maybe<FairuPodcastImport>;
  /** A published radio station by channel ID. Read-only; never creates or starts a session. */
  fairuPublicRadioStation: Maybe<FairuRadioStation>;
  /**
   * A published channel, readable without an account.
   *
   * Open on purpose, the way `fairuFile` is: a CMS embedding a channel resolves
   * it before anyone has logged in. It answers exactly what a visitor to
   * `/channels/{id}` sees and nothing more — only active seasons, only active
   * episodes, only episodes whose video is still there, and none of the play
   * counts or publishing settings, which `@ownerOnly` withholds.
   *
   * Null for an unpublished channel, for a workspace that has the feature
   * switched off, and for a channel that does not exist. A caller cannot tell
   * those apart on purpose.
   *
   * By id only: a slug is unique inside a workspace and nowhere else, so it
   * cannot address a channel without one.
   */
  fairuPublicVideoChannel: Maybe<FairuVideoChannel>;
  /**
   * One published channel of a workspace, by the name it is addressed with.
   *
   * The counterpart of `fairuVideoChannelBySlug` for a caller with no account,
   * and the query `fairuPublicVideoChannel` says it cannot be: a slug is unique
   * inside a workspace and nowhere else, so `tenant` has to name the workspace
   * before the slug means anything. That is what lets a site route
   * `/podcasts/die-werkstatt` rather than carry a uuid in every link.
   *
   * Null for an unpublished channel, for a workspace with the feature switched
   * off, for a slug that belongs to a different workspace, and for a slug that
   * belongs to nobody. A caller cannot tell those apart on purpose — a query
   * that answered differently for a taken slug would enumerate the names other
   * workspaces chose.
   */
  fairuPublicVideoChannelBySlug: Maybe<FairuVideoChannel>;
  /** Read-only listener access. The opaque token can be revoked by rotating the share link. */
  fairuPublicVideoChannelRadio: Maybe<FairuVideoChannelRadio>;
  /**
   * The published channels of one workspace, readable without an account.
   *
   * The list `fairuPublicVideoChannel` cannot offer. It addresses a channel by
   * id because a slug needs a workspace to be unique in; the same gap makes a
   * list impossible without a workspace to list, and `tenant` is what supplies
   * one. With it an app that has nobody logged in can render a shelf of channels
   * and open one by name.
   *
   * Published channels only, and only the ones the workspace wants listed:
   * `exclude_from_list` is what it sets on a channel it publishes without
   * advertising, and this is an advertisement. The two queries that address a
   * channel directly still answer for such a channel, because whoever holds the
   * address was given it.
   *
   * Each row answers as `fairuPublicVideoChannel` does — no play counts, no
   * publishing settings, only active seasons and only episodes whose video is
   * still there.
   *
   * Empty for a workspace that does not exist, for one with the feature switched
   * off, and for an id that is not a workspace id. None of them is an error, so
   * a client can ask unconditionally and render nothing, and none of them reads
   * differently from the others.
   */
  fairuPublicVideoChannels: Maybe<FairuVideoChannelList>;
  /** Get a list of Raku credentials (S3-compatible storage) for the tenant */
  fairuRakuCredentials: Array<FairuRakuCredential>;
  /** Get a single role information */
  fairuRole: Maybe<FairuRole>;
  /** Get a list of roles defined in the tenant */
  fairuRoles: Maybe<FairuRoleList>;
  /** Search names, captions, descriptions and metadata values within the tenant or selected library folders. Folder selection does not grant download access. */
  fairuSearch: Maybe<FairuAssetList>;
  /** Get a list of sub-tenants for the current tenant */
  fairuSubTenants: Array<FairuTenant>;
  /** Get all supported domains (default proxy + verified custom domains). Cached for 5-15 minutes. */
  fairuSupportedDomains: Array<Scalars["String"]["output"]>;
  /** Get a single tag entry in the tenant */
  fairuTag: Maybe<FairuTag>;
  /** Get a list of tags defined in the tenant */
  fairuTags: Maybe<FairuTagList>;
  /** Get the information of the current tenant */
  fairuTenant: Maybe<FairuTenant>;
  /** Get the information of a fairu user withing the tenant */
  fairuUser: Maybe<FairuUser>;
  /** Get a list of users attached to the tenant */
  fairuUsers: Maybe<FairuUserList>;
  fairuVideoChannel: Maybe<FairuVideoChannel>;
  /** By slug, for a surface that addresses a channel by name rather than by id. */
  fairuVideoChannelBySlug: Maybe<FairuVideoChannel>;
  fairuVideoChannelRadio: Maybe<FairuVideoChannelRadio>;
  /** Independent radio sessions of a channel in the current workspace. */
  fairuVideoChannelRadios: Array<FairuVideoChannelRadio>;
  /**
   * What goes live when, across every channel of the workspace.
   *
   * The one channel read that crosses channels, because that is the question a
   * calendar answers: a fortnight's plan is spread over several shows, and a
   * per-channel list can only show part of it.
   *
   * Only the episodes whose visibility *changes* inside the range — one of their
   * release dates falls in it. An episode that is simply out for the whole month
   * is not an entry; a calendar shows what happens, and a month view repeating
   * every episode ever published buries the three that matter. Both ends are
   * inclusive, and rows come back by the moment they move, earliest first.
   *
   * `from` defaults to today and `to` to a month later. A range is capped at a
   * year and the answer at 250 entries, so a wide window cannot become an
   * unbounded query. Empty when the workspace does not have the feature.
   */
  fairuVideoChannelSchedule: Array<FairuVideoChannelScheduleEntry>;
  /** Video channels of the workspace. Empty when the feature is switched off. */
  fairuVideoChannels: Maybe<FairuVideoChannelList>;
  /** Get a single webhook */
  fairuWebhook: Maybe<FairuWebhook>;
  /** Get a list of webhooks for the tenant */
  fairuWebhooks: Maybe<FairuWebhookList>;
  /** Get a single workflow information */
  fairuWorkflow: Maybe<FairuWorkflow>;
  /** Get a list of defined workflows of the tenant */
  fairuWorkflows: Maybe<FairuWorkflowList>;
};

export type Query_EntitiesArgs = {
  representations: Array<Scalars["_Any"]["input"]>;
};

export type QueryFairuAllFilesFlatArgs = {
  afterCursor?: InputMaybe<Scalars["String"]["input"]>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
};

export type QueryFairuBackupArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryFairuBackupsArgs = {
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
};

export type QueryFairuBlueprintArgs = {
  handle?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
};

export type QueryFairuBlueprintsArgs = {
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
};

export type QueryFairuCatalogArgs = {
  handle?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
};

export type QueryFairuCatalogsArgs = {
  includeFieldScoped?: InputMaybe<Scalars["Boolean"]["input"]>;
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
};

export type QueryFairuCopyrightArgs = {
  id?: InputMaybe<Scalars["ID"]["input"]>;
};

export type QueryFairuCopyrightsArgs = {
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
};

export type QueryFairuDiskArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryFairuDiskStatusArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryFairuDisksArgs = {
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
};

export type QueryFairuDmcaArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryFairuDmcasArgs = {
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
};

export type QueryFairuFieldsetArgs = {
  handle?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
};

export type QueryFairuFieldsetsArgs = {
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
};

export type QueryFairuFileArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryFairuFileByFingerprintArgs = {
  fingerprint: Scalars["String"]["input"];
};

export type QueryFairuFileByPathArgs = {
  path: Scalars["String"]["input"];
};

export type QueryFairuFileCommentsArgs = {
  file: Scalars["ID"]["input"];
};

export type QueryFairuFilesArgs = {
  filter?: InputMaybe<FairuFolderFilter>;
  folder?: InputMaybe<Scalars["ID"]["input"]>;
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
};

export type QueryFairuFilesByMetadataArgs = {
  filters?: InputMaybe<Array<FairuMetadataFilterInput>>;
  folder?: InputMaybe<Scalars["ID"]["input"]>;
  folders?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  includeDescendants?: InputMaybe<Scalars["Boolean"]["input"]>;
  onlyIncomplete?: InputMaybe<Scalars["Boolean"]["input"]>;
  orderBy?: InputMaybe<Scalars["String"]["input"]>;
  orderDirection?: InputMaybe<FairuSortingDirection>;
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
};

export type QueryFairuFilesByTagArgs = {
  orderBy?: InputMaybe<Scalars["String"]["input"]>;
  orderDirection?: InputMaybe<FairuSortingDirection>;
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
  tagIds?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  tagNames?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type QueryFairuFilesTotalSizeArgs = {
  ids: Array<Scalars["ID"]["input"]>;
};

export type QueryFairuFolderArgs = {
  folder?: InputMaybe<Scalars["ID"]["input"]>;
  globalSearch?: InputMaybe<Scalars["Boolean"]["input"]>;
  onlyFolder?: InputMaybe<Scalars["Boolean"]["input"]>;
  orderBy?: InputMaybe<Scalars["String"]["input"]>;
  orderDirection?: InputMaybe<FairuSortingDirection>;
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
};

export type QueryFairuFolderBlueprintsArgs = {
  folder: Scalars["ID"]["input"];
};

export type QueryFairuFolderByPathArgs = {
  path: Scalars["String"]["input"];
};

export type QueryFairuGalleriesArgs = {
  from?: InputMaybe<Scalars["String"]["input"]>;
  orderBy?: InputMaybe<Scalars["String"]["input"]>;
  orderDirection?: InputMaybe<Scalars["String"]["input"]>;
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
  tenants: Array<Scalars["ID"]["input"]>;
  until?: InputMaybe<Scalars["String"]["input"]>;
};

export type QueryFairuGalleryArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryFairuLicenseArgs = {
  id?: InputMaybe<Scalars["ID"]["input"]>;
};

export type QueryFairuLicensesArgs = {
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
};

export type QueryFairuMetadataFacetsArgs = {
  filters?: InputMaybe<Array<FairuMetadataFilterInput>>;
  folder?: InputMaybe<Scalars["ID"]["input"]>;
  folders?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  includeDescendants?: InputMaybe<Scalars["Boolean"]["input"]>;
  onlyIncomplete?: InputMaybe<Scalars["Boolean"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
};

export type QueryFairuMultipleFilesArgs = {
  ids?: InputMaybe<Array<Scalars["ID"]["input"]>>;
};

export type QueryFairuPodcastImportArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryFairuPublicRadioStationArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryFairuPublicVideoChannelArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryFairuPublicVideoChannelBySlugArgs = {
  slug: Scalars["String"]["input"];
  tenant: Scalars["ID"]["input"];
};

export type QueryFairuPublicVideoChannelRadioArgs = {
  token: Scalars["String"]["input"];
};

export type QueryFairuPublicVideoChannelsArgs = {
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
  tenant: Scalars["ID"]["input"];
};

export type QueryFairuRoleArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryFairuRolesArgs = {
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
};

export type QueryFairuSearchArgs = {
  folders?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  includeDescendants?: InputMaybe<Scalars["Boolean"]["input"]>;
  orderBy?: InputMaybe<Scalars["String"]["input"]>;
  orderDirection?: InputMaybe<FairuSortingDirection>;
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search: Scalars["String"]["input"];
};

export type QueryFairuTagArgs = {
  id?: InputMaybe<Scalars["ID"]["input"]>;
};

export type QueryFairuTagsArgs = {
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
};

export type QueryFairuUserArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryFairuUsersArgs = {
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
};

export type QueryFairuVideoChannelArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryFairuVideoChannelBySlugArgs = {
  slug: Scalars["String"]["input"];
};

export type QueryFairuVideoChannelRadioArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryFairuVideoChannelRadiosArgs = {
  channel: Scalars["ID"]["input"];
};

export type QueryFairuVideoChannelScheduleArgs = {
  from?: InputMaybe<Scalars["DateTime"]["input"]>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  to?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type QueryFairuVideoChannelsArgs = {
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
};

export type QueryFairuWebhookArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryFairuWebhooksArgs = {
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
};

export type QueryFairuWorkflowArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryFairuWorkflowsArgs = {
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
};

/** Directions for ordering a list of records. */
export type SortOrder =
  /** Sort records in ascending order. */
  | "ASC"
  /** Sort records in descending order. */
  | "DESC";

/** Specify if you want to include or exclude trashed results from a query. */
export type Trashed =
  /** Only return trashed results. */
  | "ONLY"
  /** Return both trashed and non-trashed results. */
  | "WITH"
  /** Only return non-trashed results. */
  | "WITHOUT";

export type _Entity =
  | FairuAsset
  | FairuBackup
  | FairuBlueprint
  | FairuCatalog
  | FairuCopyright
  | FairuDisk
  | FairuDiskStatus
  | FairuDmca
  | FairuFieldset
  | FairuFileComment
  | FairuFilePdfSignatureRequest
  | FairuFolder
  | FairuGallery
  | FairuLicense
  | FairuRole
  | FairuTag
  | FairuTenant
  | FairuUser
  | FairuVideoChannel
  | FairuWebhook
  | FairuWorkflow;

export type _Service = {
  __typename: "_Service";
  sdl: Maybe<Scalars["String"]["output"]>;
};

export type ApiCreateFairuTenantMutationVariables = Exact<{
  name: Scalars["String"]["input"];
}>;

export type ApiCreateFairuTenantMutation = {
  __typename: "Mutation";
  createFairuTenant: {
    __typename: "FairuTenantCreationResult";
    id: string;
    name: string;
    api_key: string;
  };
};

export type ApiUpdateFairuTenantMutationVariables = Exact<{
  name?: InputMaybe<Scalars["String"]["input"]>;
  force_license?: InputMaybe<Scalars["Boolean"]["input"]>;
  use_ai?: InputMaybe<Scalars["Boolean"]["input"]>;
  use_ai_onupload?: InputMaybe<Scalars["Boolean"]["input"]>;
  avatar_id?: InputMaybe<Scalars["ID"]["input"]>;
  fallback_image_id?: InputMaybe<Scalars["ID"]["input"]>;
  fallback_image_blocked_id?: InputMaybe<Scalars["ID"]["input"]>;
  ai_language?: InputMaybe<Scalars["String"]["input"]>;
  ai_nsfw?: InputMaybe<Scalars["Boolean"]["input"]>;
  ai_blur_faces?: InputMaybe<Scalars["Boolean"]["input"]>;
  force_file_alt?: InputMaybe<Scalars["Boolean"]["input"]>;
  force_file_description?: InputMaybe<Scalars["Boolean"]["input"]>;
  force_file_caption?: InputMaybe<Scalars["Boolean"]["input"]>;
  force_file_copyright?: InputMaybe<Scalars["Boolean"]["input"]>;
  force_file_policy?: InputMaybe<Scalars["Boolean"]["input"]>;
  block_files_with_error?: InputMaybe<Scalars["Boolean"]["input"]>;
  custom_domain?: InputMaybe<Scalars["String"]["input"]>;
  hide_dotfiles?: InputMaybe<Scalars["Boolean"]["input"]>;
}>;

export type ApiUpdateFairuTenantMutation = {
  __typename: "Mutation";
  updateFairuTenant: {
    __typename: "FairuTenant";
    id: string;
    name: string | null;
  } | null;
};

export type ApiCreateFairuUploadLinkMutationVariables = Exact<{
  type?: InputMaybe<FairuUploadType>;
  download_url?: InputMaybe<Scalars["String"]["input"]>;
  folder?: InputMaybe<Scalars["ID"]["input"]>;
  filename: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["ID"]["input"]>;
  fileSize?: InputMaybe<Scalars["Int"]["input"]>;
  alt?: InputMaybe<Scalars["String"]["input"]>;
  caption?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  focal_point?: InputMaybe<Scalars["String"]["input"]>;
  copyright?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type ApiCreateFairuUploadLinkMutation = {
  __typename: "Mutation";
  createFairuUploadLink: {
    __typename: "FairuUploadLink";
    id: string;
    mime: string | null;
  } | null;
};

export type ApiInitFairuMultipartUploadMutationVariables = Exact<{
  filename: Scalars["String"]["input"];
  folder?: InputMaybe<Scalars["ID"]["input"]>;
  fileSize?: InputMaybe<Scalars["Int"]["input"]>;
  contentType?: InputMaybe<Scalars["String"]["input"]>;
  alt?: InputMaybe<Scalars["String"]["input"]>;
  caption?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  copyright?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type ApiInitFairuMultipartUploadMutation = {
  __typename: "Mutation";
  initFairuMultipartUpload: {
    __typename: "FairuMultipartUploadInit";
    id: string;
  };
};

export type ApiGetFairuMultipartPartUrlMutationVariables = Exact<{
  fileId: Scalars["ID"]["input"];
  uploadId: Scalars["String"]["input"];
  partNumber: Scalars["Int"]["input"];
}>;

export type ApiGetFairuMultipartPartUrlMutation = {
  __typename: "Mutation";
  getFairuMultipartPartUrl: { __typename: "FairuMultipartPart" };
};

export type ApiCompleteFairuMultipartUploadMutationVariables = Exact<{
  fileId: Scalars["ID"]["input"];
  uploadId: Scalars["String"]["input"];
  parts: Array<FairuMultipartPartInput> | FairuMultipartPartInput;
}>;

export type ApiCompleteFairuMultipartUploadMutation = {
  __typename: "Mutation";
  completeFairuMultipartUpload: {
    __typename: "FairuUploadLink";
    id: string;
    mime: string | null;
  };
};

export type ApiAbortFairuMultipartUploadMutationVariables = Exact<{
  fileId: Scalars["ID"]["input"];
  uploadId: Scalars["String"]["input"];
}>;

export type ApiAbortFairuMultipartUploadMutation = {
  __typename: "Mutation";
  abortFairuMultipartUpload: boolean;
};

export type ApiCreateFairuGalleryMutationVariables = Exact<{
  data: FairuGalleryDto;
}>;

export type ApiCreateFairuGalleryMutation = {
  __typename: "Mutation";
  createFairuGallery: {
    __typename: "FairuGallery";
    id: string;
    name: string | null;
    items: Array<{
      __typename: "FairuAsset";
      id: string;
      mime: string | null;
      size: number | null;
      name: string | null;
      url: string | null;
    }> | null;
  } | null;
};

export type ApiUpdateFairuGalleryMutationVariables = Exact<{
  data: FairuGalleryDto;
}>;

export type ApiUpdateFairuGalleryMutation = {
  __typename: "Mutation";
  updateFairuGallery: {
    __typename: "FairuGallery";
    id: string;
    name: string | null;
    items: Array<{
      __typename: "FairuAsset";
      id: string;
      mime: string | null;
      size: number | null;
      name: string | null;
      url: string | null;
    }> | null;
  } | null;
};

export type ApiDeleteFairuGalleryMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiDeleteFairuGalleryMutation = {
  __typename: "Mutation";
  deleteFairuGallery: boolean | null;
};

export type ApiCreateFairuGalleryShareLinkMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiCreateFairuGalleryShareLinkMutation = {
  __typename: "Mutation";
  createFairuGalleryShareLink: string | null;
};

export type ApiCreateFairuSubTenantMutationVariables = Exact<{
  name: Scalars["String"]["input"];
}>;

export type ApiCreateFairuSubTenantMutation = {
  __typename: "Mutation";
  createFairuSubTenant: {
    __typename: "FairuTenantCreationResult";
    id: string;
    name: string;
    api_key: string;
  };
};

export type ApiDetachFairuSubTenantMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiDetachFairuSubTenantMutation = {
  __typename: "Mutation";
  detachFairuSubTenant: {
    __typename: "FairuTenant";
    id: string;
    name: string | null;
  };
};

export type ApiDeleteFairuSubTenantMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiDeleteFairuSubTenantMutation = {
  __typename: "Mutation";
  deleteFairuSubTenant: boolean;
};

export type ApiCreateFairuDiskMutationVariables = Exact<{
  data: FairuDiskDto;
}>;

export type ApiCreateFairuDiskMutation = {
  __typename: "Mutation";
  createFairuDisk: {
    __typename: "FairuDisk";
    id: string;
    name: string | null;
  } | null;
};

export type ApiUpdateFairuDiskMutationVariables = Exact<{
  data: FairuDiskDto;
}>;

export type ApiUpdateFairuDiskMutation = {
  __typename: "Mutation";
  updateFairuDisk: {
    __typename: "FairuDisk";
    id: string;
    name: string | null;
  } | null;
};

export type ApiDeleteFairuDiskMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiDeleteFairuDiskMutation = {
  __typename: "Mutation";
  deleteFairuDisk: boolean | null;
};

export type ApiCreateFairuBackupMutationVariables = Exact<{
  data: FairuBackupDto;
}>;

export type ApiCreateFairuBackupMutation = {
  __typename: "Mutation";
  createFairuBackup: {
    __typename: "FairuBackup";
    id: string;
    name: string | null;
  } | null;
};

export type ApiUpdateFairuBackupMutationVariables = Exact<{
  data: FairuBackupDto;
}>;

export type ApiUpdateFairuBackupMutation = {
  __typename: "Mutation";
  updateFairuBackup: {
    __typename: "FairuBackup";
    id: string;
    name: string | null;
  } | null;
};

export type ApiDeleteFairuBackupMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiDeleteFairuBackupMutation = {
  __typename: "Mutation";
  deleteFairuBackup: boolean | null;
};

export type ApiCreateFairuRoleMutationVariables = Exact<{
  data: FairuRoleDto;
}>;

export type ApiCreateFairuRoleMutation = {
  __typename: "Mutation";
  createFairuRole: {
    __typename: "FairuRole";
    id: string;
    name: string | null;
  } | null;
};

export type ApiUpdateFairuRoleMutationVariables = Exact<{
  data: FairuRoleDto;
}>;

export type ApiUpdateFairuRoleMutation = {
  __typename: "Mutation";
  updateFairuRole: {
    __typename: "FairuRole";
    id: string;
    name: string | null;
  } | null;
};

export type ApiDeleteFairuRoleMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiDeleteFairuRoleMutation = {
  __typename: "Mutation";
  deleteFairuRole: boolean | null;
};

export type ApiInviteFairuUserMutationVariables = Exact<{
  email: Scalars["String"]["input"];
  role: Scalars["ID"]["input"];
}>;

export type ApiInviteFairuUserMutation = {
  __typename: "Mutation";
  inviteFairuUser: boolean | null;
};

export type ApiDeleteFairuUserMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiDeleteFairuUserMutation = {
  __typename: "Mutation";
  deleteFairuUser: boolean | null;
};

export type ApiCreateFairuWorkflowMutationVariables = Exact<{
  data: FairuWorkflowDto;
}>;

export type ApiCreateFairuWorkflowMutation = {
  __typename: "Mutation";
  createFairuWorkflow: {
    __typename: "FairuWorkflow";
    id: string;
    name: string | null;
    status: FairuWorkflowStatus;
  } | null;
};

export type ApiUpdateFairuWorkflowMutationVariables = Exact<{
  data: FairuWorkflowDto;
}>;

export type ApiUpdateFairuWorkflowMutation = {
  __typename: "Mutation";
  updateFairuWorkflow: {
    __typename: "FairuWorkflow";
    id: string;
    name: string | null;
    status: FairuWorkflowStatus;
  } | null;
};

export type ApiDeleteFairuWorkflowMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiDeleteFairuWorkflowMutation = {
  __typename: "Mutation";
  deleteFairuWorkflow: boolean | null;
};

export type ApiCreateFairuWebhookMutationVariables = Exact<{
  data: FairuWebhookDto;
}>;

export type ApiCreateFairuWebhookMutation = {
  __typename: "Mutation";
  createFairuWebhook: {
    __typename: "FairuWebhook";
    id: string;
    name: string;
    url: string;
  } | null;
};

export type ApiUpdateFairuWebhookMutationVariables = Exact<{
  data: FairuWebhookDto;
}>;

export type ApiUpdateFairuWebhookMutation = {
  __typename: "Mutation";
  updateFairuWebhook: {
    __typename: "FairuWebhook";
    id: string;
    name: string;
    url: string;
  } | null;
};

export type ApiDeleteFairuWebhooksMutationVariables = Exact<{
  ids: Array<Scalars["ID"]["input"]> | Scalars["ID"]["input"];
}>;

export type ApiDeleteFairuWebhooksMutation = {
  __typename: "Mutation";
  deleteFairuWebhooks: boolean | null;
};

export type ApiUpdateFairuFileMutationVariables = Exact<{
  data: FairuFileDto;
}>;

export type ApiUpdateFairuFileMutation = {
  __typename: "Mutation";
  updateFairuFile: {
    __typename: "FairuAsset";
    id: string;
    mime: string | null;
    size: number | null;
    name: string | null;
    url: string | null;
  } | null;
};

export type ApiArchiveFairuFileMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiArchiveFairuFileMutation = {
  __typename: "Mutation";
  archiveFairuFile: {
    __typename: "FairuAsset";
    id: string;
    mime: string | null;
    size: number | null;
    name: string | null;
    url: string | null;
  } | null;
};

export type ApiDeleteFairuFileMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiDeleteFairuFileMutation = {
  __typename: "Mutation";
  deleteFairuFile: boolean | null;
};

export type ApiBlockFairuFileMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiBlockFairuFileMutation = {
  __typename: "Mutation";
  blockFairuFile: boolean | null;
};

export type ApiUnblockFairuFileMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiUnblockFairuFileMutation = {
  __typename: "Mutation";
  unblockFairuFile: boolean | null;
};

export type ApiRenameFairuFileMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  name: Scalars["String"]["input"];
}>;

export type ApiRenameFairuFileMutation = {
  __typename: "Mutation";
  renameFairuFile: {
    __typename: "FairuAsset";
    id: string;
    mime: string | null;
    size: number | null;
    name: string | null;
    url: string | null;
  } | null;
};

export type ApiMoveFairuFileMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  parent?: InputMaybe<Scalars["ID"]["input"]>;
}>;

export type ApiMoveFairuFileMutation = {
  __typename: "Mutation";
  moveFairuFile: boolean | null;
};

export type ApiMoveFairuFolderMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  parent?: InputMaybe<Scalars["ID"]["input"]>;
}>;

export type ApiMoveFairuFolderMutation = {
  __typename: "Mutation";
  moveFairuFolder: boolean | null;
};

export type ApiDuplicateFairuFileMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  parent?: InputMaybe<Scalars["ID"]["input"]>;
}>;

export type ApiDuplicateFairuFileMutation = {
  __typename: "Mutation";
  duplicateFairuFile: boolean | null;
};

export type ApiRedownloadFairuFileMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiRedownloadFairuFileMutation = {
  __typename: "Mutation";
  redownloadFairuFile: boolean | null;
};

export type ApiReplaceFairuFileMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiReplaceFairuFileMutation = {
  __typename: "Mutation";
  replaceFairuFile: {
    __typename: "FairuUploadLink";
    id: string;
    mime: string | null;
  } | null;
};

export type ApiCreateFairuFolderMutationVariables = Exact<{
  data: FairuFolderDto;
}>;

export type ApiCreateFairuFolderMutation = {
  __typename: "Mutation";
  createFairuFolder: {
    __typename: "FairuFolder";
    id: string;
    name: string | null;
  } | null;
};

export type ApiUpdateFairuFolderMutationVariables = Exact<{
  data: FairuFolderDto;
}>;

export type ApiUpdateFairuFolderMutation = {
  __typename: "Mutation";
  updateFairuFolder: {
    __typename: "FairuFolder";
    id: string;
    name: string | null;
  } | null;
};

export type ApiDeleteFairuFolderMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiDeleteFairuFolderMutation = {
  __typename: "Mutation";
  deleteFairuFolder: boolean | null;
};

export type ApiRenameFairuFolderMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  name: Scalars["String"]["input"];
}>;

export type ApiRenameFairuFolderMutation = {
  __typename: "Mutation";
  renameFairuFolder: {
    __typename: "FairuFolder";
    id: string;
    name: string | null;
  } | null;
};

export type ApiCreateFairuFolderFtpMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiCreateFairuFolderFtpMutation = {
  __typename: "Mutation";
  createFairuFolderFTP: {
    __typename: "FairuDisk";
    id: string;
    name: string | null;
  } | null;
};

export type ApiCreateFairuCopyrightMutationVariables = Exact<{
  data: FairuCopyrightDto;
}>;

export type ApiCreateFairuCopyrightMutation = {
  __typename: "Mutation";
  createFairuCopyright: {
    __typename: "FairuCopyright";
    id: string;
    name: string | null;
  } | null;
};

export type ApiUpdateFairuCopyrightMutationVariables = Exact<{
  data: FairuCopyrightDto;
}>;

export type ApiUpdateFairuCopyrightMutation = {
  __typename: "Mutation";
  updateFairuCopyright: {
    __typename: "FairuCopyright";
    id: string;
    name: string | null;
  } | null;
};

export type ApiDeleteFairuCopyrightMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  deleteAssets?: InputMaybe<Scalars["Boolean"]["input"]>;
  deleteLicenses?: InputMaybe<Scalars["Boolean"]["input"]>;
}>;

export type ApiDeleteFairuCopyrightMutation = {
  __typename: "Mutation";
  deleteFairuCopyright: boolean | null;
};

export type ApiCreateFairuTagMutationVariables = Exact<{
  data: FairuTagDto;
}>;

export type ApiCreateFairuTagMutation = {
  __typename: "Mutation";
  createFairuTag: {
    __typename: "FairuTag";
    id: string;
    name: string | null;
  } | null;
};

export type ApiUpdateFairuTagMutationVariables = Exact<{
  data: FairuTagDto;
}>;

export type ApiUpdateFairuTagMutation = {
  __typename: "Mutation";
  updateFairuTag: {
    __typename: "FairuTag";
    id: string;
    name: string | null;
  } | null;
};

export type ApiDeleteFairuTagMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiDeleteFairuTagMutation = {
  __typename: "Mutation";
  deleteFairuTag: boolean | null;
};

export type ApiCreateFairuLabelMutationVariables = Exact<{
  data: FairuLabelDto;
}>;

export type ApiCreateFairuLabelMutation = {
  __typename: "Mutation";
  createFairuLabel: {
    __typename: "FairuLabel";
    id: string;
    name: string;
  } | null;
};

export type ApiUpdateFairuLabelMutationVariables = Exact<{
  data: FairuLabelDto;
}>;

export type ApiUpdateFairuLabelMutation = {
  __typename: "Mutation";
  updateFairuLabel: {
    __typename: "FairuLabel";
    id: string;
    name: string;
  } | null;
};

export type ApiDeleteFairuLabelMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiDeleteFairuLabelMutation = {
  __typename: "Mutation";
  deleteFairuLabel: boolean | null;
};

export type ApiCreateFairuBlueprintMutationVariables = Exact<{
  data: FairuBlueprintDto;
}>;

export type ApiCreateFairuBlueprintMutation = {
  __typename: "Mutation";
  createFairuBlueprint: {
    __typename: "FairuBlueprint";
    id: string;
    name: string;
  } | null;
};

export type ApiUpdateFairuBlueprintMutationVariables = Exact<{
  data: FairuBlueprintDto;
}>;

export type ApiUpdateFairuBlueprintMutation = {
  __typename: "Mutation";
  updateFairuBlueprint: {
    __typename: "FairuBlueprint";
    id: string;
    name: string;
  } | null;
};

export type ApiDeleteFairuBlueprintMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiDeleteFairuBlueprintMutation = {
  __typename: "Mutation";
  deleteFairuBlueprint: boolean | null;
};

export type ApiCreateFairuFieldsetMutationVariables = Exact<{
  data: FairuFieldsetDto;
}>;

export type ApiCreateFairuFieldsetMutation = {
  __typename: "Mutation";
  createFairuFieldset: {
    __typename: "FairuFieldset";
    id: string;
    name: string;
  } | null;
};

export type ApiUpdateFairuFieldsetMutationVariables = Exact<{
  data: FairuFieldsetDto;
}>;

export type ApiUpdateFairuFieldsetMutation = {
  __typename: "Mutation";
  updateFairuFieldset: {
    __typename: "FairuFieldset";
    id: string;
    name: string;
  } | null;
};

export type ApiDeleteFairuFieldsetMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiDeleteFairuFieldsetMutation = {
  __typename: "Mutation";
  deleteFairuFieldset: boolean | null;
};

export type ApiCreateFairuFieldMutationVariables = Exact<{
  data: FairuFieldDto;
}>;

export type ApiCreateFairuFieldMutation = {
  __typename: "Mutation";
  createFairuField: {
    __typename: "FairuField";
    id: string;
    name: string;
  } | null;
};

export type ApiUpdateFairuFieldMutationVariables = Exact<{
  data: FairuFieldDto;
}>;

export type ApiUpdateFairuFieldMutation = {
  __typename: "Mutation";
  updateFairuField: {
    __typename: "FairuField";
    id: string;
    name: string;
  } | null;
};

export type ApiDeleteFairuFieldMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiDeleteFairuFieldMutation = {
  __typename: "Mutation";
  deleteFairuField: boolean | null;
};

export type ApiCreateFairuCatalogMutationVariables = Exact<{
  data: FairuCatalogDto;
}>;

export type ApiCreateFairuCatalogMutation = {
  __typename: "Mutation";
  createFairuCatalog: {
    __typename: "FairuCatalog";
    id: string;
    name: string;
  } | null;
};

export type ApiUpdateFairuCatalogMutationVariables = Exact<{
  data: FairuCatalogDto;
}>;

export type ApiUpdateFairuCatalogMutation = {
  __typename: "Mutation";
  updateFairuCatalog: {
    __typename: "FairuCatalog";
    id: string;
    name: string;
  } | null;
};

export type ApiPromoteFairuCatalogMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiPromoteFairuCatalogMutation = {
  __typename: "Mutation";
  promoteFairuCatalog: {
    __typename: "FairuCatalog";
    id: string;
    name: string;
  } | null;
};

export type ApiSyncFairuCatalogMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiSyncFairuCatalogMutation = {
  __typename: "Mutation";
  syncFairuCatalog: {
    __typename: "FairuCatalog";
    id: string;
    name: string;
  } | null;
};

export type ApiDeleteFairuCatalogMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiDeleteFairuCatalogMutation = {
  __typename: "Mutation";
  deleteFairuCatalog: boolean | null;
};

export type ApiCreateFairuCatalogEntryMutationVariables = Exact<{
  data: FairuCatalogEntryDto;
}>;

export type ApiCreateFairuCatalogEntryMutation = {
  __typename: "Mutation";
  createFairuCatalogEntry: {
    __typename: "FairuCatalogEntry";
    id: string;
  } | null;
};

export type ApiUpdateFairuCatalogEntryMutationVariables = Exact<{
  data: FairuCatalogEntryDto;
}>;

export type ApiUpdateFairuCatalogEntryMutation = {
  __typename: "Mutation";
  updateFairuCatalogEntry: {
    __typename: "FairuCatalogEntry";
    id: string;
  } | null;
};

export type ApiDeleteFairuCatalogEntryMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  force?: InputMaybe<Scalars["Boolean"]["input"]>;
}>;

export type ApiDeleteFairuCatalogEntryMutation = {
  __typename: "Mutation";
  deleteFairuCatalogEntry: boolean | null;
};

export type ApiUpdateFairuFilesMetadataMutationVariables = Exact<{
  ids: Array<Scalars["ID"]["input"]> | Scalars["ID"]["input"];
  metadata: Array<FairuFileMetadataInput> | FairuFileMetadataInput;
}>;

export type ApiUpdateFairuFilesMetadataMutation = {
  __typename: "Mutation";
  updateFairuFilesMetadata: number | null;
};

export type ApiSetFairuWatermarkMutationVariables = Exact<{
  ids: Array<Scalars["ID"]["input"]> | Scalars["ID"]["input"];
  value?: InputMaybe<Scalars["Boolean"]["input"]>;
}>;

export type ApiSetFairuWatermarkMutation = {
  __typename: "Mutation";
  setFairuWatermark: number | null;
};

export type ApiCreateFairuLicenseMutationVariables = Exact<{
  data: FairuLicenseDto;
}>;

export type ApiCreateFairuLicenseMutation = {
  __typename: "Mutation";
  createFairuLicense: {
    __typename: "FairuLicense";
    id: string;
    name: string | null;
  } | null;
};

export type ApiUpdateFairuLicenseMutationVariables = Exact<{
  data: FairuLicenseDto;
}>;

export type ApiUpdateFairuLicenseMutation = {
  __typename: "Mutation";
  updateFairuLicense: {
    __typename: "FairuLicense";
    id: string;
    name: string | null;
  } | null;
};

export type ApiDeleteFairuLicenseMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  deleteAssets?: InputMaybe<Scalars["Boolean"]["input"]>;
}>;

export type ApiDeleteFairuLicenseMutation = {
  __typename: "Mutation";
  deleteFairuLicense: boolean | null;
};

export type ApiCreateFairuPdfSignatureRequestMutationVariables = Exact<{
  data: FairuFilePdfSignatureRequestDto;
}>;

export type ApiCreateFairuPdfSignatureRequestMutation = {
  __typename: "Mutation";
  createFairuPdfSignatureRequest: {
    __typename: "FairuFilePdfSignatureRequest";
    id: string;
    status: FairuPdfSignatureRequestStatus | null;
  } | null;
};

export type ApiStartFairuPdfSignatureRequestMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiStartFairuPdfSignatureRequestMutation = {
  __typename: "Mutation";
  startFairuPdfSignatureRequest: {
    __typename: "FairuFilePdfSignatureRequest";
    id: string;
    status: FairuPdfSignatureRequestStatus | null;
  } | null;
};

export type ApiCancelFairuPdfSignatureRequestMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiCancelFairuPdfSignatureRequestMutation = {
  __typename: "Mutation";
  cancelFairuPdfSignatureRequest: boolean | null;
};

export type ApiCreateFairuDmcaComplainMutationVariables = Exact<{
  data: FairuDmcaComplainDto;
}>;

export type ApiCreateFairuDmcaComplainMutation = {
  __typename: "Mutation";
  createFairuDmcaComplain: boolean | null;
};

export type ApiUpdateFairuDmcaComplainMutationVariables = Exact<{
  data: FairuDmcaDto;
}>;

export type ApiUpdateFairuDmcaComplainMutation = {
  __typename: "Mutation";
  updateFairuDmcaComplain: {
    __typename: "FairuDmca";
    id: string;
    name: string | null;
    status: FairuDmcaStatus | null;
  } | null;
};

export type ApiCreateFairuFileAccessSignatureMutationVariables = Exact<{
  ids: Array<Scalars["ID"]["input"]> | Scalars["ID"]["input"];
  valid_for_minutes?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type ApiCreateFairuFileAccessSignatureMutation = {
  __typename: "Mutation";
  createFairuFileAccessSignature: Array<{
    __typename: "FairuFileAccessSignature";
    file_id: string;
    signature: string;
    expires_at: string;
  }>;
};

export type ApiSetFairuFileVisibilityMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  private: Scalars["Boolean"]["input"];
}>;

export type ApiSetFairuFileVisibilityMutation = {
  __typename: "Mutation";
  setFairuFileVisibility: {
    __typename: "FairuAsset";
    id: string;
    mime: string | null;
    size: number | null;
    name: string | null;
    url: string | null;
  } | null;
};

export type ApiCreateFairuRakuCredentialMutationVariables = Exact<{
  name?: InputMaybe<Scalars["String"]["input"]>;
  bucket?: InputMaybe<Scalars["String"]["input"]>;
  permissions: Array<Scalars["String"]["input"]> | Scalars["String"]["input"];
}>;

export type ApiCreateFairuRakuCredentialMutation = {
  __typename: "Mutation";
  createFairuRakuCredential: {
    __typename: "FairuRakuCredentialWithSecret";
    id: string;
    name: string | null;
    access_key_id: string;
    secret_access_key: string;
    bucket: string | null;
    permissions: Array<string>;
  };
};

export type ApiRevokeFairuRakuCredentialMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiRevokeFairuRakuCredentialMutation = {
  __typename: "Mutation";
  revokeFairuRakuCredential: boolean;
};

export type ApiDeleteFairuRakuCredentialMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiDeleteFairuRakuCredentialMutation = {
  __typename: "Mutation";
  deleteFairuRakuCredential: boolean;
};

export type ApiCreateFairuFolderUploadShareLinkMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  expires_in?: InputMaybe<FairuUploadShareLinkExpiration>;
  name?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type ApiCreateFairuFolderUploadShareLinkMutation = {
  __typename: "Mutation";
  createFairuFolderUploadShareLink: {
    __typename: "FairuFolderUploadShareLink";
    id: string;
    name: string | null;
    url: string;
    expires_at: string | null;
  } | null;
};

export type ApiFairuFileUrlByPathMutationVariables = Exact<{
  tenant: Scalars["ID"]["input"];
  path: Scalars["String"]["input"];
  width?: InputMaybe<Scalars["Int"]["input"]>;
  height?: InputMaybe<Scalars["Int"]["input"]>;
  focal_point?: InputMaybe<Scalars["String"]["input"]>;
  withStoredFocalPoint?: InputMaybe<Scalars["Boolean"]["input"]>;
  quality?: InputMaybe<Scalars["Int"]["input"]>;
  version?: InputMaybe<FairuAssetVideoVersions>;
}>;

export type ApiFairuFileUrlByPathMutation = {
  __typename: "Mutation";
  fairuFileUrlByPath: string | null;
};

export type ApiCreateFairuVideoChannelMutationVariables = Exact<{
  input: FairuVideoChannelInput;
}>;

export type ApiCreateFairuVideoChannelMutation = {
  __typename: "Mutation";
  createFairuVideoChannel: {
    __typename: "FairuVideoChannel";
    id: string;
    name: string | null;
    kind: string | null;
  } | null;
};

export type ApiUpdateFairuVideoChannelMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  input: FairuVideoChannelInput;
}>;

export type ApiUpdateFairuVideoChannelMutation = {
  __typename: "Mutation";
  updateFairuVideoChannel: {
    __typename: "FairuVideoChannel";
    id: string;
    name: string | null;
    kind: string | null;
  } | null;
};

export type ApiStartFairuVideoChannelPlaylistMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  shuffle?: InputMaybe<Scalars["Boolean"]["input"]>;
  seed?: InputMaybe<Scalars["String"]["input"]>;
  loop?: InputMaybe<Scalars["Boolean"]["input"]>;
}>;

export type ApiStartFairuVideoChannelPlaylistMutation = {
  __typename: "Mutation";
  startFairuVideoChannelPlaylist: {
    __typename: "FairuVideoChannelPlayback";
    loop: boolean;
    shuffle: boolean;
    server_time_ms: number;
    position_seconds: number;
    elapsed_seconds: number;
    duration_seconds: number;
    current_index: number | null;
    items: Array<{
      __typename: "FairuVideoChannelPlaylistItem";
      duration_seconds: number;
      offset_seconds: number;
    }>;
  } | null;
};

export type ApiStopFairuVideoChannelPlaylistMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiStopFairuVideoChannelPlaylistMutation = {
  __typename: "Mutation";
  stopFairuVideoChannelPlaylist: boolean;
};

export type ApiStartFairuVideoChannelRadioMutationVariables = Exact<{
  channel: Scalars["ID"]["input"];
  input: FairuVideoChannelRadioInput;
}>;

export type ApiStartFairuVideoChannelRadioMutation = {
  __typename: "Mutation";
  startFairuVideoChannelRadio: {
    __typename: "FairuVideoChannelRadio";
    id: string;
    name: string;
    status: string;
    channel_id: string;
    revision: number;
    program_revision: number;
    program_update: string | null;
    loop: boolean;
    shuffle: boolean;
    server_time_ms: string;
    stream_origin_ms: string | null;
    position_seconds: number;
    elapsed_seconds: number;
    duration_seconds: number;
    current_index: number | null;
    current_title: string | null;
    listener_count: number;
    listener_url: string;
    share_url: string;
    state_url: string;
    stream_url: string | null;
    expires_at: string | null;
    items: Array<{
      __typename: "FairuRadioTrack";
      title: string;
      duration_seconds: number;
      episode_id: string | null;
      kind: string;
      artwork_url: string | null;
      offset_seconds: number;
    }>;
  };
};

export type ApiControlFairuVideoChannelRadioMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  command: FairuRadioCommand;
  revision: Scalars["Int"]["input"];
  position_seconds?: InputMaybe<Scalars["Float"]["input"]>;
}>;

export type ApiControlFairuVideoChannelRadioMutation = {
  __typename: "Mutation";
  controlFairuVideoChannelRadio: {
    __typename: "FairuVideoChannelRadio";
    id: string;
    name: string;
    status: string;
    channel_id: string;
    revision: number;
    program_revision: number;
    program_update: string | null;
    loop: boolean;
    shuffle: boolean;
    server_time_ms: string;
    stream_origin_ms: string | null;
    position_seconds: number;
    elapsed_seconds: number;
    duration_seconds: number;
    current_index: number | null;
    current_title: string | null;
    listener_count: number;
    listener_url: string;
    share_url: string;
    state_url: string;
    stream_url: string | null;
    expires_at: string | null;
    items: Array<{
      __typename: "FairuRadioTrack";
      title: string;
      duration_seconds: number;
      episode_id: string | null;
      kind: string;
      artwork_url: string | null;
      offset_seconds: number;
    }>;
  };
};

export type ApiSyncFairuVideoChannelFilesMutationVariables = Exact<{
  channel: Scalars["ID"]["input"];
  limit?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type ApiSyncFairuVideoChannelFilesMutation = {
  __typename: "Mutation";
  syncFairuVideoChannelFiles: number;
};

export type ApiUpdateFairuVideoChannelEpisodeMutationVariables = Exact<{
  channel: Scalars["ID"]["input"];
  id: Scalars["ID"]["input"];
  input: FairuVideoChannelEpisodeUpdateInput;
}>;

export type ApiUpdateFairuVideoChannelEpisodeMutation = {
  __typename: "Mutation";
  updateFairuVideoChannelEpisode: {
    __typename: "FairuVideoChannelEpisode";
    id: string;
    title: string | null;
  } | null;
};

export type ApiDeleteFairuVideoChannelMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiDeleteFairuVideoChannelMutation = {
  __typename: "Mutation";
  deleteFairuVideoChannel: boolean | null;
};

export type ApiCreateFairuVideoChannelSeasonMutationVariables = Exact<{
  channel: Scalars["ID"]["input"];
  input: FairuVideoChannelSeasonInput;
}>;

export type ApiCreateFairuVideoChannelSeasonMutation = {
  __typename: "Mutation";
  createFairuVideoChannelSeason: {
    __typename: "FairuVideoChannelSeason";
    id: string;
    name: string | null;
  } | null;
};

export type ApiCreateFairuVideoChannelEpisodeMutationVariables = Exact<{
  season: Scalars["ID"]["input"];
  input: FairuVideoChannelEpisodeInput;
}>;

export type ApiCreateFairuVideoChannelEpisodeMutation = {
  __typename: "Mutation";
  createFairuVideoChannelEpisode: {
    __typename: "FairuVideoChannelEpisode";
    id: string;
    title: string | null;
  } | null;
};

export type ApiImportFairuPodcastMutationVariables = Exact<{
  url: Scalars["String"]["input"];
}>;

export type ApiImportFairuPodcastMutation = {
  __typename: "Mutation";
  importFairuPodcast: {
    __typename: "FairuPodcastImport";
    id: string;
    status: string;
    source_url: string | null;
    feed_url: string | null;
    channel_id: string | null;
    message: string | null;
    episodes_total: number | null;
    episodes_queued: number | null;
    episodes_skipped: number | null;
    episodes_failed: number | null;
    created_at: string | null;
    updated_at: string | null;
  } | null;
};

export type ApiPurgeFairuCacheMutationVariables = Exact<{
  ids: Array<Scalars["ID"]["input"]> | Scalars["ID"]["input"];
}>;

export type ApiPurgeFairuCacheMutation = {
  __typename: "Mutation";
  purgeFairuCache: { __typename: "FairuCachePurgeResult" } | null;
};

export type UpdateFairuFileMutationVariables = Exact<{
  data: FairuFileDto;
}>;

export type UpdateFairuFileMutation = {
  __typename: "Mutation";
  updateFairuFile: {
    __typename: "FairuAsset";
    id: string;
    name: string | null;
    alt: string | null;
    caption: string | null;
    description: string | null;
    focal_point: string | null;
    blocked: boolean | null;
    updated_at: string | null;
    copyrights: Array<{
      __typename: "FairuCopyright";
      id: string;
      name: string | null;
    }> | null;
    licenses: Array<{
      __typename: "FairuLicense";
      id: string;
      name: string | null;
    }> | null;
  } | null;
};

export type DeleteFairuFileMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type DeleteFairuFileMutation = {
  __typename: "Mutation";
  deleteFairuFile: boolean | null;
};

export type BlockFairuFileMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type BlockFairuFileMutation = {
  __typename: "Mutation";
  blockFairuFile: boolean | null;
};

export type UnblockFairuFileMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type UnblockFairuFileMutation = {
  __typename: "Mutation";
  unblockFairuFile: boolean | null;
};

export type RenameFairuFileMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  name: Scalars["String"]["input"];
}>;

export type RenameFairuFileMutation = {
  __typename: "Mutation";
  renameFairuFile: {
    __typename: "FairuAsset";
    id: string;
    name: string | null;
    updated_at: string | null;
  } | null;
};

export type MoveFairuFileMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  parent?: InputMaybe<Scalars["ID"]["input"]>;
}>;

export type MoveFairuFileMutation = {
  __typename: "Mutation";
  moveFairuFile: boolean | null;
};

export type DuplicateFairuFileMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  parent?: InputMaybe<Scalars["ID"]["input"]>;
}>;

export type DuplicateFairuFileMutation = {
  __typename: "Mutation";
  duplicateFairuFile: boolean | null;
};

export type RedownloadFairuFileMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type RedownloadFairuFileMutation = {
  __typename: "Mutation";
  redownloadFairuFile: boolean | null;
};

export type ReplaceFairuFileMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ReplaceFairuFileMutation = {
  __typename: "Mutation";
  replaceFairuFile: {
    __typename: "FairuUploadLink";
    id: string;
    upload_url: string;
    sync_url: string | null;
    mime: string | null;
  } | null;
};

export type FairuFileUrlByPathMutationVariables = Exact<{
  tenant: Scalars["ID"]["input"];
  path: Scalars["String"]["input"];
  width?: InputMaybe<Scalars["Int"]["input"]>;
  height?: InputMaybe<Scalars["Int"]["input"]>;
  focal_point?: InputMaybe<Scalars["String"]["input"]>;
  withStoredFocalPoint?: InputMaybe<Scalars["Boolean"]["input"]>;
  quality?: InputMaybe<Scalars["Int"]["input"]>;
  version?: InputMaybe<FairuAssetVideoVersions>;
}>;

export type FairuFileUrlByPathMutation = {
  __typename: "Mutation";
  fairuFileUrlByPath: string | null;
};

export type CreateFairuCopyrightMutationVariables = Exact<{
  data: FairuCopyrightDto;
}>;

export type CreateFairuCopyrightMutation = {
  __typename: "Mutation";
  createFairuCopyright: {
    __typename: "FairuCopyright";
    id: string;
    name: string | null;
    email: string | null;
    phone: string | null;
    website: string | null;
    active: boolean | null;
    blocked: boolean | null;
    created_at: string | null;
  } | null;
};

export type UpdateFairuCopyrightMutationVariables = Exact<{
  data: FairuCopyrightDto;
}>;

export type UpdateFairuCopyrightMutation = {
  __typename: "Mutation";
  updateFairuCopyright: {
    __typename: "FairuCopyright";
    id: string;
    name: string | null;
    email: string | null;
    phone: string | null;
    website: string | null;
    active: boolean | null;
    blocked: boolean | null;
    updated_at: string | null;
  } | null;
};

export type DeleteFairuCopyrightMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  deleteAssets?: InputMaybe<Scalars["Boolean"]["input"]>;
  deleteLicenses?: InputMaybe<Scalars["Boolean"]["input"]>;
}>;

export type DeleteFairuCopyrightMutation = {
  __typename: "Mutation";
  deleteFairuCopyright: boolean | null;
};

export type CreateFairuDiskMutationVariables = Exact<{
  data: FairuDiskDto;
}>;

export type CreateFairuDiskMutation = {
  __typename: "Mutation";
  createFairuDisk: {
    __typename: "FairuDisk";
    id: string;
    name: string | null;
    type: FairuDiskType | null;
    path: string | null;
    pattern: string | null;
    delete_at_origin: boolean | null;
    healthy: boolean | null;
    active: boolean | null;
    created_at: string | null;
  } | null;
};

export type UpdateFairuDiskMutationVariables = Exact<{
  data: FairuDiskDto;
}>;

export type UpdateFairuDiskMutation = {
  __typename: "Mutation";
  updateFairuDisk: {
    __typename: "FairuDisk";
    id: string;
    name: string | null;
    type: FairuDiskType | null;
    path: string | null;
    pattern: string | null;
    delete_at_origin: boolean | null;
    healthy: boolean | null;
    active: boolean | null;
    updated_at: string | null;
  } | null;
};

export type DeleteFairuDiskMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type DeleteFairuDiskMutation = {
  __typename: "Mutation";
  deleteFairuDisk: boolean | null;
};

export type CreateFairuDmcaComplainMutationVariables = Exact<{
  data: FairuDmcaComplainDto;
}>;

export type CreateFairuDmcaComplainMutation = {
  __typename: "Mutation";
  createFairuDmcaComplain: boolean | null;
};

export type UpdateFairuDmcaComplainMutationVariables = Exact<{
  data: FairuDmcaDto;
}>;

export type UpdateFairuDmcaComplainMutation = {
  __typename: "Mutation";
  updateFairuDmcaComplain: {
    __typename: "FairuDmca";
    id: string;
    name: string | null;
    email: string | null;
    reply: string | null;
    reply_send: boolean | null;
    status: FairuDmcaStatus | null;
  } | null;
};

export type CreateFairuFolderMutationVariables = Exact<{
  data: FairuFolderDto;
}>;

export type CreateFairuFolderMutation = {
  __typename: "Mutation";
  createFairuFolder: {
    __typename: "FairuFolder";
    id: string;
    name: string | null;
    auto_assign_copyright: boolean | null;
    created_at: string | null;
  } | null;
};

export type UpdateFairuFolderMutationVariables = Exact<{
  data: FairuFolderDto;
}>;

export type UpdateFairuFolderMutation = {
  __typename: "Mutation";
  updateFairuFolder: {
    __typename: "FairuFolder";
    id: string;
    name: string | null;
    auto_assign_copyright: boolean | null;
    updated_at: string | null;
    copyrights: Array<{
      __typename: "FairuCopyright";
      id: string;
      name: string | null;
    } | null> | null;
  } | null;
};

export type DeleteFairuFolderMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type DeleteFairuFolderMutation = {
  __typename: "Mutation";
  deleteFairuFolder: boolean | null;
};

export type RenameFairuFolderMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  name: Scalars["String"]["input"];
}>;

export type RenameFairuFolderMutation = {
  __typename: "Mutation";
  renameFairuFolder: {
    __typename: "FairuFolder";
    id: string;
    name: string | null;
    updated_at: string | null;
  } | null;
};

export type MoveFairuFolderMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  parent?: InputMaybe<Scalars["ID"]["input"]>;
}>;

export type MoveFairuFolderMutation = {
  __typename: "Mutation";
  moveFairuFolder: boolean | null;
};

export type CreateFairuFolderFtpMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type CreateFairuFolderFtpMutation = {
  __typename: "Mutation";
  createFairuFolderFTP: {
    __typename: "FairuDisk";
    id: string;
    name: string | null;
    type: FairuDiskType | null;
    path: string | null;
    active: boolean | null;
    healthy: boolean | null;
  } | null;
};

export type CreateFairuGalleryMutationVariables = Exact<{
  data: FairuGalleryDto;
}>;

export type CreateFairuGalleryMutation = {
  __typename: "Mutation";
  createFairuGallery: {
    __typename: "FairuGallery";
    id: string;
    name: string | null;
    description: string | null;
    date: string | null;
    location: string | null;
    sorting_direction: string | null;
    sorting_field: string | null;
    active: boolean | null;
    exclude_from_list: boolean | null;
  } | null;
};

export type UpdateFairuGalleryMutationVariables = Exact<{
  data: FairuGalleryDto;
}>;

export type UpdateFairuGalleryMutation = {
  __typename: "Mutation";
  updateFairuGallery: {
    __typename: "FairuGallery";
    id: string;
    name: string | null;
    description: string | null;
    date: string | null;
    location: string | null;
    sorting_direction: string | null;
    sorting_field: string | null;
    active: boolean | null;
    exclude_from_list: boolean | null;
  } | null;
};

export type DeleteFairuGalleryMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type DeleteFairuGalleryMutation = {
  __typename: "Mutation";
  deleteFairuGallery: boolean | null;
};

export type CreateFairuGalleryShareLinkMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type CreateFairuGalleryShareLinkMutation = {
  __typename: "Mutation";
  createFairuGalleryShareLink: string | null;
};

export type CreateFairuLicenseMutationVariables = Exact<{
  data: FairuLicenseDto;
}>;

export type CreateFairuLicenseMutation = {
  __typename: "Mutation";
  createFairuLicense: {
    __typename: "FairuLicense";
    id: string;
    name: string | null;
    type: FairuLicenseType | null;
    interval: number | null;
    default: boolean | null;
    active: boolean | null;
    start: string | null;
    end: string | null;
    days: number | null;
    replace_license: boolean | null;
    replace_date: string | null;
    created_at: string | null;
    copyright: {
      __typename: "FairuCopyright";
      id: string;
      name: string | null;
    } | null;
  } | null;
};

export type UpdateFairuLicenseMutationVariables = Exact<{
  data: FairuLicenseDto;
}>;

export type UpdateFairuLicenseMutation = {
  __typename: "Mutation";
  updateFairuLicense: {
    __typename: "FairuLicense";
    id: string;
    name: string | null;
    type: FairuLicenseType | null;
    interval: number | null;
    default: boolean | null;
    active: boolean | null;
    start: string | null;
    end: string | null;
    days: number | null;
    replace_license: boolean | null;
    replace_date: string | null;
    updated_at: string | null;
    copyright: {
      __typename: "FairuCopyright";
      id: string;
      name: string | null;
    } | null;
  } | null;
};

export type DeleteFairuLicenseMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  deleteAssets?: InputMaybe<Scalars["Boolean"]["input"]>;
}>;

export type DeleteFairuLicenseMutation = {
  __typename: "Mutation";
  deleteFairuLicense: boolean | null;
};

export type CreateFairuPdfSignatureRequestMutationVariables = Exact<{
  data: FairuFilePdfSignatureRequestDto;
}>;

export type CreateFairuPdfSignatureRequestMutation = {
  __typename: "Mutation";
  createFairuPdfSignatureRequest: {
    __typename: "FairuFilePdfSignatureRequest";
    id: string;
    status: FairuPdfSignatureRequestStatus | null;
    emails: Array<string | null> | null;
    config_url: string | null;
    signature_id: string | null;
    file: {
      __typename: "FairuAsset";
      id: string;
      name: string | null;
      url: string | null;
    } | null;
  } | null;
};

export type StartFairuPdfSignatureRequestMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type StartFairuPdfSignatureRequestMutation = {
  __typename: "Mutation";
  startFairuPdfSignatureRequest: {
    __typename: "FairuFilePdfSignatureRequest";
    id: string;
    status: FairuPdfSignatureRequestStatus | null;
    config_url: string | null;
    signature_id: string | null;
  } | null;
};

export type CancelFairuPdfSignatureRequestMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type CancelFairuPdfSignatureRequestMutation = {
  __typename: "Mutation";
  cancelFairuPdfSignatureRequest: boolean | null;
};

export type CreateFairuRakuCredentialMutationVariables = Exact<{
  name?: InputMaybe<Scalars["String"]["input"]>;
  bucket?: InputMaybe<Scalars["String"]["input"]>;
  permissions: Array<Scalars["String"]["input"]> | Scalars["String"]["input"];
}>;

export type CreateFairuRakuCredentialMutation = {
  __typename: "Mutation";
  createFairuRakuCredential: {
    __typename: "FairuRakuCredentialWithSecret";
    id: string;
    name: string | null;
    access_key_id: string;
    secret_access_key: string;
    bucket: string | null;
    permissions: Array<string>;
  };
};

export type RevokeFairuRakuCredentialMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type RevokeFairuRakuCredentialMutation = {
  __typename: "Mutation";
  revokeFairuRakuCredential: boolean;
};

export type DeleteFairuRakuCredentialMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type DeleteFairuRakuCredentialMutation = {
  __typename: "Mutation";
  deleteFairuRakuCredential: boolean;
};

export type CreateFairuRoleMutationVariables = Exact<{
  data: FairuRoleDto;
}>;

export type CreateFairuRoleMutation = {
  __typename: "Mutation";
  createFairuRole: {
    __typename: "FairuRole";
    id: string;
    name: string | null;
    permissions: Array<string> | null;
    created_at: string | null;
  } | null;
};

export type UpdateFairuRoleMutationVariables = Exact<{
  data: FairuRoleDto;
}>;

export type UpdateFairuRoleMutation = {
  __typename: "Mutation";
  updateFairuRole: {
    __typename: "FairuRole";
    id: string;
    name: string | null;
    permissions: Array<string> | null;
    updated_at: string | null;
  } | null;
};

export type DeleteFairuRoleMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type DeleteFairuRoleMutation = {
  __typename: "Mutation";
  deleteFairuRole: boolean | null;
};

export type CreateFairuTenantMutationVariables = Exact<{
  name: Scalars["String"]["input"];
}>;

export type CreateFairuTenantMutation = {
  __typename: "Mutation";
  createFairuTenant: {
    __typename: "FairuTenantCreationResult";
    id: string;
    name: string;
    api_key: string;
    created_at: string;
  };
};

export type UpdateFairuTenantMutationVariables = Exact<{
  name?: InputMaybe<Scalars["String"]["input"]>;
  force_license?: InputMaybe<Scalars["Boolean"]["input"]>;
  use_ai?: InputMaybe<Scalars["Boolean"]["input"]>;
  use_ai_onupload?: InputMaybe<Scalars["Boolean"]["input"]>;
  avatar_id?: InputMaybe<Scalars["ID"]["input"]>;
  ai_language?: InputMaybe<Scalars["String"]["input"]>;
  ai_nsfw?: InputMaybe<Scalars["Boolean"]["input"]>;
  ai_blur_faces?: InputMaybe<Scalars["Boolean"]["input"]>;
  force_file_alt?: InputMaybe<Scalars["Boolean"]["input"]>;
  force_file_description?: InputMaybe<Scalars["Boolean"]["input"]>;
  force_file_caption?: InputMaybe<Scalars["Boolean"]["input"]>;
  force_file_copyright?: InputMaybe<Scalars["Boolean"]["input"]>;
  force_file_policy?: InputMaybe<Scalars["Boolean"]["input"]>;
  block_files_with_error?: InputMaybe<Scalars["Boolean"]["input"]>;
  custom_domain?: InputMaybe<Scalars["String"]["input"]>;
  hide_dotfiles?: InputMaybe<Scalars["Boolean"]["input"]>;
}>;

export type UpdateFairuTenantMutation = {
  __typename: "Mutation";
  updateFairuTenant: {
    __typename: "FairuTenant";
    id: string;
    name: string | null;
    use_ai: boolean | null;
    use_ai_onupload: boolean | null;
    ai_language: string | null;
    force_file_alt: boolean | null;
    force_file_description: boolean | null;
    force_file_caption: boolean | null;
    force_filce_copyright: boolean | null;
    force_file_policy: boolean | null;
    block_files_with_error: boolean | null;
    force_license: boolean | null;
    custom_domain: string | null;
    custom_domain_verified: boolean | null;
    custom_domain_status: FairuCustomDomainStatus | null;
    updated_at: string | null;
  } | null;
};

export type CreateFairuUploadLinkMutationVariables = Exact<{
  filename: Scalars["String"]["input"];
  type?: InputMaybe<FairuUploadType>;
  download_url?: InputMaybe<Scalars["String"]["input"]>;
  folder?: InputMaybe<Scalars["ID"]["input"]>;
  id?: InputMaybe<Scalars["ID"]["input"]>;
  fileSize?: InputMaybe<Scalars["Int"]["input"]>;
  alt?: InputMaybe<Scalars["String"]["input"]>;
  caption?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  focal_point?: InputMaybe<Scalars["String"]["input"]>;
  copyright?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type CreateFairuUploadLinkMutation = {
  __typename: "Mutation";
  createFairuUploadLink: {
    __typename: "FairuUploadLink";
    id: string;
    upload_url: string;
    sync_url: string | null;
    mime: string | null;
  } | null;
};

export type InitFairuMultipartUploadMutationVariables = Exact<{
  filename: Scalars["String"]["input"];
  folder?: InputMaybe<Scalars["ID"]["input"]>;
  fileSize?: InputMaybe<Scalars["Int"]["input"]>;
  contentType?: InputMaybe<Scalars["String"]["input"]>;
  alt?: InputMaybe<Scalars["String"]["input"]>;
  caption?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  copyright?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type InitFairuMultipartUploadMutation = {
  __typename: "Mutation";
  initFairuMultipartUpload: {
    __typename: "FairuMultipartUploadInit";
    id: string;
    uploadId: string;
    partSize: number | null;
    totalParts: number | null;
    sync_url: string;
    parts: Array<{
      __typename: "FairuMultipartPart";
      partNumber: number;
      uploadUrl: string;
    }> | null;
  };
};

export type GetFairuMultipartPartUrlMutationVariables = Exact<{
  fileId: Scalars["ID"]["input"];
  uploadId: Scalars["String"]["input"];
  partNumber: Scalars["Int"]["input"];
}>;

export type GetFairuMultipartPartUrlMutation = {
  __typename: "Mutation";
  getFairuMultipartPartUrl: {
    __typename: "FairuMultipartPart";
    partNumber: number;
    uploadUrl: string;
  };
};

export type CompleteFairuMultipartUploadMutationVariables = Exact<{
  fileId: Scalars["ID"]["input"];
  uploadId: Scalars["String"]["input"];
  parts: Array<FairuMultipartPartInput> | FairuMultipartPartInput;
}>;

export type CompleteFairuMultipartUploadMutation = {
  __typename: "Mutation";
  completeFairuMultipartUpload: {
    __typename: "FairuUploadLink";
    id: string;
    upload_url: string;
    sync_url: string | null;
    mime: string | null;
  };
};

export type AbortFairuMultipartUploadMutationVariables = Exact<{
  fileId: Scalars["ID"]["input"];
  uploadId: Scalars["String"]["input"];
}>;

export type AbortFairuMultipartUploadMutation = {
  __typename: "Mutation";
  abortFairuMultipartUpload: boolean;
};

export type CreateFairuFolderUploadShareLinkMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
  expires_in?: InputMaybe<FairuUploadShareLinkExpiration>;
  name?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type CreateFairuFolderUploadShareLinkMutation = {
  __typename: "Mutation";
  createFairuFolderUploadShareLink: {
    __typename: "FairuFolderUploadShareLink";
    id: string;
    url: string;
    expires_at: string | null;
    name: string | null;
    folder_id: string;
  } | null;
};

export type CreateFairuFileAccessSignatureMutationVariables = Exact<{
  ids: Array<Scalars["ID"]["input"]> | Scalars["ID"]["input"];
  valid_for_minutes?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type CreateFairuFileAccessSignatureMutation = {
  __typename: "Mutation";
  createFairuFileAccessSignature: Array<{
    __typename: "FairuFileAccessSignature";
    file_id: string;
    signature: string;
    expires_at: string;
  }>;
};

export type InviteFairuUserMutationVariables = Exact<{
  email: Scalars["String"]["input"];
  role: Scalars["ID"]["input"];
}>;

export type InviteFairuUserMutation = {
  __typename: "Mutation";
  inviteFairuUser: boolean | null;
};

export type DeleteFairuUserMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type DeleteFairuUserMutation = {
  __typename: "Mutation";
  deleteFairuUser: boolean | null;
};

export type CreateFairuWorkflowMutationVariables = Exact<{
  data: FairuWorkflowDto;
}>;

export type CreateFairuWorkflowMutation = {
  __typename: "Mutation";
  createFairuWorkflow: {
    __typename: "FairuWorkflow";
    id: string;
    name: string | null;
    type: FairuWorkflowType;
    active: boolean | null;
    status: FairuWorkflowStatus;
    created_at: string | null;
  } | null;
};

export type UpdateFairuWorkflowMutationVariables = Exact<{
  data: FairuWorkflowDto;
}>;

export type UpdateFairuWorkflowMutation = {
  __typename: "Mutation";
  updateFairuWorkflow: {
    __typename: "FairuWorkflow";
    id: string;
    name: string | null;
    type: FairuWorkflowType;
    active: boolean | null;
    status: FairuWorkflowStatus;
    updated_at: string | null;
  } | null;
};

export type DeleteFairuWorkflowMutationVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type DeleteFairuWorkflowMutation = {
  __typename: "Mutation";
  deleteFairuWorkflow: boolean | null;
};

export type ApiFairuHealthCheckQueryVariables = Exact<{ [key: string]: never }>;

export type ApiFairuHealthCheckQuery = {
  __typename: "Query";
  fairuHealthCheck: { __typename: "FairuHealthStatus" } | null;
};

export type ApiFairuSupportedDomainsQueryVariables = Exact<{
  [key: string]: never;
}>;

export type ApiFairuSupportedDomainsQuery = {
  __typename: "Query";
  fairuSupportedDomains: Array<string>;
};

export type ApiFairuTenantQueryVariables = Exact<{ [key: string]: never }>;

export type ApiFairuTenantQuery = {
  __typename: "Query";
  fairuTenant: {
    __typename: "FairuTenant";
    id: string;
    name: string | null;
  } | null;
};

export type ApiFairuFileQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiFairuFileQuery = {
  __typename: "Query";
  fairuFile: {
    __typename: "FairuAsset";
    id: string;
    mime: string | null;
    size: number | null;
    name: string | null;
    url: string | null;
  } | null;
};

export type ApiFairuFileByPathQueryVariables = Exact<{
  path: Scalars["String"]["input"];
}>;

export type ApiFairuFileByPathQuery = {
  __typename: "Query";
  fairuFileByPath: {
    __typename: "FairuAsset";
    id: string;
    mime: string | null;
    size: number | null;
    name: string | null;
    url: string | null;
  } | null;
};

export type ApiFairuFileByFingerprintQueryVariables = Exact<{
  fingerprint: Scalars["String"]["input"];
}>;

export type ApiFairuFileByFingerprintQuery = {
  __typename: "Query";
  fairuFileByFingerprint: {
    __typename: "FairuAsset";
    id: string;
    mime: string | null;
    size: number | null;
    name: string | null;
    url: string | null;
  } | null;
};

export type ApiFairuSearchQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search: Scalars["String"]["input"];
  folders?: InputMaybe<Array<Scalars["ID"]["input"]> | Scalars["ID"]["input"]>;
  includeDescendants?: InputMaybe<Scalars["Boolean"]["input"]>;
  orderBy?: InputMaybe<Scalars["String"]["input"]>;
  orderDirection?: InputMaybe<FairuSortingDirection>;
}>;

export type ApiFairuSearchQuery = {
  __typename: "Query";
  fairuSearch: {
    __typename: "FairuAssetList";
    data: Array<{
      __typename: "FairuAsset";
      id: string;
      mime: string | null;
      size: number | null;
      name: string | null;
      url: string | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuFileCommentsQueryVariables = Exact<{
  file: Scalars["ID"]["input"];
}>;

export type ApiFairuFileCommentsQuery = {
  __typename: "Query";
  fairuFileComments: Array<{
    __typename: "FairuFileComment";
    id: string;
    file_id: string;
  }> | null;
};

export type ApiFairuMultipleFilesQueryVariables = Exact<{
  ids?: InputMaybe<Array<Scalars["ID"]["input"]> | Scalars["ID"]["input"]>;
}>;

export type ApiFairuMultipleFilesQuery = {
  __typename: "Query";
  fairuMultipleFiles: Array<{
    __typename: "FairuAsset";
    id: string;
    mime: string | null;
    size: number | null;
    name: string | null;
    url: string | null;
  } | null> | null;
};

export type ApiFairuFilesTotalSizeQueryVariables = Exact<{
  ids: Array<Scalars["ID"]["input"]> | Scalars["ID"]["input"];
}>;

export type ApiFairuFilesTotalSizeQuery = {
  __typename: "Query";
  fairuFilesTotalSize: number;
};

export type ApiFairuFilesQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  folder?: InputMaybe<Scalars["ID"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
  filter?: InputMaybe<FairuFolderFilter>;
}>;

export type ApiFairuFilesQuery = {
  __typename: "Query";
  fairuFiles: {
    __typename: "FairuAssetList";
    data: Array<{
      __typename: "FairuAsset";
      id: string;
      mime: string | null;
      size: number | null;
      name: string | null;
      url: string | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuFolderQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  folder?: InputMaybe<Scalars["ID"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
  globalSearch?: InputMaybe<Scalars["Boolean"]["input"]>;
  orderBy?: InputMaybe<Scalars["String"]["input"]>;
  orderDirection?: InputMaybe<FairuSortingDirection>;
  onlyFolder?: InputMaybe<Scalars["Boolean"]["input"]>;
}>;

export type ApiFairuFolderQuery = {
  __typename: "Query";
  fairuFolder: {
    __typename: "FairuFolderList";
    data: Array<
      { __typename: "FairuAsset" } | { __typename: "FairuFolder" }
    > | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuFolderByPathQueryVariables = Exact<{
  path: Scalars["String"]["input"];
}>;

export type ApiFairuFolderByPathQuery = {
  __typename: "Query";
  fairuFolderByPath: {
    __typename: "FairuFolder";
    id: string;
    name: string | null;
  } | null;
};

export type ApiFairuAllFilesFlatQueryVariables = Exact<{
  afterCursor?: InputMaybe<Scalars["String"]["input"]>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type ApiFairuAllFilesFlatQuery = {
  __typename: "Query";
  fairuAllFilesFlat: { __typename: "FairuAllFilesFlatResult" };
};

export type ApiFairuGalleryQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiFairuGalleryQuery = {
  __typename: "Query";
  fairuGallery: {
    __typename: "FairuGallery";
    id: string;
    name: string | null;
    items: Array<{
      __typename: "FairuAsset";
      id: string;
      mime: string | null;
      size: number | null;
      name: string | null;
      url: string | null;
    }> | null;
  } | null;
};

export type ApiFairuGalleriesQueryVariables = Exact<{
  tenants: Array<Scalars["ID"]["input"]> | Scalars["ID"]["input"];
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  from?: InputMaybe<Scalars["String"]["input"]>;
  until?: InputMaybe<Scalars["String"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
  orderBy?: InputMaybe<Scalars["String"]["input"]>;
  orderDirection?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type ApiFairuGalleriesQuery = {
  __typename: "Query";
  fairuGalleries: {
    __typename: "FairuGalleryList";
    data: Array<{
      __typename: "FairuGallery";
      id: string;
      name: string | null;
      items: Array<{
        __typename: "FairuAsset";
        id: string;
        mime: string | null;
        size: number | null;
        name: string | null;
        url: string | null;
      }> | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuCopyrightsQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type ApiFairuCopyrightsQuery = {
  __typename: "Query";
  fairuCopyrights: {
    __typename: "FairuCopyrightList";
    data: Array<{
      __typename: "FairuCopyright";
      id: string;
      name: string | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuCopyrightQueryVariables = Exact<{
  id?: InputMaybe<Scalars["ID"]["input"]>;
}>;

export type ApiFairuCopyrightQuery = {
  __typename: "Query";
  fairuCopyright: {
    __typename: "FairuCopyright";
    id: string;
    name: string | null;
  } | null;
};

export type ApiFairuTagsQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type ApiFairuTagsQuery = {
  __typename: "Query";
  fairuTags: {
    __typename: "FairuTagList";
    data: Array<{
      __typename: "FairuTag";
      id: string;
      name: string | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuLabelsQueryVariables = Exact<{ [key: string]: never }>;

export type ApiFairuLabelsQuery = {
  __typename: "Query";
  fairuLabels: Array<{
    __typename: "FairuLabel";
    id: string;
    name: string;
  }> | null;
};

export type ApiFairuTagQueryVariables = Exact<{
  id?: InputMaybe<Scalars["ID"]["input"]>;
}>;

export type ApiFairuTagQuery = {
  __typename: "Query";
  fairuTag: { __typename: "FairuTag"; id: string; name: string | null } | null;
};

export type ApiFairuBlueprintsQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type ApiFairuBlueprintsQuery = {
  __typename: "Query";
  fairuBlueprints: {
    __typename: "FairuBlueprintList";
    data: Array<{
      __typename: "FairuBlueprint";
      id: string;
      name: string;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuBlueprintQueryVariables = Exact<{
  id?: InputMaybe<Scalars["ID"]["input"]>;
  handle?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type ApiFairuBlueprintQuery = {
  __typename: "Query";
  fairuBlueprint: {
    __typename: "FairuBlueprint";
    id: string;
    name: string;
  } | null;
};

export type ApiFairuFieldsetsQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type ApiFairuFieldsetsQuery = {
  __typename: "Query";
  fairuFieldsets: {
    __typename: "FairuFieldsetList";
    data: Array<{
      __typename: "FairuFieldset";
      id: string;
      name: string;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuFieldsetQueryVariables = Exact<{
  id?: InputMaybe<Scalars["ID"]["input"]>;
  handle?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type ApiFairuFieldsetQuery = {
  __typename: "Query";
  fairuFieldset: {
    __typename: "FairuFieldset";
    id: string;
    name: string;
  } | null;
};

export type ApiFairuCatalogsQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
  includeFieldScoped?: InputMaybe<Scalars["Boolean"]["input"]>;
}>;

export type ApiFairuCatalogsQuery = {
  __typename: "Query";
  fairuCatalogs: {
    __typename: "FairuCatalogList";
    data: Array<{
      __typename: "FairuCatalog";
      id: string;
      name: string;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuCatalogQueryVariables = Exact<{
  id?: InputMaybe<Scalars["ID"]["input"]>;
  handle?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type ApiFairuCatalogQuery = {
  __typename: "Query";
  fairuCatalog: { __typename: "FairuCatalog"; id: string; name: string } | null;
};

export type ApiFairuFolderBlueprintsQueryVariables = Exact<{
  folder: Scalars["ID"]["input"];
}>;

export type ApiFairuFolderBlueprintsQuery = {
  __typename: "Query";
  fairuFolderBlueprints: Array<{ __typename: "FairuAssetBlueprint" }> | null;
};

export type ApiFairuFilesByMetadataQueryVariables = Exact<{
  filters?: InputMaybe<
    Array<FairuMetadataFilterInput> | FairuMetadataFilterInput
  >;
  folder?: InputMaybe<Scalars["ID"]["input"]>;
  folders?: InputMaybe<Array<Scalars["ID"]["input"]> | Scalars["ID"]["input"]>;
  includeDescendants?: InputMaybe<Scalars["Boolean"]["input"]>;
  onlyIncomplete?: InputMaybe<Scalars["Boolean"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  orderBy?: InputMaybe<Scalars["String"]["input"]>;
  orderDirection?: InputMaybe<FairuSortingDirection>;
}>;

export type ApiFairuFilesByMetadataQuery = {
  __typename: "Query";
  fairuFilesByMetadata: {
    __typename: "FairuAssetList";
    data: Array<{
      __typename: "FairuAsset";
      id: string;
      mime: string | null;
      size: number | null;
      name: string | null;
      url: string | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuMetadataFacetsQueryVariables = Exact<{
  filters?: InputMaybe<
    Array<FairuMetadataFilterInput> | FairuMetadataFilterInput
  >;
  folder?: InputMaybe<Scalars["ID"]["input"]>;
  folders?: InputMaybe<Array<Scalars["ID"]["input"]> | Scalars["ID"]["input"]>;
  includeDescendants?: InputMaybe<Scalars["Boolean"]["input"]>;
  onlyIncomplete?: InputMaybe<Scalars["Boolean"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type ApiFairuMetadataFacetsQuery = {
  __typename: "Query";
  fairuMetadataFacets: Array<{
    __typename: "FairuMetadataFacet";
    name: string;
  }> | null;
};

export type ApiFairuFilesByTagQueryVariables = Exact<{
  tagIds?: InputMaybe<Array<Scalars["ID"]["input"]> | Scalars["ID"]["input"]>;
  tagNames?: InputMaybe<
    Array<Scalars["String"]["input"]> | Scalars["String"]["input"]
  >;
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
  orderBy?: InputMaybe<Scalars["String"]["input"]>;
  orderDirection?: InputMaybe<FairuSortingDirection>;
}>;

export type ApiFairuFilesByTagQuery = {
  __typename: "Query";
  fairuFilesByTag: {
    __typename: "FairuAssetList";
    data: Array<{
      __typename: "FairuAsset";
      id: string;
      mime: string | null;
      size: number | null;
      name: string | null;
      url: string | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuLicensesQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type ApiFairuLicensesQuery = {
  __typename: "Query";
  fairuLicenses: {
    __typename: "FairuLicenseList";
    data: Array<{
      __typename: "FairuLicense";
      id: string;
      name: string | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuLicenseQueryVariables = Exact<{
  id?: InputMaybe<Scalars["ID"]["input"]>;
}>;

export type ApiFairuLicenseQuery = {
  __typename: "Query";
  fairuLicense: {
    __typename: "FairuLicense";
    id: string;
    name: string | null;
  } | null;
};

export type ApiFairuWorkflowsQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type ApiFairuWorkflowsQuery = {
  __typename: "Query";
  fairuWorkflows: {
    __typename: "FairuWorkflowList";
    data: Array<{
      __typename: "FairuWorkflow";
      id: string;
      name: string | null;
      status: FairuWorkflowStatus;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuWorkflowQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiFairuWorkflowQuery = {
  __typename: "Query";
  fairuWorkflow: {
    __typename: "FairuWorkflow";
    id: string;
    name: string | null;
    status: FairuWorkflowStatus;
  } | null;
};

export type ApiFairuUsersQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type ApiFairuUsersQuery = {
  __typename: "Query";
  fairuUsers: {
    __typename: "FairuUserList";
    data: Array<{
      __typename: "FairuUser";
      id: string;
      name: string | null;
      status: FairuUserStatus | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuUserQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiFairuUserQuery = {
  __typename: "Query";
  fairuUser: {
    __typename: "FairuUser";
    id: string;
    name: string | null;
    status: FairuUserStatus | null;
  } | null;
};

export type ApiFairuRolesQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type ApiFairuRolesQuery = {
  __typename: "Query";
  fairuRoles: {
    __typename: "FairuRoleList";
    data: Array<{
      __typename: "FairuRole";
      id: string;
      name: string | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuRoleQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiFairuRoleQuery = {
  __typename: "Query";
  fairuRole: {
    __typename: "FairuRole";
    id: string;
    name: string | null;
  } | null;
};

export type ApiFairuDisksQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type ApiFairuDisksQuery = {
  __typename: "Query";
  fairuDisks: {
    __typename: "FairuDiskList";
    data: Array<{
      __typename: "FairuDisk";
      id: string;
      name: string | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuDiskQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiFairuDiskQuery = {
  __typename: "Query";
  fairuDisk: {
    __typename: "FairuDisk";
    id: string;
    name: string | null;
  } | null;
};

export type ApiFairuDiskStatusQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiFairuDiskStatusQuery = {
  __typename: "Query";
  fairuDiskStatus: { __typename: "FairuDiskStatus"; id: string } | null;
};

export type ApiFairuBackupsQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type ApiFairuBackupsQuery = {
  __typename: "Query";
  fairuBackups: {
    __typename: "FairuBackupList";
    data: Array<{
      __typename: "FairuBackup";
      id: string;
      name: string | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuBackupQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiFairuBackupQuery = {
  __typename: "Query";
  fairuBackup: {
    __typename: "FairuBackup";
    id: string;
    name: string | null;
  } | null;
};

export type ApiFairuDmcasQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type ApiFairuDmcasQuery = {
  __typename: "Query";
  fairuDmcas: {
    __typename: "FairuDmcaList";
    data: Array<{
      __typename: "FairuDmca";
      id: string;
      name: string | null;
      status: FairuDmcaStatus | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuDmcaQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiFairuDmcaQuery = {
  __typename: "Query";
  fairuDmca: {
    __typename: "FairuDmca";
    id: string;
    name: string | null;
    status: FairuDmcaStatus | null;
  } | null;
};

export type ApiFairuRakuCredentialsQueryVariables = Exact<{
  [key: string]: never;
}>;

export type ApiFairuRakuCredentialsQuery = {
  __typename: "Query";
  fairuRakuCredentials: Array<{
    __typename: "FairuRakuCredential";
    id: string;
    name: string | null;
    expires_at: string | null;
  }>;
};

export type ApiFairuWebhooksQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type ApiFairuWebhooksQuery = {
  __typename: "Query";
  fairuWebhooks: {
    __typename: "FairuWebhookList";
    data: Array<{
      __typename: "FairuWebhook";
      id: string;
      name: string;
      url: string;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuWebhookQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiFairuWebhookQuery = {
  __typename: "Query";
  fairuWebhook: {
    __typename: "FairuWebhook";
    id: string;
    name: string;
    url: string;
  } | null;
};

export type ApiFairuSubTenantsQueryVariables = Exact<{ [key: string]: never }>;

export type ApiFairuSubTenantsQuery = {
  __typename: "Query";
  fairuSubTenants: Array<{
    __typename: "FairuTenant";
    id: string;
    name: string | null;
  }>;
};

export type ApiFairuVideoChannelsQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type ApiFairuVideoChannelsQuery = {
  __typename: "Query";
  fairuVideoChannels: {
    __typename: "FairuVideoChannelList";
    data: Array<{
      __typename: "FairuVideoChannel";
      id: string;
      name: string | null;
      kind: string | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuPublicRadioStationQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiFairuPublicRadioStationQuery = {
  __typename: "Query";
  fairuPublicRadioStation: {
    __typename: "FairuRadioStation";
    id: string;
    name: string;
    description: string | null;
    url: string;
    website: string | null;
    logo: string | null;
    cover: string | null;
    accent: string | null;
    publicDesign: {
      __typename: "FairuChannelPublicDesign";
      background: string | null;
      surface: string | null;
      accent: string | null;
      border: string | null;
      border_width: number | null;
      radius: number | null;
    } | null;
    radio: {
      __typename: "FairuVideoChannelRadio";
      id: string;
      channel_id: string;
      name: string;
      status: string;
      revision: number;
      program_revision: number;
      program_update: string | null;
      loop: boolean;
      shuffle: boolean;
      server_time_ms: string;
      stream_origin_ms: string | null;
      position_seconds: number;
      elapsed_seconds: number;
      duration_seconds: number;
      current_index: number | null;
      current_title: string | null;
      listener_count: number;
      listener_url: string;
      share_url: string;
      state_url: string;
      stream_url: string | null;
      expires_at: string | null;
      items: Array<{
        __typename: "FairuRadioTrack";
        episode_id: string | null;
        kind: string;
        title: string;
        artwork_url: string | null;
        offset_seconds: number;
        duration_seconds: number;
      }>;
    } | null;
  } | null;
};

export type ApiFairuPodcastImportQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiFairuPodcastImportQuery = {
  __typename: "Query";
  fairuPodcastImport: {
    __typename: "FairuPodcastImport";
    id: string;
    status: string;
    source_url: string | null;
    feed_url: string | null;
    channel_id: string | null;
    message: string | null;
    episodes_total: number | null;
    episodes_queued: number | null;
    episodes_skipped: number | null;
    episodes_failed: number | null;
    created_at: string | null;
    updated_at: string | null;
  } | null;
};

export type ApiFairuVideoChannelQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiFairuVideoChannelQuery = {
  __typename: "Query";
  fairuVideoChannel: {
    __typename: "FairuVideoChannel";
    id: string;
    name: string | null;
    slug: string | null;
    kind: string | null;
    description: string | null;
    playlist_enabled: boolean;
    playlist_shuffle: boolean;
    auto_sync: boolean;
    auto_import_files: boolean;
    radio_settings: any | null;
    ad_clips: any | null;
    episodes: Array<{
      __typename: "FairuVideoChannelEpisode";
      id: string;
      title: string | null;
      description: string | null;
      asset: {
        __typename: "FairuAsset";
        id: string;
        name: string | null;
        mime: string | null;
        url: string | null;
      } | null;
      cover_image: {
        __typename: "FairuAsset";
        id: string;
        url: string | null;
      } | null;
      advertising: {
        __typename: "FairuEpisodeAdvertising";
        vmap: string | null;
        preRoll: string | null;
        midRolls: Array<{
          __typename: "FairuEpisodeAdTag";
          at: number;
          tagUrl: string;
        }>;
        clips: Array<{
          __typename: "FairuResolvedAdClip";
          id: string;
          title: string;
          src: string;
          position: string;
          time: number;
          duration: number;
          skip_after: number | null;
          click_url: string | null;
        }> | null;
      } | null;
    }> | null;
  } | null;
};

export type ApiFairuVideoChannelRadiosQueryVariables = Exact<{
  channel: Scalars["ID"]["input"];
}>;

export type ApiFairuVideoChannelRadiosQuery = {
  __typename: "Query";
  fairuVideoChannelRadios: Array<{
    __typename: "FairuVideoChannelRadio";
    id: string;
    name: string;
    status: string;
    channel_id: string;
    revision: number;
    program_revision: number;
    program_update: string | null;
    loop: boolean;
    shuffle: boolean;
    server_time_ms: string;
    stream_origin_ms: string | null;
    position_seconds: number;
    elapsed_seconds: number;
    duration_seconds: number;
    current_index: number | null;
    current_title: string | null;
    listener_count: number;
    listener_url: string;
    share_url: string;
    state_url: string;
    stream_url: string | null;
    expires_at: string | null;
    items: Array<{
      __typename: "FairuRadioTrack";
      title: string;
      duration_seconds: number;
      episode_id: string | null;
      kind: string;
      artwork_url: string | null;
      offset_seconds: number;
    }>;
  }>;
};

export type ApiFairuVideoChannelRadioQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiFairuVideoChannelRadioQuery = {
  __typename: "Query";
  fairuVideoChannelRadio: {
    __typename: "FairuVideoChannelRadio";
    id: string;
    name: string;
    status: string;
    channel_id: string;
    revision: number;
    program_revision: number;
    program_update: string | null;
    loop: boolean;
    shuffle: boolean;
    server_time_ms: string;
    stream_origin_ms: string | null;
    position_seconds: number;
    elapsed_seconds: number;
    duration_seconds: number;
    current_index: number | null;
    current_title: string | null;
    listener_count: number;
    listener_url: string;
    share_url: string;
    state_url: string;
    stream_url: string | null;
    expires_at: string | null;
    items: Array<{
      __typename: "FairuRadioTrack";
      title: string;
      duration_seconds: number;
      episode_id: string | null;
      kind: string;
      artwork_url: string | null;
      offset_seconds: number;
    }>;
  } | null;
};

export type ApiFairuPublicVideoChannelRadioQueryVariables = Exact<{
  token: Scalars["String"]["input"];
}>;

export type ApiFairuPublicVideoChannelRadioQuery = {
  __typename: "Query";
  fairuPublicVideoChannelRadio: {
    __typename: "FairuVideoChannelRadio";
    id: string;
    name: string;
    status: string;
    channel_id: string;
    revision: number;
    program_revision: number;
    program_update: string | null;
    loop: boolean;
    shuffle: boolean;
    server_time_ms: string;
    stream_origin_ms: string | null;
    position_seconds: number;
    elapsed_seconds: number;
    duration_seconds: number;
    current_index: number | null;
    current_title: string | null;
    listener_count: number;
    listener_url: string;
    share_url: string;
    state_url: string;
    stream_url: string | null;
    expires_at: string | null;
    items: Array<{
      __typename: "FairuRadioTrack";
      title: string;
      duration_seconds: number;
      episode_id: string | null;
      kind: string;
      artwork_url: string | null;
      offset_seconds: number;
    }>;
  } | null;
};

export type ApiFairuVideoChannelBySlugQueryVariables = Exact<{
  slug: Scalars["String"]["input"];
}>;

export type ApiFairuVideoChannelBySlugQuery = {
  __typename: "Query";
  fairuVideoChannelBySlug: {
    __typename: "FairuVideoChannel";
    id: string;
    name: string | null;
    kind: string | null;
  } | null;
};

export type ApiFairuVideoChannelScheduleQueryVariables = Exact<{
  from?: InputMaybe<Scalars["DateTime"]["input"]>;
  to?: InputMaybe<Scalars["DateTime"]["input"]>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type ApiFairuVideoChannelScheduleQuery = {
  __typename: "Query";
  fairuVideoChannelSchedule: Array<{
    __typename: "FairuVideoChannelScheduleEntry";
    id: string;
    title: string;
  }>;
};

export type ApiFairuPublicVideoChannelQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type ApiFairuPublicVideoChannelQuery = {
  __typename: "Query";
  fairuPublicVideoChannel: {
    __typename: "FairuVideoChannel";
    id: string;
    name: string | null;
    slug: string | null;
    kind: string | null;
    description: string | null;
    cover_image: {
      __typename: "FairuAsset";
      id: string;
      url: string | null;
    } | null;
    episodes: Array<{
      __typename: "FairuVideoChannelEpisode";
      id: string;
      title: string | null;
      description: string | null;
      asset: {
        __typename: "FairuAsset";
        id: string;
        name: string | null;
        mime: string | null;
        url: string | null;
      } | null;
      cover_image: {
        __typename: "FairuAsset";
        id: string;
        url: string | null;
      } | null;
      advertising: {
        __typename: "FairuEpisodeAdvertising";
        vmap: string | null;
        preRoll: string | null;
        midRolls: Array<{
          __typename: "FairuEpisodeAdTag";
          at: number;
          tagUrl: string;
        }>;
        clips: Array<{
          __typename: "FairuResolvedAdClip";
          id: string;
          title: string;
          src: string;
          position: string;
          time: number;
          duration: number;
          skip_after: number | null;
          click_url: string | null;
        }> | null;
      } | null;
    }> | null;
  } | null;
};

export type ApiFairuPublicVideoChannelsQueryVariables = Exact<{
  tenant: Scalars["ID"]["input"];
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type ApiFairuPublicVideoChannelsQuery = {
  __typename: "Query";
  fairuPublicVideoChannels: {
    __typename: "FairuVideoChannelList";
    data: Array<{
      __typename: "FairuVideoChannel";
      id: string;
      name: string | null;
      kind: string | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      count: number | null;
      total: number | null;
      currentPage: number | null;
      lastPage: number | null;
      perPage: number | null;
      hasMorePages: boolean | null;
    } | null;
  } | null;
};

export type ApiFairuPublicVideoChannelBySlugQueryVariables = Exact<{
  tenant: Scalars["ID"]["input"];
  slug: Scalars["String"]["input"];
}>;

export type ApiFairuPublicVideoChannelBySlugQuery = {
  __typename: "Query";
  fairuPublicVideoChannelBySlug: {
    __typename: "FairuVideoChannel";
    id: string;
    name: string | null;
    kind: string | null;
  } | null;
};

export type Api_EntitiesQueryVariables = Exact<{
  representations: Array<Scalars["_Any"]["input"]> | Scalars["_Any"]["input"];
}>;

export type Api_EntitiesQuery = {
  __typename: "Query";
  _entities: Array<
    | { __typename: "FairuAsset" }
    | { __typename: "FairuBackup" }
    | { __typename: "FairuBlueprint" }
    | { __typename: "FairuCatalog" }
    | { __typename: "FairuCopyright" }
    | { __typename: "FairuDisk" }
    | { __typename: "FairuDiskStatus" }
    | { __typename: "FairuDmca" }
    | { __typename: "FairuFieldset" }
    | { __typename: "FairuFileComment" }
    | { __typename: "FairuFilePdfSignatureRequest" }
    | { __typename: "FairuFolder" }
    | { __typename: "FairuGallery" }
    | { __typename: "FairuLicense" }
    | { __typename: "FairuRole" }
    | { __typename: "FairuTag" }
    | { __typename: "FairuTenant" }
    | { __typename: "FairuUser" }
    | { __typename: "FairuVideoChannel" }
    | { __typename: "FairuWebhook" }
    | { __typename: "FairuWorkflow" }
    | null
  >;
};

export type Api_ServiceQueryVariables = Exact<{ [key: string]: never }>;

export type Api_ServiceQuery = {
  __typename: "Query";
  _service: { __typename: "_Service" };
};

export type AssetCoreFragment = {
  __typename: "FairuAsset";
  id: string;
  name: string | null;
  mime: string | null;
  alt: string | null;
  caption: string | null;
  description: string | null;
  copyright_text: string | null;
  url: string | null;
  width: number | null;
  height: number | null;
  original_width: number | null;
  original_height: number | null;
  blurhash: string | null;
  focal_point: string | null;
  blocked: boolean | null;
  has_error: boolean | null;
  size: number | null;
  versions: Array<FairuAssetVideoVersions> | null;
  created_at: string | null;
  updated_at: string | null;
};

export type AssetWithRelationsFragment = {
  __typename: "FairuAsset";
  id: string;
  name: string | null;
  mime: string | null;
  alt: string | null;
  caption: string | null;
  description: string | null;
  copyright_text: string | null;
  url: string | null;
  width: number | null;
  height: number | null;
  original_width: number | null;
  original_height: number | null;
  blurhash: string | null;
  focal_point: string | null;
  blocked: boolean | null;
  has_error: boolean | null;
  size: number | null;
  versions: Array<FairuAssetVideoVersions> | null;
  created_at: string | null;
  updated_at: string | null;
  copyrights: Array<{
    __typename: "FairuCopyright";
    id: string;
    name: string | null;
    email: string | null;
    website: string | null;
    active: boolean | null;
    blocked: boolean | null;
  }> | null;
  licenses: Array<{
    __typename: "FairuLicense";
    id: string;
    name: string | null;
    type: FairuLicenseType | null;
    start: string | null;
    end: string | null;
    active: boolean | null;
  }> | null;
};

export type FairuFileQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type FairuFileQuery = {
  __typename: "Query";
  fairuFile: {
    __typename: "FairuAsset";
    id: string;
    name: string | null;
    mime: string | null;
    alt: string | null;
    caption: string | null;
    description: string | null;
    copyright_text: string | null;
    url: string | null;
    width: number | null;
    height: number | null;
    original_width: number | null;
    original_height: number | null;
    blurhash: string | null;
    focal_point: string | null;
    blocked: boolean | null;
    has_error: boolean | null;
    size: number | null;
    versions: Array<FairuAssetVideoVersions> | null;
    created_at: string | null;
    updated_at: string | null;
    copyrights: Array<{
      __typename: "FairuCopyright";
      id: string;
      name: string | null;
      email: string | null;
      website: string | null;
      active: boolean | null;
      blocked: boolean | null;
    }> | null;
    licenses: Array<{
      __typename: "FairuLicense";
      id: string;
      name: string | null;
      type: FairuLicenseType | null;
      start: string | null;
      end: string | null;
      active: boolean | null;
    }> | null;
  } | null;
};

export type FairuFileByPathQueryVariables = Exact<{
  path: Scalars["String"]["input"];
}>;

export type FairuFileByPathQuery = {
  __typename: "Query";
  fairuFileByPath: {
    __typename: "FairuAsset";
    id: string;
    name: string | null;
    mime: string | null;
    alt: string | null;
    caption: string | null;
    description: string | null;
    copyright_text: string | null;
    url: string | null;
    width: number | null;
    height: number | null;
    original_width: number | null;
    original_height: number | null;
    blurhash: string | null;
    focal_point: string | null;
    blocked: boolean | null;
    has_error: boolean | null;
    size: number | null;
    versions: Array<FairuAssetVideoVersions> | null;
    created_at: string | null;
    updated_at: string | null;
    copyrights: Array<{
      __typename: "FairuCopyright";
      id: string;
      name: string | null;
      email: string | null;
      website: string | null;
      active: boolean | null;
      blocked: boolean | null;
    }> | null;
    licenses: Array<{
      __typename: "FairuLicense";
      id: string;
      name: string | null;
      type: FairuLicenseType | null;
      start: string | null;
      end: string | null;
      active: boolean | null;
    }> | null;
  } | null;
};

export type FairuFilesQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  folder?: InputMaybe<Scalars["ID"]["input"]>;
}>;

export type FairuFilesQuery = {
  __typename: "Query";
  fairuFiles: {
    __typename: "FairuAssetList";
    data: Array<{
      __typename: "FairuAsset";
      id: string;
      name: string | null;
      mime: string | null;
      alt: string | null;
      caption: string | null;
      description: string | null;
      copyright_text: string | null;
      url: string | null;
      width: number | null;
      height: number | null;
      original_width: number | null;
      original_height: number | null;
      blurhash: string | null;
      focal_point: string | null;
      blocked: boolean | null;
      has_error: boolean | null;
      size: number | null;
      versions: Array<FairuAssetVideoVersions> | null;
      created_at: string | null;
      updated_at: string | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      total: number | null;
      count: number | null;
      perPage: number | null;
      currentPage: number | null;
      lastPage: number | null;
      hasMorePages: boolean | null;
      firstItem: number | null;
      lastItem: number | null;
    } | null;
  } | null;
};

export type FairuMultipleFilesQueryVariables = Exact<{
  ids?: InputMaybe<Array<Scalars["ID"]["input"]> | Scalars["ID"]["input"]>;
}>;

export type FairuMultipleFilesQuery = {
  __typename: "Query";
  fairuMultipleFiles: Array<{
    __typename: "FairuAsset";
    id: string;
    name: string | null;
    mime: string | null;
    alt: string | null;
    caption: string | null;
    description: string | null;
    copyright_text: string | null;
    url: string | null;
    width: number | null;
    height: number | null;
    original_width: number | null;
    original_height: number | null;
    blurhash: string | null;
    focal_point: string | null;
    blocked: boolean | null;
    has_error: boolean | null;
    size: number | null;
    versions: Array<FairuAssetVideoVersions> | null;
    created_at: string | null;
    updated_at: string | null;
  } | null> | null;
};

export type FairuFilesTotalSizeQueryVariables = Exact<{
  ids: Array<Scalars["ID"]["input"]> | Scalars["ID"]["input"];
}>;

export type FairuFilesTotalSizeQuery = {
  __typename: "Query";
  fairuFilesTotalSize: number;
};

export type FairuSearchQueryVariables = Exact<{
  search: Scalars["String"]["input"];
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  orderBy?: InputMaybe<Scalars["String"]["input"]>;
  orderDirection?: InputMaybe<FairuSortingDirection>;
}>;

export type FairuSearchQuery = {
  __typename: "Query";
  fairuSearch: {
    __typename: "FairuAssetList";
    data: Array<{
      __typename: "FairuAsset";
      id: string;
      name: string | null;
      mime: string | null;
      alt: string | null;
      caption: string | null;
      description: string | null;
      copyright_text: string | null;
      url: string | null;
      width: number | null;
      height: number | null;
      original_width: number | null;
      original_height: number | null;
      blurhash: string | null;
      focal_point: string | null;
      blocked: boolean | null;
      has_error: boolean | null;
      size: number | null;
      versions: Array<FairuAssetVideoVersions> | null;
      created_at: string | null;
      updated_at: string | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      total: number | null;
      count: number | null;
      perPage: number | null;
      currentPage: number | null;
      lastPage: number | null;
      hasMorePages: boolean | null;
      firstItem: number | null;
      lastItem: number | null;
    } | null;
  } | null;
};

export type FairuAllFilesFlatQueryVariables = Exact<{
  afterCursor?: InputMaybe<Scalars["String"]["input"]>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type FairuAllFilesFlatQuery = {
  __typename: "Query";
  fairuAllFilesFlat: {
    __typename: "FairuAllFilesFlatResult";
    nextCursor: string | null;
    hasMore: boolean;
    entries: Array<{
      __typename: "FairuFlatEntry";
      id: string;
      name: string;
      path: string;
      size: number;
      mime: string | null;
      isFolder: boolean;
      updatedAt: string | null;
    }>;
  };
};

export type CopyrightCoreFragment = {
  __typename: "FairuCopyright";
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  website: string | null;
  active: boolean | null;
  blocked: boolean | null;
  created_at: string | null;
  updated_at: string | null;
};

export type FairuCopyrightsQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type FairuCopyrightsQuery = {
  __typename: "Query";
  fairuCopyrights: {
    __typename: "FairuCopyrightList";
    data: Array<{
      __typename: "FairuCopyright";
      id: string;
      name: string | null;
      email: string | null;
      phone: string | null;
      website: string | null;
      active: boolean | null;
      blocked: boolean | null;
      created_at: string | null;
      updated_at: string | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      total: number | null;
      count: number | null;
      perPage: number | null;
      currentPage: number | null;
      lastPage: number | null;
      hasMorePages: boolean | null;
      firstItem: number | null;
      lastItem: number | null;
    } | null;
  } | null;
};

export type FairuCopyrightQueryVariables = Exact<{
  id?: InputMaybe<Scalars["ID"]["input"]>;
}>;

export type FairuCopyrightQuery = {
  __typename: "Query";
  fairuCopyright: {
    __typename: "FairuCopyright";
    id: string;
    name: string | null;
    email: string | null;
    phone: string | null;
    website: string | null;
    active: boolean | null;
    blocked: boolean | null;
    created_at: string | null;
    updated_at: string | null;
  } | null;
};

export type DiskCoreFragment = {
  __typename: "FairuDisk";
  id: string;
  name: string | null;
  type: FairuDiskType | null;
  path: string | null;
  pattern: string | null;
  delete_at_origin: boolean | null;
  healthy: boolean | null;
  syncing: boolean | null;
  active: boolean | null;
  created_at: string | null;
  updated_at: string | null;
};

export type DiskWithCredentialsFragment = {
  __typename: "FairuDisk";
  id: string;
  name: string | null;
  type: FairuDiskType | null;
  path: string | null;
  pattern: string | null;
  delete_at_origin: boolean | null;
  healthy: boolean | null;
  syncing: boolean | null;
  active: boolean | null;
  created_at: string | null;
  updated_at: string | null;
  folder: { __typename: "FairuFolder"; id: string; name: string | null } | null;
  credentials:
    | {
        __typename: "FairuDiskFTPCredentials";
        ftp_host: string | null;
        ftp_port: number | null;
        ftp_username: string | null;
      }
    | {
        __typename: "FairuDiskS3Credentials";
        key: string | null;
        region: string | null;
        bucket: string | null;
        endpoint: string | null;
        url: string | null;
      }
    | null;
};

export type FairuDisksQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type FairuDisksQuery = {
  __typename: "Query";
  fairuDisks: {
    __typename: "FairuDiskList";
    data: Array<{
      __typename: "FairuDisk";
      id: string;
      name: string | null;
      type: FairuDiskType | null;
      path: string | null;
      pattern: string | null;
      delete_at_origin: boolean | null;
      healthy: boolean | null;
      syncing: boolean | null;
      active: boolean | null;
      created_at: string | null;
      updated_at: string | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      total: number | null;
      count: number | null;
      perPage: number | null;
      currentPage: number | null;
      lastPage: number | null;
      hasMorePages: boolean | null;
      firstItem: number | null;
      lastItem: number | null;
    } | null;
  } | null;
};

export type FairuDiskQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type FairuDiskQuery = {
  __typename: "Query";
  fairuDisk: {
    __typename: "FairuDisk";
    id: string;
    name: string | null;
    type: FairuDiskType | null;
    path: string | null;
    pattern: string | null;
    delete_at_origin: boolean | null;
    healthy: boolean | null;
    syncing: boolean | null;
    active: boolean | null;
    created_at: string | null;
    updated_at: string | null;
    folder: {
      __typename: "FairuFolder";
      id: string;
      name: string | null;
    } | null;
    credentials:
      | {
          __typename: "FairuDiskFTPCredentials";
          ftp_host: string | null;
          ftp_port: number | null;
          ftp_username: string | null;
        }
      | {
          __typename: "FairuDiskS3Credentials";
          key: string | null;
          region: string | null;
          bucket: string | null;
          endpoint: string | null;
          url: string | null;
        }
      | null;
  } | null;
};

export type FairuDiskStatusQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type FairuDiskStatusQuery = {
  __typename: "Query";
  fairuDiskStatus: {
    __typename: "FairuDiskStatus";
    id: string;
    syncing: boolean | null;
    open: number | null;
    pending: number | null;
    synced: number | null;
    failed: number | null;
  } | null;
};

export type DmcaCoreFragment = {
  __typename: "FairuDmca";
  id: string;
  name: string | null;
  email: string | null;
  reply: string | null;
  reply_send: boolean | null;
  status: FairuDmcaStatus | null;
};

export type DmcaWithFileFragment = {
  __typename: "FairuDmca";
  id: string;
  name: string | null;
  email: string | null;
  reply: string | null;
  reply_send: boolean | null;
  status: FairuDmcaStatus | null;
  file: {
    __typename: "FairuAsset";
    id: string;
    name: string | null;
    url: string | null;
  } | null;
};

export type FairuDmcasQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type FairuDmcasQuery = {
  __typename: "Query";
  fairuDmcas: {
    __typename: "FairuDmcaList";
    data: Array<{
      __typename: "FairuDmca";
      id: string;
      name: string | null;
      email: string | null;
      reply: string | null;
      reply_send: boolean | null;
      status: FairuDmcaStatus | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      total: number | null;
      count: number | null;
      perPage: number | null;
      currentPage: number | null;
      lastPage: number | null;
      hasMorePages: boolean | null;
      firstItem: number | null;
      lastItem: number | null;
    } | null;
  } | null;
};

export type FairuDmcaQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type FairuDmcaQuery = {
  __typename: "Query";
  fairuDmca: {
    __typename: "FairuDmca";
    id: string;
    name: string | null;
    email: string | null;
    reply: string | null;
    reply_send: boolean | null;
    status: FairuDmcaStatus | null;
    file: {
      __typename: "FairuAsset";
      id: string;
      name: string | null;
      url: string | null;
    } | null;
  } | null;
};

export type FolderCoreFragment = {
  __typename: "FairuFolder";
  id: string;
  name: string | null;
  auto_assign_copyright: boolean | null;
  createdAt: string | null;
  updatedAt: string | null;
};

export type FolderWithCopyrightsFragment = {
  __typename: "FairuFolder";
  id: string;
  name: string | null;
  auto_assign_copyright: boolean | null;
  createdAt: string | null;
  updatedAt: string | null;
  copyrights: Array<{
    __typename: "FairuCopyright";
    id: string;
    name: string | null;
    email: string | null;
    active: boolean | null;
  } | null> | null;
};

export type FairuFolderQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  folder?: InputMaybe<Scalars["ID"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
  globalSearch?: InputMaybe<Scalars["Boolean"]["input"]>;
  orderBy?: InputMaybe<Scalars["String"]["input"]>;
  orderDirection?: InputMaybe<FairuSortingDirection>;
  onlyFolder?: InputMaybe<Scalars["Boolean"]["input"]>;
}>;

export type FairuFolderQuery = {
  __typename: "Query";
  fairuFolder: {
    __typename: "FairuFolderList";
    data: Array<
      | {
          __typename: "FairuAsset";
          id: string;
          name: string | null;
          mime: string | null;
          alt: string | null;
          url: string | null;
          width: number | null;
          height: number | null;
          blurhash: string | null;
          focal_point: string | null;
          blocked: boolean | null;
          has_error: boolean | null;
          assetCreatedAt: string | null;
          assetUpdatedAt: string | null;
        }
      | {
          __typename: "FairuFolder";
          id: string;
          name: string | null;
          auto_assign_copyright: boolean | null;
          folderCreatedAt: string | null;
          folderUpdatedAt: string | null;
        }
    > | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      total: number | null;
      count: number | null;
      perPage: number | null;
      currentPage: number | null;
      lastPage: number | null;
      hasMorePages: boolean | null;
      firstItem: number | null;
      lastItem: number | null;
    } | null;
  } | null;
};

export type FairuFolderByPathQueryVariables = Exact<{
  path: Scalars["String"]["input"];
}>;

export type FairuFolderByPathQuery = {
  __typename: "Query";
  fairuFolderByPath: {
    __typename: "FairuFolder";
    id: string;
    name: string | null;
    auto_assign_copyright: boolean | null;
    createdAt: string | null;
    updatedAt: string | null;
    content: {
      __typename: "FairuFolderList";
      data: Array<
        | {
            __typename: "FairuAsset";
            id: string;
            name: string | null;
            mime: string | null;
            url: string | null;
            width: number | null;
            height: number | null;
            blurhash: string | null;
          }
        | { __typename: "FairuFolder"; id: string; name: string | null }
      > | null;
      paginatorInfo: {
        __typename: "DefaultPaginator";
        total: number | null;
        hasMorePages: boolean | null;
      } | null;
    } | null;
    copyrights: Array<{
      __typename: "FairuCopyright";
      id: string;
      name: string | null;
      email: string | null;
      active: boolean | null;
    } | null> | null;
  } | null;
};

export type FairuFolderAllAssetsQueryVariables = Exact<{
  path: Scalars["String"]["input"];
  limit?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type FairuFolderAllAssetsQuery = {
  __typename: "Query";
  fairuFolderByPath: {
    __typename: "FairuFolder";
    allAssets: Array<{
      __typename: "FairuAsset";
      id: string;
      name: string | null;
      mime: string | null;
      url: string | null;
    }> | null;
  } | null;
};

export type GalleryCoreFragment = {
  __typename: "FairuGallery";
  id: string;
  name: string | null;
  description: string | null;
  date: string | null;
  location: string | null;
  sorting_direction: string | null;
  sorting_field: string | null;
  copyright_text: string | null;
  active: boolean | null;
  exclude_from_list: boolean | null;
};

export type GalleryWithItemsFragment = {
  __typename: "FairuGallery";
  id: string;
  name: string | null;
  description: string | null;
  date: string | null;
  location: string | null;
  sorting_direction: string | null;
  sorting_field: string | null;
  copyright_text: string | null;
  active: boolean | null;
  exclude_from_list: boolean | null;
  items: Array<{
    __typename: "FairuAsset";
    id: string;
    name: string | null;
    mime: string | null;
    url: string | null;
    width: number | null;
    height: number | null;
    blurhash: string | null;
    focal_point: string | null;
  }> | null;
  cover_image: {
    __typename: "FairuAsset";
    id: string;
    name: string | null;
    url: string | null;
    width: number | null;
    height: number | null;
    blurhash: string | null;
  } | null;
  copyrights: Array<{
    __typename: "FairuCopyright";
    id: string;
    name: string | null;
    email: string | null;
    website: string | null;
  }> | null;
};

export type FairuGalleryQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type FairuGalleryQuery = {
  __typename: "Query";
  fairuGallery: {
    __typename: "FairuGallery";
    id: string;
    name: string | null;
    description: string | null;
    date: string | null;
    location: string | null;
    sorting_direction: string | null;
    sorting_field: string | null;
    copyright_text: string | null;
    active: boolean | null;
    exclude_from_list: boolean | null;
    items: Array<{
      __typename: "FairuAsset";
      id: string;
      name: string | null;
      mime: string | null;
      url: string | null;
      width: number | null;
      height: number | null;
      blurhash: string | null;
      focal_point: string | null;
    }> | null;
    cover_image: {
      __typename: "FairuAsset";
      id: string;
      name: string | null;
      url: string | null;
      width: number | null;
      height: number | null;
      blurhash: string | null;
    } | null;
    copyrights: Array<{
      __typename: "FairuCopyright";
      id: string;
      name: string | null;
      email: string | null;
      website: string | null;
    }> | null;
  } | null;
};

export type FairuGalleriesQueryVariables = Exact<{
  tenants: Array<Scalars["ID"]["input"]> | Scalars["ID"]["input"];
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  from?: InputMaybe<Scalars["String"]["input"]>;
  until?: InputMaybe<Scalars["String"]["input"]>;
  search?: InputMaybe<Scalars["String"]["input"]>;
  orderBy?: InputMaybe<Scalars["String"]["input"]>;
  orderDirection?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type FairuGalleriesQuery = {
  __typename: "Query";
  fairuGalleries: {
    __typename: "FairuGalleryList";
    data: Array<{
      __typename: "FairuGallery";
      id: string;
      name: string | null;
      description: string | null;
      date: string | null;
      location: string | null;
      sorting_direction: string | null;
      sorting_field: string | null;
      copyright_text: string | null;
      active: boolean | null;
      exclude_from_list: boolean | null;
      cover_image: {
        __typename: "FairuAsset";
        id: string;
        url: string | null;
        width: number | null;
        height: number | null;
        blurhash: string | null;
      } | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      total: number | null;
      count: number | null;
      perPage: number | null;
      currentPage: number | null;
      lastPage: number | null;
      hasMorePages: boolean | null;
      firstItem: number | null;
      lastItem: number | null;
    } | null;
  } | null;
};

export type FairuGalleryItemsPaginatedQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
  orderBy?: InputMaybe<Scalars["String"]["input"]>;
  orderDirection?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type FairuGalleryItemsPaginatedQuery = {
  __typename: "Query";
  fairuGallery: {
    __typename: "FairuGallery";
    id: string;
    name: string | null;
    itemsPaginated: {
      __typename: "FairuGalleryItemList";
      data: Array<{
        __typename: "FairuAsset";
        id: string;
        name: string | null;
        mime: string | null;
        url: string | null;
        width: number | null;
        height: number | null;
        blurhash: string | null;
        focal_point: string | null;
        alt: string | null;
        caption: string | null;
      }> | null;
      paginatorInfo: {
        __typename: "DefaultPaginator";
        total: number | null;
        count: number | null;
        perPage: number | null;
        currentPage: number | null;
        lastPage: number | null;
        hasMorePages: boolean | null;
        firstItem: number | null;
        lastItem: number | null;
      } | null;
    } | null;
  } | null;
};

export type LicenseCoreFragment = {
  __typename: "FairuLicense";
  id: string;
  name: string | null;
  type: FairuLicenseType | null;
  interval: number | null;
  default: boolean | null;
  active: boolean | null;
  start: string | null;
  end: string | null;
  days: number | null;
  replace_license: boolean | null;
  replace_date: string | null;
  created_at: string | null;
  updated_at: string | null;
};

export type LicenseWithRelationsFragment = {
  __typename: "FairuLicense";
  id: string;
  name: string | null;
  type: FairuLicenseType | null;
  interval: number | null;
  default: boolean | null;
  active: boolean | null;
  start: string | null;
  end: string | null;
  days: number | null;
  replace_license: boolean | null;
  replace_date: string | null;
  created_at: string | null;
  updated_at: string | null;
  copyright: {
    __typename: "FairuCopyright";
    id: string;
    name: string | null;
    email: string | null;
  } | null;
  replace_license_entry: {
    __typename: "FairuLicense";
    id: string;
    name: string | null;
  } | null;
  replaced_by_license_entry: {
    __typename: "FairuLicense";
    id: string;
    name: string | null;
  } | null;
};

export type FairuLicensesQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type FairuLicensesQuery = {
  __typename: "Query";
  fairuLicenses: {
    __typename: "FairuLicenseList";
    data: Array<{
      __typename: "FairuLicense";
      id: string;
      name: string | null;
      type: FairuLicenseType | null;
      interval: number | null;
      default: boolean | null;
      active: boolean | null;
      start: string | null;
      end: string | null;
      days: number | null;
      replace_license: boolean | null;
      replace_date: string | null;
      created_at: string | null;
      updated_at: string | null;
      copyright: {
        __typename: "FairuCopyright";
        id: string;
        name: string | null;
        email: string | null;
      } | null;
      replace_license_entry: {
        __typename: "FairuLicense";
        id: string;
        name: string | null;
      } | null;
      replaced_by_license_entry: {
        __typename: "FairuLicense";
        id: string;
        name: string | null;
      } | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      total: number | null;
      count: number | null;
      perPage: number | null;
      currentPage: number | null;
      lastPage: number | null;
      hasMorePages: boolean | null;
      firstItem: number | null;
      lastItem: number | null;
    } | null;
  } | null;
};

export type FairuLicenseQueryVariables = Exact<{
  id?: InputMaybe<Scalars["ID"]["input"]>;
}>;

export type FairuLicenseQuery = {
  __typename: "Query";
  fairuLicense: {
    __typename: "FairuLicense";
    id: string;
    name: string | null;
    type: FairuLicenseType | null;
    interval: number | null;
    default: boolean | null;
    active: boolean | null;
    start: string | null;
    end: string | null;
    days: number | null;
    replace_license: boolean | null;
    replace_date: string | null;
    created_at: string | null;
    updated_at: string | null;
    copyright: {
      __typename: "FairuCopyright";
      id: string;
      name: string | null;
      email: string | null;
    } | null;
    replace_license_entry: {
      __typename: "FairuLicense";
      id: string;
      name: string | null;
    } | null;
    replaced_by_license_entry: {
      __typename: "FairuLicense";
      id: string;
      name: string | null;
    } | null;
  } | null;
};

export type RakuCredentialCoreFragment = {
  __typename: "FairuRakuCredential";
  id: string;
  name: string | null;
  access_key_id: string;
  bucket: string | null;
  permissions: Array<string>;
  active: boolean;
  last_used_at: string | null;
  expires_at: string | null;
  created_at: string;
};

export type FairuRakuCredentialsQueryVariables = Exact<{
  [key: string]: never;
}>;

export type FairuRakuCredentialsQuery = {
  __typename: "Query";
  fairuRakuCredentials: Array<{
    __typename: "FairuRakuCredential";
    id: string;
    name: string | null;
    access_key_id: string;
    bucket: string | null;
    permissions: Array<string>;
    active: boolean;
    last_used_at: string | null;
    expires_at: string | null;
    created_at: string;
  }>;
};

export type RoleCoreFragment = {
  __typename: "FairuRole";
  id: string;
  name: string | null;
  permissions: Array<string> | null;
  created_at: string | null;
  updated_at: string | null;
};

export type FairuRolesQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type FairuRolesQuery = {
  __typename: "Query";
  fairuRoles: {
    __typename: "FairuRoleList";
    data: Array<{
      __typename: "FairuRole";
      id: string;
      name: string | null;
      permissions: Array<string> | null;
      created_at: string | null;
      updated_at: string | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      total: number | null;
      count: number | null;
      perPage: number | null;
      currentPage: number | null;
      lastPage: number | null;
      hasMorePages: boolean | null;
      firstItem: number | null;
      lastItem: number | null;
    } | null;
  } | null;
};

export type FairuRoleQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type FairuRoleQuery = {
  __typename: "Query";
  fairuRole: {
    __typename: "FairuRole";
    id: string;
    name: string | null;
    permissions: Array<string> | null;
    created_at: string | null;
    updated_at: string | null;
  } | null;
};

export type TenantCoreFragment = {
  __typename: "FairuTenant";
  id: string;
  name: string | null;
  use_ai: boolean | null;
  use_ai_onupload: boolean | null;
  ai_language: string | null;
  force_file_alt: boolean | null;
  force_file_description: boolean | null;
  force_file_caption: boolean | null;
  force_filce_copyright: boolean | null;
  force_file_policy: boolean | null;
  block_files_with_error: boolean | null;
  force_license: boolean | null;
  custom_domain: string | null;
  custom_domain_verified: boolean | null;
  custom_domain_status: FairuCustomDomainStatus | null;
  created_at: string | null;
  updated_at: string | null;
  trial_ends_at: string | null;
};

export type TenantWithAvatarFragment = {
  __typename: "FairuTenant";
  id: string;
  name: string | null;
  use_ai: boolean | null;
  use_ai_onupload: boolean | null;
  ai_language: string | null;
  force_file_alt: boolean | null;
  force_file_description: boolean | null;
  force_file_caption: boolean | null;
  force_filce_copyright: boolean | null;
  force_file_policy: boolean | null;
  block_files_with_error: boolean | null;
  force_license: boolean | null;
  custom_domain: string | null;
  custom_domain_verified: boolean | null;
  custom_domain_status: FairuCustomDomainStatus | null;
  created_at: string | null;
  updated_at: string | null;
  trial_ends_at: string | null;
  avatar: {
    __typename: "FairuAsset";
    id: string;
    url: string | null;
    width: number | null;
    height: number | null;
  } | null;
};

export type FairuTenantQueryVariables = Exact<{ [key: string]: never }>;

export type FairuTenantQuery = {
  __typename: "Query";
  fairuTenant: {
    __typename: "FairuTenant";
    id: string;
    name: string | null;
    use_ai: boolean | null;
    use_ai_onupload: boolean | null;
    ai_language: string | null;
    force_file_alt: boolean | null;
    force_file_description: boolean | null;
    force_file_caption: boolean | null;
    force_filce_copyright: boolean | null;
    force_file_policy: boolean | null;
    block_files_with_error: boolean | null;
    force_license: boolean | null;
    custom_domain: string | null;
    custom_domain_verified: boolean | null;
    custom_domain_status: FairuCustomDomainStatus | null;
    created_at: string | null;
    updated_at: string | null;
    trial_ends_at: string | null;
    avatar: {
      __typename: "FairuAsset";
      id: string;
      url: string | null;
      width: number | null;
      height: number | null;
    } | null;
  } | null;
};

export type FairuHealthCheckQueryVariables = Exact<{ [key: string]: never }>;

export type FairuHealthCheckQuery = {
  __typename: "Query";
  fairuHealthCheck: {
    __typename: "FairuHealthStatus";
    version: string | null;
    healthy: boolean | null;
  } | null;
};

export type FairuSupportedDomainsQueryVariables = Exact<{
  [key: string]: never;
}>;

export type FairuSupportedDomainsQuery = {
  __typename: "Query";
  fairuSupportedDomains: Array<string>;
};

export type UserCoreFragment = {
  __typename: "FairuUser";
  id: string;
  name: string | null;
  email: string | null;
  status: FairuUserStatus | null;
  owner: boolean | null;
};

export type FairuUsersQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type FairuUsersQuery = {
  __typename: "Query";
  fairuUsers: {
    __typename: "FairuUserList";
    data: Array<{
      __typename: "FairuUser";
      id: string;
      name: string | null;
      email: string | null;
      status: FairuUserStatus | null;
      owner: boolean | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      total: number | null;
      count: number | null;
      perPage: number | null;
      currentPage: number | null;
      lastPage: number | null;
      hasMorePages: boolean | null;
      firstItem: number | null;
      lastItem: number | null;
    } | null;
  } | null;
};

export type FairuUserQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type FairuUserQuery = {
  __typename: "Query";
  fairuUser: {
    __typename: "FairuUser";
    id: string;
    name: string | null;
    email: string | null;
    status: FairuUserStatus | null;
    owner: boolean | null;
  } | null;
};

export type WorkflowCoreFragment = {
  __typename: "FairuWorkflow";
  id: string;
  name: string | null;
  type: FairuWorkflowType;
  active: boolean | null;
  status: FairuWorkflowStatus;
  has_error: boolean | null;
  last_at: string | null;
  created_at: string | null;
  updated_at: string | null;
};

export type FairuWorkflowsQueryVariables = Exact<{
  page?: InputMaybe<Scalars["Int"]["input"]>;
  perPage?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type FairuWorkflowsQuery = {
  __typename: "Query";
  fairuWorkflows: {
    __typename: "FairuWorkflowList";
    data: Array<{
      __typename: "FairuWorkflow";
      id: string;
      name: string | null;
      type: FairuWorkflowType;
      active: boolean | null;
      status: FairuWorkflowStatus;
      has_error: boolean | null;
      last_at: string | null;
      created_at: string | null;
      updated_at: string | null;
    }> | null;
    paginatorInfo: {
      __typename: "DefaultPaginator";
      total: number | null;
      count: number | null;
      perPage: number | null;
      currentPage: number | null;
      lastPage: number | null;
      hasMorePages: boolean | null;
      firstItem: number | null;
      lastItem: number | null;
    } | null;
  } | null;
};

export type FairuWorkflowQueryVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type FairuWorkflowQuery = {
  __typename: "Query";
  fairuWorkflow: {
    __typename: "FairuWorkflow";
    id: string;
    name: string | null;
    type: FairuWorkflowType;
    active: boolean | null;
    status: FairuWorkflowStatus;
    has_error: boolean | null;
    last_at: string | null;
    created_at: string | null;
    updated_at: string | null;
  } | null;
};

export const AssetCoreFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssetCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuAsset" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "mime" } },
          { kind: "Field", name: { kind: "Name", value: "alt" } },
          { kind: "Field", name: { kind: "Name", value: "caption" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "copyright_text" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "width" } },
          { kind: "Field", name: { kind: "Name", value: "height" } },
          { kind: "Field", name: { kind: "Name", value: "original_width" } },
          { kind: "Field", name: { kind: "Name", value: "original_height" } },
          { kind: "Field", name: { kind: "Name", value: "blurhash" } },
          { kind: "Field", name: { kind: "Name", value: "focal_point" } },
          { kind: "Field", name: { kind: "Name", value: "blocked" } },
          { kind: "Field", name: { kind: "Name", value: "has_error" } },
          { kind: "Field", name: { kind: "Name", value: "size" } },
          { kind: "Field", name: { kind: "Name", value: "versions" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AssetCoreFragment, unknown>;
export const AssetWithRelationsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssetWithRelations" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuAsset" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "AssetCore" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "copyrights" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "website" } },
                { kind: "Field", name: { kind: "Name", value: "active" } },
                { kind: "Field", name: { kind: "Name", value: "blocked" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "licenses" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "start" } },
                { kind: "Field", name: { kind: "Name", value: "end" } },
                { kind: "Field", name: { kind: "Name", value: "active" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssetCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuAsset" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "mime" } },
          { kind: "Field", name: { kind: "Name", value: "alt" } },
          { kind: "Field", name: { kind: "Name", value: "caption" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "copyright_text" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "width" } },
          { kind: "Field", name: { kind: "Name", value: "height" } },
          { kind: "Field", name: { kind: "Name", value: "original_width" } },
          { kind: "Field", name: { kind: "Name", value: "original_height" } },
          { kind: "Field", name: { kind: "Name", value: "blurhash" } },
          { kind: "Field", name: { kind: "Name", value: "focal_point" } },
          { kind: "Field", name: { kind: "Name", value: "blocked" } },
          { kind: "Field", name: { kind: "Name", value: "has_error" } },
          { kind: "Field", name: { kind: "Name", value: "size" } },
          { kind: "Field", name: { kind: "Name", value: "versions" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AssetWithRelationsFragment, unknown>;
export const CopyrightCoreFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "CopyrightCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuCopyright" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "email" } },
          { kind: "Field", name: { kind: "Name", value: "phone" } },
          { kind: "Field", name: { kind: "Name", value: "website" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "blocked" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CopyrightCoreFragment, unknown>;
export const DiskCoreFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DiskCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuDisk" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "path" } },
          { kind: "Field", name: { kind: "Name", value: "pattern" } },
          { kind: "Field", name: { kind: "Name", value: "delete_at_origin" } },
          { kind: "Field", name: { kind: "Name", value: "healthy" } },
          { kind: "Field", name: { kind: "Name", value: "syncing" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DiskCoreFragment, unknown>;
export const DiskWithCredentialsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DiskWithCredentials" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuDisk" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "FragmentSpread", name: { kind: "Name", value: "DiskCore" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "folder" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "credentials" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "InlineFragment",
                  typeCondition: {
                    kind: "NamedType",
                    name: { kind: "Name", value: "FairuDiskFTPCredentials" },
                  },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "ftp_host" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "ftp_port" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "ftp_username" },
                      },
                    ],
                  },
                },
                {
                  kind: "InlineFragment",
                  typeCondition: {
                    kind: "NamedType",
                    name: { kind: "Name", value: "FairuDiskS3Credentials" },
                  },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "key" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "region" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "bucket" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "endpoint" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "url" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DiskCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuDisk" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "path" } },
          { kind: "Field", name: { kind: "Name", value: "pattern" } },
          { kind: "Field", name: { kind: "Name", value: "delete_at_origin" } },
          { kind: "Field", name: { kind: "Name", value: "healthy" } },
          { kind: "Field", name: { kind: "Name", value: "syncing" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DiskWithCredentialsFragment, unknown>;
export const DmcaCoreFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DmcaCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuDmca" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "email" } },
          { kind: "Field", name: { kind: "Name", value: "reply" } },
          { kind: "Field", name: { kind: "Name", value: "reply_send" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DmcaCoreFragment, unknown>;
export const DmcaWithFileFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DmcaWithFile" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuDmca" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "FragmentSpread", name: { kind: "Name", value: "DmcaCore" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "file" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DmcaCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuDmca" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "email" } },
          { kind: "Field", name: { kind: "Name", value: "reply" } },
          { kind: "Field", name: { kind: "Name", value: "reply_send" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DmcaWithFileFragment, unknown>;
export const FolderCoreFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FolderCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuFolder" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "auto_assign_copyright" },
          },
          {
            kind: "Field",
            alias: { kind: "Name", value: "createdAt" },
            name: { kind: "Name", value: "created_at" },
          },
          {
            kind: "Field",
            alias: { kind: "Name", value: "updatedAt" },
            name: { kind: "Name", value: "updated_at" },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FolderCoreFragment, unknown>;
export const FolderWithCopyrightsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FolderWithCopyrights" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuFolder" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "FolderCore" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "copyrights" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "active" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FolderCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuFolder" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "auto_assign_copyright" },
          },
          {
            kind: "Field",
            alias: { kind: "Name", value: "createdAt" },
            name: { kind: "Name", value: "created_at" },
          },
          {
            kind: "Field",
            alias: { kind: "Name", value: "updatedAt" },
            name: { kind: "Name", value: "updated_at" },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FolderWithCopyrightsFragment, unknown>;
export const GalleryCoreFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "GalleryCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuGallery" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "date" } },
          { kind: "Field", name: { kind: "Name", value: "location" } },
          { kind: "Field", name: { kind: "Name", value: "sorting_direction" } },
          { kind: "Field", name: { kind: "Name", value: "sorting_field" } },
          { kind: "Field", name: { kind: "Name", value: "copyright_text" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "exclude_from_list" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GalleryCoreFragment, unknown>;
export const GalleryWithItemsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "GalleryWithItems" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuGallery" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "GalleryCore" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "items" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "mime" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "width" } },
                { kind: "Field", name: { kind: "Name", value: "height" } },
                { kind: "Field", name: { kind: "Name", value: "blurhash" } },
                { kind: "Field", name: { kind: "Name", value: "focal_point" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "cover_image" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "width" } },
                { kind: "Field", name: { kind: "Name", value: "height" } },
                { kind: "Field", name: { kind: "Name", value: "blurhash" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "copyrights" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "website" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "GalleryCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuGallery" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "date" } },
          { kind: "Field", name: { kind: "Name", value: "location" } },
          { kind: "Field", name: { kind: "Name", value: "sorting_direction" } },
          { kind: "Field", name: { kind: "Name", value: "sorting_field" } },
          { kind: "Field", name: { kind: "Name", value: "copyright_text" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "exclude_from_list" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GalleryWithItemsFragment, unknown>;
export const LicenseCoreFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "LicenseCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuLicense" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "interval" } },
          { kind: "Field", name: { kind: "Name", value: "default" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "start" } },
          { kind: "Field", name: { kind: "Name", value: "end" } },
          { kind: "Field", name: { kind: "Name", value: "days" } },
          { kind: "Field", name: { kind: "Name", value: "replace_license" } },
          { kind: "Field", name: { kind: "Name", value: "replace_date" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<LicenseCoreFragment, unknown>;
export const LicenseWithRelationsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "LicenseWithRelations" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuLicense" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "LicenseCore" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "copyright" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replace_license_entry" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replaced_by_license_entry" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "LicenseCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuLicense" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "interval" } },
          { kind: "Field", name: { kind: "Name", value: "default" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "start" } },
          { kind: "Field", name: { kind: "Name", value: "end" } },
          { kind: "Field", name: { kind: "Name", value: "days" } },
          { kind: "Field", name: { kind: "Name", value: "replace_license" } },
          { kind: "Field", name: { kind: "Name", value: "replace_date" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<LicenseWithRelationsFragment, unknown>;
export const RakuCredentialCoreFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "RakuCredentialCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuRakuCredential" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "access_key_id" } },
          { kind: "Field", name: { kind: "Name", value: "bucket" } },
          { kind: "Field", name: { kind: "Name", value: "permissions" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "last_used_at" } },
          { kind: "Field", name: { kind: "Name", value: "expires_at" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RakuCredentialCoreFragment, unknown>;
export const RoleCoreFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "RoleCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuRole" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "permissions" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RoleCoreFragment, unknown>;
export const TenantCoreFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TenantCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuTenant" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "use_ai" } },
          { kind: "Field", name: { kind: "Name", value: "use_ai_onupload" } },
          { kind: "Field", name: { kind: "Name", value: "ai_language" } },
          { kind: "Field", name: { kind: "Name", value: "force_file_alt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "force_file_description" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "force_file_caption" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "force_filce_copyright" },
          },
          { kind: "Field", name: { kind: "Name", value: "force_file_policy" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "block_files_with_error" },
          },
          { kind: "Field", name: { kind: "Name", value: "force_license" } },
          { kind: "Field", name: { kind: "Name", value: "custom_domain" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "custom_domain_verified" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "custom_domain_status" },
          },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
          { kind: "Field", name: { kind: "Name", value: "trial_ends_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TenantCoreFragment, unknown>;
export const TenantWithAvatarFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TenantWithAvatar" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuTenant" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "TenantCore" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "avatar" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "width" } },
                { kind: "Field", name: { kind: "Name", value: "height" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TenantCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuTenant" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "use_ai" } },
          { kind: "Field", name: { kind: "Name", value: "use_ai_onupload" } },
          { kind: "Field", name: { kind: "Name", value: "ai_language" } },
          { kind: "Field", name: { kind: "Name", value: "force_file_alt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "force_file_description" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "force_file_caption" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "force_filce_copyright" },
          },
          { kind: "Field", name: { kind: "Name", value: "force_file_policy" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "block_files_with_error" },
          },
          { kind: "Field", name: { kind: "Name", value: "force_license" } },
          { kind: "Field", name: { kind: "Name", value: "custom_domain" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "custom_domain_verified" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "custom_domain_status" },
          },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
          { kind: "Field", name: { kind: "Name", value: "trial_ends_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TenantWithAvatarFragment, unknown>;
export const UserCoreFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "UserCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuUser" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "email" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "owner" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<UserCoreFragment, unknown>;
export const WorkflowCoreFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "WorkflowCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuWorkflow" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "has_error" } },
          { kind: "Field", name: { kind: "Name", value: "last_at" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<WorkflowCoreFragment, unknown>;
export const ApiCreateFairuTenantDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuTenant" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "name" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuTenant" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "name" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "name" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "api_key" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuTenantMutation,
  ApiCreateFairuTenantMutationVariables
>;
export const ApiUpdateFairuTenantDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuTenant" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "name" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "force_license" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "use_ai" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "use_ai_onupload" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "avatar_id" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "fallback_image_id" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "fallback_image_blocked_id" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "ai_language" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "ai_nsfw" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "ai_blur_faces" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "force_file_alt" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "force_file_description" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "force_file_caption" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "force_file_copyright" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "force_file_policy" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "block_files_with_error" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "custom_domain" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "hide_dotfiles" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuTenant" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "name" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "name" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "force_license" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "force_license" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "use_ai" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "use_ai" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "use_ai_onupload" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "use_ai_onupload" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "avatar_id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "avatar_id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "fallback_image_id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "fallback_image_id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "fallback_image_blocked_id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "fallback_image_blocked_id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "ai_language" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ai_language" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "ai_nsfw" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ai_nsfw" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "ai_blur_faces" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ai_blur_faces" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "force_file_alt" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "force_file_alt" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "force_file_description" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "force_file_description" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "force_file_caption" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "force_file_caption" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "force_file_copyright" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "force_file_copyright" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "force_file_policy" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "force_file_policy" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "block_files_with_error" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "block_files_with_error" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "custom_domain" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "custom_domain" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "hide_dotfiles" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "hide_dotfiles" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuTenantMutation,
  ApiUpdateFairuTenantMutationVariables
>;
export const ApiCreateFairuUploadLinkDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuUploadLink" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "type" } },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "FairuUploadType" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "download_url" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "folder" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "filename" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "fileSize" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "alt" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "caption" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "description" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "focal_point" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "copyright" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuUploadLink" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "type" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "type" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "download_url" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "download_url" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "folder" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "folder" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "filename" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "filename" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "fileSize" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "fileSize" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "alt" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "alt" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "caption" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "caption" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "description" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "description" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "focal_point" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "focal_point" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "copyright" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "copyright" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "mime" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuUploadLinkMutation,
  ApiCreateFairuUploadLinkMutationVariables
>;
export const ApiInitFairuMultipartUploadDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiInitFairuMultipartUpload" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "filename" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "folder" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "fileSize" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "contentType" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "alt" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "caption" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "description" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "copyright" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "initFairuMultipartUpload" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "filename" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "filename" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "folder" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "folder" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "fileSize" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "fileSize" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "contentType" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "contentType" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "alt" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "alt" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "caption" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "caption" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "description" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "description" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "copyright" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "copyright" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiInitFairuMultipartUploadMutation,
  ApiInitFairuMultipartUploadMutationVariables
>;
export const ApiGetFairuMultipartPartUrlDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiGetFairuMultipartPartUrl" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "fileId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "uploadId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "partNumber" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "getFairuMultipartPartUrl" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "fileId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "fileId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "uploadId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "uploadId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "partNumber" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "partNumber" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiGetFairuMultipartPartUrlMutation,
  ApiGetFairuMultipartPartUrlMutationVariables
>;
export const ApiCompleteFairuMultipartUploadDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCompleteFairuMultipartUpload" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "fileId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "uploadId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "parts" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "FairuMultipartPartInput" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "completeFairuMultipartUpload" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "fileId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "fileId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "uploadId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "uploadId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "parts" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "parts" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "mime" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCompleteFairuMultipartUploadMutation,
  ApiCompleteFairuMultipartUploadMutationVariables
>;
export const ApiAbortFairuMultipartUploadDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiAbortFairuMultipartUpload" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "fileId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "uploadId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "abortFairuMultipartUpload" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "fileId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "fileId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "uploadId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "uploadId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiAbortFairuMultipartUploadMutation,
  ApiAbortFairuMultipartUploadMutationVariables
>;
export const ApiCreateFairuGalleryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuGallery" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuGalleryDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuGallery" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "mime" } },
                      { kind: "Field", name: { kind: "Name", value: "size" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "url" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuGalleryMutation,
  ApiCreateFairuGalleryMutationVariables
>;
export const ApiUpdateFairuGalleryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuGallery" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuGalleryDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuGallery" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "mime" } },
                      { kind: "Field", name: { kind: "Name", value: "size" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "url" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuGalleryMutation,
  ApiUpdateFairuGalleryMutationVariables
>;
export const ApiDeleteFairuGalleryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuGallery" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuGallery" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuGalleryMutation,
  ApiDeleteFairuGalleryMutationVariables
>;
export const ApiCreateFairuGalleryShareLinkDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuGalleryShareLink" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuGalleryShareLink" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuGalleryShareLinkMutation,
  ApiCreateFairuGalleryShareLinkMutationVariables
>;
export const ApiCreateFairuSubTenantDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuSubTenant" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "name" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuSubTenant" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "name" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "name" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "api_key" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuSubTenantMutation,
  ApiCreateFairuSubTenantMutationVariables
>;
export const ApiDetachFairuSubTenantDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDetachFairuSubTenant" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "detachFairuSubTenant" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDetachFairuSubTenantMutation,
  ApiDetachFairuSubTenantMutationVariables
>;
export const ApiDeleteFairuSubTenantDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuSubTenant" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuSubTenant" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuSubTenantMutation,
  ApiDeleteFairuSubTenantMutationVariables
>;
export const ApiCreateFairuDiskDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuDisk" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuDiskDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuDisk" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuDiskMutation,
  ApiCreateFairuDiskMutationVariables
>;
export const ApiUpdateFairuDiskDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuDisk" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuDiskDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuDisk" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuDiskMutation,
  ApiUpdateFairuDiskMutationVariables
>;
export const ApiDeleteFairuDiskDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuDisk" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuDisk" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuDiskMutation,
  ApiDeleteFairuDiskMutationVariables
>;
export const ApiCreateFairuBackupDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuBackup" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuBackupDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuBackup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuBackupMutation,
  ApiCreateFairuBackupMutationVariables
>;
export const ApiUpdateFairuBackupDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuBackup" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuBackupDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuBackup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuBackupMutation,
  ApiUpdateFairuBackupMutationVariables
>;
export const ApiDeleteFairuBackupDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuBackup" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuBackup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuBackupMutation,
  ApiDeleteFairuBackupMutationVariables
>;
export const ApiCreateFairuRoleDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuRole" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuRoleDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuRole" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuRoleMutation,
  ApiCreateFairuRoleMutationVariables
>;
export const ApiUpdateFairuRoleDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuRole" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuRoleDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuRole" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuRoleMutation,
  ApiUpdateFairuRoleMutationVariables
>;
export const ApiDeleteFairuRoleDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuRole" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuRole" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuRoleMutation,
  ApiDeleteFairuRoleMutationVariables
>;
export const ApiInviteFairuUserDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiInviteFairuUser" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "email" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "role" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "inviteFairuUser" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "email" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "email" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "role" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "role" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiInviteFairuUserMutation,
  ApiInviteFairuUserMutationVariables
>;
export const ApiDeleteFairuUserDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuUser" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuUser" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuUserMutation,
  ApiDeleteFairuUserMutationVariables
>;
export const ApiCreateFairuWorkflowDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuWorkflow" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuWorkflowDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuWorkflow" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuWorkflowMutation,
  ApiCreateFairuWorkflowMutationVariables
>;
export const ApiUpdateFairuWorkflowDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuWorkflow" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuWorkflowDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuWorkflow" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuWorkflowMutation,
  ApiUpdateFairuWorkflowMutationVariables
>;
export const ApiDeleteFairuWorkflowDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuWorkflow" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuWorkflow" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuWorkflowMutation,
  ApiDeleteFairuWorkflowMutationVariables
>;
export const ApiCreateFairuWebhookDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuWebhook" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuWebhookDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuWebhook" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuWebhookMutation,
  ApiCreateFairuWebhookMutationVariables
>;
export const ApiUpdateFairuWebhookDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuWebhook" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuWebhookDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuWebhook" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuWebhookMutation,
  ApiUpdateFairuWebhookMutationVariables
>;
export const ApiDeleteFairuWebhooksDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuWebhooks" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "ids" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "ID" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuWebhooks" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "ids" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ids" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuWebhooksMutation,
  ApiDeleteFairuWebhooksMutationVariables
>;
export const ApiUpdateFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuFileDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "mime" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuFileMutation,
  ApiUpdateFairuFileMutationVariables
>;
export const ApiArchiveFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiArchiveFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "archiveFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "mime" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiArchiveFairuFileMutation,
  ApiArchiveFairuFileMutationVariables
>;
export const ApiDeleteFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuFileMutation,
  ApiDeleteFairuFileMutationVariables
>;
export const ApiBlockFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiBlockFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "blockFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiBlockFairuFileMutation,
  ApiBlockFairuFileMutationVariables
>;
export const ApiUnblockFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUnblockFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "unblockFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUnblockFairuFileMutation,
  ApiUnblockFairuFileMutationVariables
>;
export const ApiRenameFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiRenameFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "name" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "renameFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "name" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "name" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "mime" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiRenameFairuFileMutation,
  ApiRenameFairuFileMutationVariables
>;
export const ApiMoveFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiMoveFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "parent" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "moveFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "parent" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "parent" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiMoveFairuFileMutation,
  ApiMoveFairuFileMutationVariables
>;
export const ApiMoveFairuFolderDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiMoveFairuFolder" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "parent" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "moveFairuFolder" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "parent" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "parent" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiMoveFairuFolderMutation,
  ApiMoveFairuFolderMutationVariables
>;
export const ApiDuplicateFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDuplicateFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "parent" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "duplicateFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "parent" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "parent" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDuplicateFairuFileMutation,
  ApiDuplicateFairuFileMutationVariables
>;
export const ApiRedownloadFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiRedownloadFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "redownloadFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiRedownloadFairuFileMutation,
  ApiRedownloadFairuFileMutationVariables
>;
export const ApiReplaceFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiReplaceFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "replaceFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "mime" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiReplaceFairuFileMutation,
  ApiReplaceFairuFileMutationVariables
>;
export const ApiCreateFairuFolderDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuFolder" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuFolderDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuFolder" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuFolderMutation,
  ApiCreateFairuFolderMutationVariables
>;
export const ApiUpdateFairuFolderDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuFolder" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuFolderDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuFolder" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuFolderMutation,
  ApiUpdateFairuFolderMutationVariables
>;
export const ApiDeleteFairuFolderDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuFolder" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuFolder" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuFolderMutation,
  ApiDeleteFairuFolderMutationVariables
>;
export const ApiRenameFairuFolderDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiRenameFairuFolder" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "name" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "renameFairuFolder" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "name" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "name" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiRenameFairuFolderMutation,
  ApiRenameFairuFolderMutationVariables
>;
export const ApiCreateFairuFolderFtpDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuFolderFTP" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuFolderFTP" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuFolderFtpMutation,
  ApiCreateFairuFolderFtpMutationVariables
>;
export const ApiCreateFairuCopyrightDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuCopyright" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuCopyrightDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuCopyright" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuCopyrightMutation,
  ApiCreateFairuCopyrightMutationVariables
>;
export const ApiUpdateFairuCopyrightDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuCopyright" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuCopyrightDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuCopyright" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuCopyrightMutation,
  ApiUpdateFairuCopyrightMutationVariables
>;
export const ApiDeleteFairuCopyrightDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuCopyright" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "deleteAssets" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "deleteLicenses" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuCopyright" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "deleteAssets" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "deleteAssets" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "deleteLicenses" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "deleteLicenses" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuCopyrightMutation,
  ApiDeleteFairuCopyrightMutationVariables
>;
export const ApiCreateFairuTagDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuTag" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuTagDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuTag" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuTagMutation,
  ApiCreateFairuTagMutationVariables
>;
export const ApiUpdateFairuTagDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuTag" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuTagDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuTag" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuTagMutation,
  ApiUpdateFairuTagMutationVariables
>;
export const ApiDeleteFairuTagDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuTag" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuTag" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuTagMutation,
  ApiDeleteFairuTagMutationVariables
>;
export const ApiCreateFairuLabelDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuLabel" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuLabelDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuLabel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuLabelMutation,
  ApiCreateFairuLabelMutationVariables
>;
export const ApiUpdateFairuLabelDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuLabel" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuLabelDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuLabel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuLabelMutation,
  ApiUpdateFairuLabelMutationVariables
>;
export const ApiDeleteFairuLabelDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuLabel" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuLabel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuLabelMutation,
  ApiDeleteFairuLabelMutationVariables
>;
export const ApiCreateFairuBlueprintDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuBlueprint" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuBlueprintDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuBlueprint" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuBlueprintMutation,
  ApiCreateFairuBlueprintMutationVariables
>;
export const ApiUpdateFairuBlueprintDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuBlueprint" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuBlueprintDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuBlueprint" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuBlueprintMutation,
  ApiUpdateFairuBlueprintMutationVariables
>;
export const ApiDeleteFairuBlueprintDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuBlueprint" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuBlueprint" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuBlueprintMutation,
  ApiDeleteFairuBlueprintMutationVariables
>;
export const ApiCreateFairuFieldsetDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuFieldset" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuFieldsetDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuFieldset" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuFieldsetMutation,
  ApiCreateFairuFieldsetMutationVariables
>;
export const ApiUpdateFairuFieldsetDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuFieldset" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuFieldsetDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuFieldset" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuFieldsetMutation,
  ApiUpdateFairuFieldsetMutationVariables
>;
export const ApiDeleteFairuFieldsetDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuFieldset" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuFieldset" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuFieldsetMutation,
  ApiDeleteFairuFieldsetMutationVariables
>;
export const ApiCreateFairuFieldDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuField" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuFieldDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuField" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuFieldMutation,
  ApiCreateFairuFieldMutationVariables
>;
export const ApiUpdateFairuFieldDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuField" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuFieldDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuField" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuFieldMutation,
  ApiUpdateFairuFieldMutationVariables
>;
export const ApiDeleteFairuFieldDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuField" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuField" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuFieldMutation,
  ApiDeleteFairuFieldMutationVariables
>;
export const ApiCreateFairuCatalogDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuCatalog" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuCatalogDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuCatalog" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuCatalogMutation,
  ApiCreateFairuCatalogMutationVariables
>;
export const ApiUpdateFairuCatalogDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuCatalog" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuCatalogDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuCatalog" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuCatalogMutation,
  ApiUpdateFairuCatalogMutationVariables
>;
export const ApiPromoteFairuCatalogDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiPromoteFairuCatalog" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "promoteFairuCatalog" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiPromoteFairuCatalogMutation,
  ApiPromoteFairuCatalogMutationVariables
>;
export const ApiSyncFairuCatalogDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiSyncFairuCatalog" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "syncFairuCatalog" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiSyncFairuCatalogMutation,
  ApiSyncFairuCatalogMutationVariables
>;
export const ApiDeleteFairuCatalogDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuCatalog" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuCatalog" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuCatalogMutation,
  ApiDeleteFairuCatalogMutationVariables
>;
export const ApiCreateFairuCatalogEntryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuCatalogEntry" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuCatalogEntryDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuCatalogEntry" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuCatalogEntryMutation,
  ApiCreateFairuCatalogEntryMutationVariables
>;
export const ApiUpdateFairuCatalogEntryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuCatalogEntry" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuCatalogEntryDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuCatalogEntry" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuCatalogEntryMutation,
  ApiUpdateFairuCatalogEntryMutationVariables
>;
export const ApiDeleteFairuCatalogEntryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuCatalogEntry" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "force" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuCatalogEntry" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "force" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "force" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuCatalogEntryMutation,
  ApiDeleteFairuCatalogEntryMutationVariables
>;
export const ApiUpdateFairuFilesMetadataDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuFilesMetadata" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "ids" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "ID" },
                },
              },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "metadata" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "FairuFileMetadataInput" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuFilesMetadata" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "ids" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ids" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "metadata" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "metadata" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuFilesMetadataMutation,
  ApiUpdateFairuFilesMetadataMutationVariables
>;
export const ApiSetFairuWatermarkDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiSetFairuWatermark" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "ids" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "ID" },
                },
              },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "value" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "setFairuWatermark" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "ids" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ids" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "value" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "value" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiSetFairuWatermarkMutation,
  ApiSetFairuWatermarkMutationVariables
>;
export const ApiCreateFairuLicenseDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuLicense" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuLicenseDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuLicense" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuLicenseMutation,
  ApiCreateFairuLicenseMutationVariables
>;
export const ApiUpdateFairuLicenseDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuLicense" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuLicenseDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuLicense" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuLicenseMutation,
  ApiUpdateFairuLicenseMutationVariables
>;
export const ApiDeleteFairuLicenseDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuLicense" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "deleteAssets" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuLicense" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "deleteAssets" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "deleteAssets" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuLicenseMutation,
  ApiDeleteFairuLicenseMutationVariables
>;
export const ApiCreateFairuPdfSignatureRequestDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuPdfSignatureRequest" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuFilePdfSignatureRequestDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuPdfSignatureRequest" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuPdfSignatureRequestMutation,
  ApiCreateFairuPdfSignatureRequestMutationVariables
>;
export const ApiStartFairuPdfSignatureRequestDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiStartFairuPdfSignatureRequest" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "startFairuPdfSignatureRequest" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiStartFairuPdfSignatureRequestMutation,
  ApiStartFairuPdfSignatureRequestMutationVariables
>;
export const ApiCancelFairuPdfSignatureRequestDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCancelFairuPdfSignatureRequest" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "cancelFairuPdfSignatureRequest" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCancelFairuPdfSignatureRequestMutation,
  ApiCancelFairuPdfSignatureRequestMutationVariables
>;
export const ApiCreateFairuDmcaComplainDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuDmcaComplain" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuDmcaComplainDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuDmcaComplain" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuDmcaComplainMutation,
  ApiCreateFairuDmcaComplainMutationVariables
>;
export const ApiUpdateFairuDmcaComplainDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuDmcaComplain" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuDmcaDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuDmcaComplain" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuDmcaComplainMutation,
  ApiUpdateFairuDmcaComplainMutationVariables
>;
export const ApiCreateFairuFileAccessSignatureDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuFileAccessSignature" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "ids" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "ID" },
                },
              },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "valid_for_minutes" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuFileAccessSignature" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "ids" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ids" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "valid_for_minutes" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "valid_for_minutes" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "file_id" } },
                { kind: "Field", name: { kind: "Name", value: "signature" } },
                { kind: "Field", name: { kind: "Name", value: "expires_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuFileAccessSignatureMutation,
  ApiCreateFairuFileAccessSignatureMutationVariables
>;
export const ApiSetFairuFileVisibilityDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiSetFairuFileVisibility" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "private" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "Boolean" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "setFairuFileVisibility" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "private" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "private" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "mime" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiSetFairuFileVisibilityMutation,
  ApiSetFairuFileVisibilityMutationVariables
>;
export const ApiCreateFairuRakuCredentialDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuRakuCredential" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "name" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "bucket" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "permissions" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "String" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuRakuCredential" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "name" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "name" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "bucket" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "bucket" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "permissions" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "permissions" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "access_key_id" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "secret_access_key" },
                },
                { kind: "Field", name: { kind: "Name", value: "bucket" } },
                { kind: "Field", name: { kind: "Name", value: "permissions" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuRakuCredentialMutation,
  ApiCreateFairuRakuCredentialMutationVariables
>;
export const ApiRevokeFairuRakuCredentialDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiRevokeFairuRakuCredential" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "revokeFairuRakuCredential" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiRevokeFairuRakuCredentialMutation,
  ApiRevokeFairuRakuCredentialMutationVariables
>;
export const ApiDeleteFairuRakuCredentialDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuRakuCredential" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuRakuCredential" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuRakuCredentialMutation,
  ApiDeleteFairuRakuCredentialMutationVariables
>;
export const ApiCreateFairuFolderUploadShareLinkDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuFolderUploadShareLink" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "expires_in" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "FairuUploadShareLinkExpiration" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "name" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuFolderUploadShareLink" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "expires_in" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "expires_in" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "name" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "name" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "expires_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuFolderUploadShareLinkMutation,
  ApiCreateFairuFolderUploadShareLinkMutationVariables
>;
export const ApiFairuFileUrlByPathDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiFairuFileUrlByPath" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tenant" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "path" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "width" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "height" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "focal_point" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "withStoredFocalPoint" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "quality" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "version" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "FairuAssetVideoVersions" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFileUrlByPath" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "tenant" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tenant" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "path" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "path" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "width" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "width" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "height" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "height" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "focal_point" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "focal_point" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "withStoredFocalPoint" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "withStoredFocalPoint" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "quality" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "quality" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "version" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "version" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuFileUrlByPathMutation,
  ApiFairuFileUrlByPathMutationVariables
>;
export const ApiCreateFairuVideoChannelDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuVideoChannel" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuVideoChannelInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuVideoChannel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "kind" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuVideoChannelMutation,
  ApiCreateFairuVideoChannelMutationVariables
>;
export const ApiUpdateFairuVideoChannelDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuVideoChannel" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuVideoChannelInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuVideoChannel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "kind" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuVideoChannelMutation,
  ApiUpdateFairuVideoChannelMutationVariables
>;
export const ApiStartFairuVideoChannelPlaylistDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiStartFairuVideoChannelPlaylist" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "shuffle" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "seed" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "loop" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
          defaultValue: { kind: "BooleanValue", value: true },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "startFairuVideoChannelPlaylist" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "shuffle" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "shuffle" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "seed" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "seed" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "loop" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "loop" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "loop" } },
                { kind: "Field", name: { kind: "Name", value: "shuffle" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "server_time_ms" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "position_seconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "elapsed_seconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "duration_seconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "current_index" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "duration_seconds" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "offset_seconds" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiStartFairuVideoChannelPlaylistMutation,
  ApiStartFairuVideoChannelPlaylistMutationVariables
>;
export const ApiStopFairuVideoChannelPlaylistDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiStopFairuVideoChannelPlaylist" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "stopFairuVideoChannelPlaylist" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiStopFairuVideoChannelPlaylistMutation,
  ApiStopFairuVideoChannelPlaylistMutationVariables
>;
export const ApiStartFairuVideoChannelRadioDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiStartFairuVideoChannelRadio" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "channel" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuVideoChannelRadioInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "startFairuVideoChannelRadio" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "channel" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "channel" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "channel_id" } },
                { kind: "Field", name: { kind: "Name", value: "revision" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "program_revision" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "program_update" },
                },
                { kind: "Field", name: { kind: "Name", value: "loop" } },
                { kind: "Field", name: { kind: "Name", value: "shuffle" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "server_time_ms" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "stream_origin_ms" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "position_seconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "elapsed_seconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "duration_seconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "current_index" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "current_title" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "listener_count" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "listener_url" },
                },
                { kind: "Field", name: { kind: "Name", value: "share_url" } },
                { kind: "Field", name: { kind: "Name", value: "state_url" } },
                { kind: "Field", name: { kind: "Name", value: "stream_url" } },
                { kind: "Field", name: { kind: "Name", value: "expires_at" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "duration_seconds" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "episode_id" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "artwork_url" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "offset_seconds" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiStartFairuVideoChannelRadioMutation,
  ApiStartFairuVideoChannelRadioMutationVariables
>;
export const ApiControlFairuVideoChannelRadioDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiControlFairuVideoChannelRadio" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "command" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuRadioCommand" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "revision" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "position_seconds" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Float" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "controlFairuVideoChannelRadio" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "command" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "command" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "revision" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "revision" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "position_seconds" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "position_seconds" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "channel_id" } },
                { kind: "Field", name: { kind: "Name", value: "revision" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "program_revision" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "program_update" },
                },
                { kind: "Field", name: { kind: "Name", value: "loop" } },
                { kind: "Field", name: { kind: "Name", value: "shuffle" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "server_time_ms" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "stream_origin_ms" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "position_seconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "elapsed_seconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "duration_seconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "current_index" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "current_title" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "listener_count" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "listener_url" },
                },
                { kind: "Field", name: { kind: "Name", value: "share_url" } },
                { kind: "Field", name: { kind: "Name", value: "state_url" } },
                { kind: "Field", name: { kind: "Name", value: "stream_url" } },
                { kind: "Field", name: { kind: "Name", value: "expires_at" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "duration_seconds" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "episode_id" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "artwork_url" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "offset_seconds" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiControlFairuVideoChannelRadioMutation,
  ApiControlFairuVideoChannelRadioMutationVariables
>;
export const ApiSyncFairuVideoChannelFilesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiSyncFairuVideoChannelFiles" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "channel" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "limit" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          defaultValue: { kind: "IntValue", value: "50" },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "syncFairuVideoChannelFiles" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "channel" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "channel" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "limit" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiSyncFairuVideoChannelFilesMutation,
  ApiSyncFairuVideoChannelFilesMutationVariables
>;
export const ApiUpdateFairuVideoChannelEpisodeDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiUpdateFairuVideoChannelEpisode" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "channel" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: {
                kind: "Name",
                value: "FairuVideoChannelEpisodeUpdateInput",
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuVideoChannelEpisode" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "channel" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "channel" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiUpdateFairuVideoChannelEpisodeMutation,
  ApiUpdateFairuVideoChannelEpisodeMutationVariables
>;
export const ApiDeleteFairuVideoChannelDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiDeleteFairuVideoChannel" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuVideoChannel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiDeleteFairuVideoChannelMutation,
  ApiDeleteFairuVideoChannelMutationVariables
>;
export const ApiCreateFairuVideoChannelSeasonDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuVideoChannelSeason" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "channel" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuVideoChannelSeasonInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuVideoChannelSeason" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "channel" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "channel" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuVideoChannelSeasonMutation,
  ApiCreateFairuVideoChannelSeasonMutationVariables
>;
export const ApiCreateFairuVideoChannelEpisodeDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiCreateFairuVideoChannelEpisode" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "season" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuVideoChannelEpisodeInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuVideoChannelEpisode" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "season" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "season" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiCreateFairuVideoChannelEpisodeMutation,
  ApiCreateFairuVideoChannelEpisodeMutationVariables
>;
export const ApiImportFairuPodcastDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiImportFairuPodcast" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "url" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "importFairuPodcast" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "url" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "url" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "source_url" } },
                { kind: "Field", name: { kind: "Name", value: "feed_url" } },
                { kind: "Field", name: { kind: "Name", value: "channel_id" } },
                { kind: "Field", name: { kind: "Name", value: "message" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "episodes_total" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "episodes_queued" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "episodes_skipped" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "episodes_failed" },
                },
                { kind: "Field", name: { kind: "Name", value: "created_at" } },
                { kind: "Field", name: { kind: "Name", value: "updated_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiImportFairuPodcastMutation,
  ApiImportFairuPodcastMutationVariables
>;
export const ApiPurgeFairuCacheDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ApiPurgeFairuCache" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "ids" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "ID" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "purgeFairuCache" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "ids" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ids" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiPurgeFairuCacheMutation,
  ApiPurgeFairuCacheMutationVariables
>;
export const UpdateFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuFileDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "alt" } },
                { kind: "Field", name: { kind: "Name", value: "caption" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "focal_point" } },
                { kind: "Field", name: { kind: "Name", value: "blocked" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "copyrights" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "licenses" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "updated_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateFairuFileMutation,
  UpdateFairuFileMutationVariables
>;
export const DeleteFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteFairuFileMutation,
  DeleteFairuFileMutationVariables
>;
export const BlockFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "BlockFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "blockFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  BlockFairuFileMutation,
  BlockFairuFileMutationVariables
>;
export const UnblockFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UnblockFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "unblockFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UnblockFairuFileMutation,
  UnblockFairuFileMutationVariables
>;
export const RenameFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RenameFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "name" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "renameFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "name" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "name" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "updated_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RenameFairuFileMutation,
  RenameFairuFileMutationVariables
>;
export const MoveFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "MoveFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "parent" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "moveFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "parent" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "parent" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  MoveFairuFileMutation,
  MoveFairuFileMutationVariables
>;
export const DuplicateFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DuplicateFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "parent" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "duplicateFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "parent" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "parent" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DuplicateFairuFileMutation,
  DuplicateFairuFileMutationVariables
>;
export const RedownloadFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RedownloadFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "redownloadFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RedownloadFairuFileMutation,
  RedownloadFairuFileMutationVariables
>;
export const ReplaceFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ReplaceFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "replaceFairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "upload_url" } },
                { kind: "Field", name: { kind: "Name", value: "sync_url" } },
                { kind: "Field", name: { kind: "Name", value: "mime" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ReplaceFairuFileMutation,
  ReplaceFairuFileMutationVariables
>;
export const FairuFileUrlByPathDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "FairuFileUrlByPath" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tenant" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "path" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "width" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "height" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "focal_point" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "withStoredFocalPoint" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "quality" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "version" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "FairuAssetVideoVersions" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFileUrlByPath" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "tenant" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tenant" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "path" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "path" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "width" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "width" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "height" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "height" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "focal_point" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "focal_point" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "withStoredFocalPoint" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "withStoredFocalPoint" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "quality" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "quality" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "version" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "version" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FairuFileUrlByPathMutation,
  FairuFileUrlByPathMutationVariables
>;
export const CreateFairuCopyrightDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateFairuCopyright" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuCopyrightDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuCopyright" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "phone" } },
                { kind: "Field", name: { kind: "Name", value: "website" } },
                { kind: "Field", name: { kind: "Name", value: "active" } },
                { kind: "Field", name: { kind: "Name", value: "blocked" } },
                { kind: "Field", name: { kind: "Name", value: "created_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateFairuCopyrightMutation,
  CreateFairuCopyrightMutationVariables
>;
export const UpdateFairuCopyrightDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateFairuCopyright" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuCopyrightDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuCopyright" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "phone" } },
                { kind: "Field", name: { kind: "Name", value: "website" } },
                { kind: "Field", name: { kind: "Name", value: "active" } },
                { kind: "Field", name: { kind: "Name", value: "blocked" } },
                { kind: "Field", name: { kind: "Name", value: "updated_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateFairuCopyrightMutation,
  UpdateFairuCopyrightMutationVariables
>;
export const DeleteFairuCopyrightDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteFairuCopyright" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "deleteAssets" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "deleteLicenses" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuCopyright" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "deleteAssets" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "deleteAssets" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "deleteLicenses" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "deleteLicenses" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteFairuCopyrightMutation,
  DeleteFairuCopyrightMutationVariables
>;
export const CreateFairuDiskDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateFairuDisk" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuDiskDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuDisk" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "path" } },
                { kind: "Field", name: { kind: "Name", value: "pattern" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "delete_at_origin" },
                },
                { kind: "Field", name: { kind: "Name", value: "healthy" } },
                { kind: "Field", name: { kind: "Name", value: "active" } },
                { kind: "Field", name: { kind: "Name", value: "created_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateFairuDiskMutation,
  CreateFairuDiskMutationVariables
>;
export const UpdateFairuDiskDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateFairuDisk" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuDiskDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuDisk" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "path" } },
                { kind: "Field", name: { kind: "Name", value: "pattern" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "delete_at_origin" },
                },
                { kind: "Field", name: { kind: "Name", value: "healthy" } },
                { kind: "Field", name: { kind: "Name", value: "active" } },
                { kind: "Field", name: { kind: "Name", value: "updated_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateFairuDiskMutation,
  UpdateFairuDiskMutationVariables
>;
export const DeleteFairuDiskDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteFairuDisk" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuDisk" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteFairuDiskMutation,
  DeleteFairuDiskMutationVariables
>;
export const CreateFairuDmcaComplainDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateFairuDmcaComplain" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuDmcaComplainDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuDmcaComplain" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateFairuDmcaComplainMutation,
  CreateFairuDmcaComplainMutationVariables
>;
export const UpdateFairuDmcaComplainDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateFairuDmcaComplain" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuDmcaDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuDmcaComplain" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "reply" } },
                { kind: "Field", name: { kind: "Name", value: "reply_send" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateFairuDmcaComplainMutation,
  UpdateFairuDmcaComplainMutationVariables
>;
export const CreateFairuFolderDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateFairuFolder" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuFolderDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuFolder" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "auto_assign_copyright" },
                },
                { kind: "Field", name: { kind: "Name", value: "created_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateFairuFolderMutation,
  CreateFairuFolderMutationVariables
>;
export const UpdateFairuFolderDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateFairuFolder" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuFolderDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuFolder" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "auto_assign_copyright" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "copyrights" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "updated_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateFairuFolderMutation,
  UpdateFairuFolderMutationVariables
>;
export const DeleteFairuFolderDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteFairuFolder" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuFolder" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteFairuFolderMutation,
  DeleteFairuFolderMutationVariables
>;
export const RenameFairuFolderDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RenameFairuFolder" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "name" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "renameFairuFolder" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "name" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "name" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "updated_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RenameFairuFolderMutation,
  RenameFairuFolderMutationVariables
>;
export const MoveFairuFolderDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "MoveFairuFolder" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "parent" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "moveFairuFolder" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "parent" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "parent" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  MoveFairuFolderMutation,
  MoveFairuFolderMutationVariables
>;
export const CreateFairuFolderFtpDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateFairuFolderFTP" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuFolderFTP" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "path" } },
                { kind: "Field", name: { kind: "Name", value: "active" } },
                { kind: "Field", name: { kind: "Name", value: "healthy" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateFairuFolderFtpMutation,
  CreateFairuFolderFtpMutationVariables
>;
export const CreateFairuGalleryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateFairuGallery" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuGalleryDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuGallery" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "date" } },
                { kind: "Field", name: { kind: "Name", value: "location" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sorting_direction" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sorting_field" },
                },
                { kind: "Field", name: { kind: "Name", value: "active" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "exclude_from_list" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateFairuGalleryMutation,
  CreateFairuGalleryMutationVariables
>;
export const UpdateFairuGalleryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateFairuGallery" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuGalleryDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuGallery" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "date" } },
                { kind: "Field", name: { kind: "Name", value: "location" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sorting_direction" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "sorting_field" },
                },
                { kind: "Field", name: { kind: "Name", value: "active" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "exclude_from_list" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateFairuGalleryMutation,
  UpdateFairuGalleryMutationVariables
>;
export const DeleteFairuGalleryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteFairuGallery" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuGallery" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteFairuGalleryMutation,
  DeleteFairuGalleryMutationVariables
>;
export const CreateFairuGalleryShareLinkDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateFairuGalleryShareLink" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuGalleryShareLink" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateFairuGalleryShareLinkMutation,
  CreateFairuGalleryShareLinkMutationVariables
>;
export const CreateFairuLicenseDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateFairuLicense" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuLicenseDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuLicense" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "interval" } },
                { kind: "Field", name: { kind: "Name", value: "default" } },
                { kind: "Field", name: { kind: "Name", value: "active" } },
                { kind: "Field", name: { kind: "Name", value: "start" } },
                { kind: "Field", name: { kind: "Name", value: "end" } },
                { kind: "Field", name: { kind: "Name", value: "days" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "replace_license" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "replace_date" },
                },
                { kind: "Field", name: { kind: "Name", value: "created_at" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "copyright" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateFairuLicenseMutation,
  CreateFairuLicenseMutationVariables
>;
export const UpdateFairuLicenseDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateFairuLicense" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuLicenseDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuLicense" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "interval" } },
                { kind: "Field", name: { kind: "Name", value: "default" } },
                { kind: "Field", name: { kind: "Name", value: "active" } },
                { kind: "Field", name: { kind: "Name", value: "start" } },
                { kind: "Field", name: { kind: "Name", value: "end" } },
                { kind: "Field", name: { kind: "Name", value: "days" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "replace_license" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "replace_date" },
                },
                { kind: "Field", name: { kind: "Name", value: "updated_at" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "copyright" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateFairuLicenseMutation,
  UpdateFairuLicenseMutationVariables
>;
export const DeleteFairuLicenseDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteFairuLicense" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "deleteAssets" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuLicense" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "deleteAssets" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "deleteAssets" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteFairuLicenseMutation,
  DeleteFairuLicenseMutationVariables
>;
export const CreateFairuPdfSignatureRequestDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateFairuPdfSignatureRequest" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuFilePdfSignatureRequestDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuPdfSignatureRequest" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "emails" } },
                { kind: "Field", name: { kind: "Name", value: "config_url" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "signature_id" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "file" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "url" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateFairuPdfSignatureRequestMutation,
  CreateFairuPdfSignatureRequestMutationVariables
>;
export const StartFairuPdfSignatureRequestDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "StartFairuPdfSignatureRequest" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "startFairuPdfSignatureRequest" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "config_url" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "signature_id" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  StartFairuPdfSignatureRequestMutation,
  StartFairuPdfSignatureRequestMutationVariables
>;
export const CancelFairuPdfSignatureRequestDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CancelFairuPdfSignatureRequest" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "cancelFairuPdfSignatureRequest" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CancelFairuPdfSignatureRequestMutation,
  CancelFairuPdfSignatureRequestMutationVariables
>;
export const CreateFairuRakuCredentialDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateFairuRakuCredential" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "name" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "bucket" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "permissions" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "String" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuRakuCredential" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "name" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "name" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "bucket" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "bucket" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "permissions" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "permissions" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "access_key_id" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "secret_access_key" },
                },
                { kind: "Field", name: { kind: "Name", value: "bucket" } },
                { kind: "Field", name: { kind: "Name", value: "permissions" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateFairuRakuCredentialMutation,
  CreateFairuRakuCredentialMutationVariables
>;
export const RevokeFairuRakuCredentialDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RevokeFairuRakuCredential" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "revokeFairuRakuCredential" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RevokeFairuRakuCredentialMutation,
  RevokeFairuRakuCredentialMutationVariables
>;
export const DeleteFairuRakuCredentialDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteFairuRakuCredential" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuRakuCredential" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteFairuRakuCredentialMutation,
  DeleteFairuRakuCredentialMutationVariables
>;
export const CreateFairuRoleDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateFairuRole" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuRoleDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuRole" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "permissions" } },
                { kind: "Field", name: { kind: "Name", value: "created_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateFairuRoleMutation,
  CreateFairuRoleMutationVariables
>;
export const UpdateFairuRoleDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateFairuRole" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuRoleDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuRole" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "permissions" } },
                { kind: "Field", name: { kind: "Name", value: "updated_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateFairuRoleMutation,
  UpdateFairuRoleMutationVariables
>;
export const DeleteFairuRoleDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteFairuRole" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuRole" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteFairuRoleMutation,
  DeleteFairuRoleMutationVariables
>;
export const CreateFairuTenantDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateFairuTenant" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "name" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuTenant" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "name" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "name" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "api_key" } },
                { kind: "Field", name: { kind: "Name", value: "created_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateFairuTenantMutation,
  CreateFairuTenantMutationVariables
>;
export const UpdateFairuTenantDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateFairuTenant" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "name" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "force_license" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "use_ai" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "use_ai_onupload" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "avatar_id" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "ai_language" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "ai_nsfw" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "ai_blur_faces" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "force_file_alt" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "force_file_description" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "force_file_caption" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "force_file_copyright" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "force_file_policy" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "block_files_with_error" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "custom_domain" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "hide_dotfiles" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuTenant" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "name" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "name" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "force_license" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "force_license" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "use_ai" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "use_ai" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "use_ai_onupload" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "use_ai_onupload" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "avatar_id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "avatar_id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "ai_language" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ai_language" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "ai_nsfw" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ai_nsfw" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "ai_blur_faces" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ai_blur_faces" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "force_file_alt" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "force_file_alt" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "force_file_description" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "force_file_description" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "force_file_caption" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "force_file_caption" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "force_file_copyright" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "force_file_copyright" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "force_file_policy" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "force_file_policy" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "block_files_with_error" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "block_files_with_error" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "custom_domain" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "custom_domain" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "hide_dotfiles" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "hide_dotfiles" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "use_ai" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "use_ai_onupload" },
                },
                { kind: "Field", name: { kind: "Name", value: "ai_language" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "force_file_alt" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "force_file_description" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "force_file_caption" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "force_filce_copyright" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "force_file_policy" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "block_files_with_error" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "force_license" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "custom_domain" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "custom_domain_verified" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "custom_domain_status" },
                },
                { kind: "Field", name: { kind: "Name", value: "updated_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateFairuTenantMutation,
  UpdateFairuTenantMutationVariables
>;
export const CreateFairuUploadLinkDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateFairuUploadLink" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "filename" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "type" } },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "FairuUploadType" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "download_url" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "folder" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "fileSize" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "alt" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "caption" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "description" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "focal_point" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "copyright" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuUploadLink" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "filename" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "filename" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "type" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "type" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "download_url" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "download_url" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "folder" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "folder" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "fileSize" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "fileSize" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "alt" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "alt" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "caption" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "caption" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "description" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "description" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "focal_point" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "focal_point" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "copyright" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "copyright" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "upload_url" } },
                { kind: "Field", name: { kind: "Name", value: "sync_url" } },
                { kind: "Field", name: { kind: "Name", value: "mime" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateFairuUploadLinkMutation,
  CreateFairuUploadLinkMutationVariables
>;
export const InitFairuMultipartUploadDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "InitFairuMultipartUpload" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "filename" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "folder" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "fileSize" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "contentType" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "alt" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "caption" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "description" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "copyright" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "initFairuMultipartUpload" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "filename" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "filename" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "folder" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "folder" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "fileSize" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "fileSize" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "contentType" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "contentType" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "alt" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "alt" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "caption" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "caption" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "description" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "description" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "copyright" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "copyright" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "uploadId" } },
                { kind: "Field", name: { kind: "Name", value: "partSize" } },
                { kind: "Field", name: { kind: "Name", value: "totalParts" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "parts" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "partNumber" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "uploadUrl" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "sync_url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  InitFairuMultipartUploadMutation,
  InitFairuMultipartUploadMutationVariables
>;
export const GetFairuMultipartPartUrlDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "GetFairuMultipartPartUrl" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "fileId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "uploadId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "partNumber" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getFairuMultipartPartUrl" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "fileId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "fileId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "uploadId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "uploadId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "partNumber" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "partNumber" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "partNumber" } },
                { kind: "Field", name: { kind: "Name", value: "uploadUrl" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetFairuMultipartPartUrlMutation,
  GetFairuMultipartPartUrlMutationVariables
>;
export const CompleteFairuMultipartUploadDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CompleteFairuMultipartUpload" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "fileId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "uploadId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "parts" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "FairuMultipartPartInput" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "completeFairuMultipartUpload" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "fileId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "fileId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "uploadId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "uploadId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "parts" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "parts" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "upload_url" } },
                { kind: "Field", name: { kind: "Name", value: "sync_url" } },
                { kind: "Field", name: { kind: "Name", value: "mime" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CompleteFairuMultipartUploadMutation,
  CompleteFairuMultipartUploadMutationVariables
>;
export const AbortFairuMultipartUploadDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AbortFairuMultipartUpload" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "fileId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "uploadId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "abortFairuMultipartUpload" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "fileId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "fileId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "uploadId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "uploadId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AbortFairuMultipartUploadMutation,
  AbortFairuMultipartUploadMutationVariables
>;
export const CreateFairuFolderUploadShareLinkDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateFairuFolderUploadShareLink" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "expires_in" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "FairuUploadShareLinkExpiration" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "name" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuFolderUploadShareLink" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "expires_in" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "expires_in" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "name" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "name" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "expires_at" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "folder_id" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateFairuFolderUploadShareLinkMutation,
  CreateFairuFolderUploadShareLinkMutationVariables
>;
export const CreateFairuFileAccessSignatureDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateFairuFileAccessSignature" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "ids" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "ID" },
                },
              },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "valid_for_minutes" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuFileAccessSignature" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "ids" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ids" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "valid_for_minutes" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "valid_for_minutes" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "file_id" } },
                { kind: "Field", name: { kind: "Name", value: "signature" } },
                { kind: "Field", name: { kind: "Name", value: "expires_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateFairuFileAccessSignatureMutation,
  CreateFairuFileAccessSignatureMutationVariables
>;
export const InviteFairuUserDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "InviteFairuUser" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "email" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "role" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "inviteFairuUser" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "email" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "email" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "role" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "role" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  InviteFairuUserMutation,
  InviteFairuUserMutationVariables
>;
export const DeleteFairuUserDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteFairuUser" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuUser" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteFairuUserMutation,
  DeleteFairuUserMutationVariables
>;
export const CreateFairuWorkflowDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateFairuWorkflow" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuWorkflowDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createFairuWorkflow" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "active" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "created_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateFairuWorkflowMutation,
  CreateFairuWorkflowMutationVariables
>;
export const UpdateFairuWorkflowDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateFairuWorkflow" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "FairuWorkflowDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFairuWorkflow" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "data" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "active" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "updated_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateFairuWorkflowMutation,
  UpdateFairuWorkflowMutationVariables
>;
export const DeleteFairuWorkflowDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteFairuWorkflow" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteFairuWorkflow" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteFairuWorkflowMutation,
  DeleteFairuWorkflowMutationVariables
>;
export const ApiFairuHealthCheckDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuHealthCheck" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuHealthCheck" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuHealthCheckQuery,
  ApiFairuHealthCheckQueryVariables
>;
export const ApiFairuSupportedDomainsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuSupportedDomains" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuSupportedDomains" },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuSupportedDomainsQuery,
  ApiFairuSupportedDomainsQueryVariables
>;
export const ApiFairuTenantDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuTenant" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuTenant" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApiFairuTenantQuery, ApiFairuTenantQueryVariables>;
export const ApiFairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "mime" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApiFairuFileQuery, ApiFairuFileQueryVariables>;
export const ApiFairuFileByPathDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuFileByPath" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "path" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFileByPath" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "path" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "path" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "mime" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuFileByPathQuery,
  ApiFairuFileByPathQueryVariables
>;
export const ApiFairuFileByFingerprintDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuFileByFingerprint" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "fingerprint" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFileByFingerprint" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "fingerprint" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "fingerprint" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "mime" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuFileByFingerprintQuery,
  ApiFairuFileByFingerprintQueryVariables
>;
export const ApiFairuSearchDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuSearch" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "search" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "folders" },
          },
          type: {
            kind: "ListType",
            type: {
              kind: "NonNullType",
              type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "includeDescendants" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
          defaultValue: { kind: "BooleanValue", value: true },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "orderBy" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "orderDirection" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "FairuSortingDirection" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuSearch" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "search" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "search" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "folders" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "folders" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "includeDescendants" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "includeDescendants" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "orderBy" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "orderBy" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "orderDirection" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "orderDirection" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "mime" } },
                      { kind: "Field", name: { kind: "Name", value: "size" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "url" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApiFairuSearchQuery, ApiFairuSearchQueryVariables>;
export const ApiFairuFileCommentsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuFileComments" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "file" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFileComments" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "file" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "file" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "file_id" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuFileCommentsQuery,
  ApiFairuFileCommentsQueryVariables
>;
export const ApiFairuMultipleFilesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuMultipleFiles" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "ids" } },
          type: {
            kind: "ListType",
            type: {
              kind: "NonNullType",
              type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuMultipleFiles" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "ids" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ids" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "mime" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuMultipleFilesQuery,
  ApiFairuMultipleFilesQueryVariables
>;
export const ApiFairuFilesTotalSizeDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuFilesTotalSize" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "ids" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "ID" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFilesTotalSize" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "ids" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ids" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuFilesTotalSizeQuery,
  ApiFairuFilesTotalSizeQueryVariables
>;
export const ApiFairuFilesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuFiles" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "folder" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "search" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "filter" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "FairuFolderFilter" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFiles" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "folder" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "folder" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "search" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "search" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "filter" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "filter" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "mime" } },
                      { kind: "Field", name: { kind: "Name", value: "size" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "url" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApiFairuFilesQuery, ApiFairuFilesQueryVariables>;
export const ApiFairuFolderDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuFolder" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "folder" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "search" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "globalSearch" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "orderBy" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "orderDirection" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "FairuSortingDirection" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "onlyFolder" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFolder" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "folder" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "folder" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "search" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "search" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "globalSearch" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "globalSearch" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "orderBy" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "orderBy" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "orderDirection" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "orderDirection" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "onlyFolder" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "onlyFolder" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApiFairuFolderQuery, ApiFairuFolderQueryVariables>;
export const ApiFairuFolderByPathDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuFolderByPath" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "path" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFolderByPath" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "path" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "path" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuFolderByPathQuery,
  ApiFairuFolderByPathQueryVariables
>;
export const ApiFairuAllFilesFlatDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuAllFilesFlat" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "afterCursor" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "limit" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuAllFilesFlat" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "afterCursor" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "afterCursor" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "limit" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuAllFilesFlatQuery,
  ApiFairuAllFilesFlatQueryVariables
>;
export const ApiFairuGalleryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuGallery" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuGallery" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "mime" } },
                      { kind: "Field", name: { kind: "Name", value: "size" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "url" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuGalleryQuery,
  ApiFairuGalleryQueryVariables
>;
export const ApiFairuGalleriesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuGalleries" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tenants" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "ID" },
                },
              },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "from" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "until" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "search" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "orderBy" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "orderDirection" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuGalleries" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "tenants" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tenants" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "from" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "from" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "until" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "until" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "search" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "search" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "orderBy" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "orderBy" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "orderDirection" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "orderDirection" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "items" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "__typename" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "mime" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "size" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "name" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "url" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuGalleriesQuery,
  ApiFairuGalleriesQueryVariables
>;
export const ApiFairuCopyrightsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuCopyrights" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuCopyrights" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuCopyrightsQuery,
  ApiFairuCopyrightsQueryVariables
>;
export const ApiFairuCopyrightDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuCopyright" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuCopyright" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuCopyrightQuery,
  ApiFairuCopyrightQueryVariables
>;
export const ApiFairuTagsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuTags" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "search" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuTags" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "search" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "search" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApiFairuTagsQuery, ApiFairuTagsQueryVariables>;
export const ApiFairuLabelsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuLabels" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuLabels" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApiFairuLabelsQuery, ApiFairuLabelsQueryVariables>;
export const ApiFairuTagDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuTag" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuTag" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApiFairuTagQuery, ApiFairuTagQueryVariables>;
export const ApiFairuBlueprintsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuBlueprints" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "search" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuBlueprints" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "search" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "search" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuBlueprintsQuery,
  ApiFairuBlueprintsQueryVariables
>;
export const ApiFairuBlueprintDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuBlueprint" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "handle" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuBlueprint" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "handle" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "handle" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuBlueprintQuery,
  ApiFairuBlueprintQueryVariables
>;
export const ApiFairuFieldsetsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuFieldsets" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "search" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFieldsets" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "search" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "search" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuFieldsetsQuery,
  ApiFairuFieldsetsQueryVariables
>;
export const ApiFairuFieldsetDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuFieldset" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "handle" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFieldset" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "handle" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "handle" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuFieldsetQuery,
  ApiFairuFieldsetQueryVariables
>;
export const ApiFairuCatalogsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuCatalogs" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "search" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "includeFieldScoped" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
          defaultValue: { kind: "BooleanValue", value: false },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuCatalogs" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "search" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "search" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "includeFieldScoped" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "includeFieldScoped" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuCatalogsQuery,
  ApiFairuCatalogsQueryVariables
>;
export const ApiFairuCatalogDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuCatalog" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "handle" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuCatalog" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "handle" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "handle" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuCatalogQuery,
  ApiFairuCatalogQueryVariables
>;
export const ApiFairuFolderBlueprintsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuFolderBlueprints" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "folder" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFolderBlueprints" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "folder" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "folder" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuFolderBlueprintsQuery,
  ApiFairuFolderBlueprintsQueryVariables
>;
export const ApiFairuFilesByMetadataDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuFilesByMetadata" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "filters" },
          },
          type: {
            kind: "ListType",
            type: {
              kind: "NonNullType",
              type: {
                kind: "NamedType",
                name: { kind: "Name", value: "FairuMetadataFilterInput" },
              },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "folder" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "folders" },
          },
          type: {
            kind: "ListType",
            type: {
              kind: "NonNullType",
              type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "includeDescendants" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
          defaultValue: { kind: "BooleanValue", value: true },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "onlyIncomplete" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "search" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "orderBy" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "orderDirection" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "FairuSortingDirection" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFilesByMetadata" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "filters" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "filters" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "folder" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "folder" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "folders" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "folders" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "includeDescendants" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "includeDescendants" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "onlyIncomplete" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "onlyIncomplete" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "search" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "search" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "orderBy" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "orderBy" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "orderDirection" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "orderDirection" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "mime" } },
                      { kind: "Field", name: { kind: "Name", value: "size" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "url" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuFilesByMetadataQuery,
  ApiFairuFilesByMetadataQueryVariables
>;
export const ApiFairuMetadataFacetsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuMetadataFacets" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "filters" },
          },
          type: {
            kind: "ListType",
            type: {
              kind: "NonNullType",
              type: {
                kind: "NamedType",
                name: { kind: "Name", value: "FairuMetadataFilterInput" },
              },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "folder" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "folders" },
          },
          type: {
            kind: "ListType",
            type: {
              kind: "NonNullType",
              type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "includeDescendants" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
          defaultValue: { kind: "BooleanValue", value: true },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "onlyIncomplete" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "search" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuMetadataFacets" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "filters" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "filters" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "folder" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "folder" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "folders" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "folders" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "includeDescendants" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "includeDescendants" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "onlyIncomplete" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "onlyIncomplete" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "search" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "search" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuMetadataFacetsQuery,
  ApiFairuMetadataFacetsQueryVariables
>;
export const ApiFairuFilesByTagDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuFilesByTag" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tagIds" },
          },
          type: {
            kind: "ListType",
            type: {
              kind: "NonNullType",
              type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tagNames" },
          },
          type: {
            kind: "ListType",
            type: {
              kind: "NonNullType",
              type: {
                kind: "NamedType",
                name: { kind: "Name", value: "String" },
              },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "search" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "orderBy" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "orderDirection" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "FairuSortingDirection" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFilesByTag" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "tagIds" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tagIds" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "tagNames" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tagNames" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "search" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "search" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "orderBy" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "orderBy" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "orderDirection" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "orderDirection" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "mime" } },
                      { kind: "Field", name: { kind: "Name", value: "size" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "url" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuFilesByTagQuery,
  ApiFairuFilesByTagQueryVariables
>;
export const ApiFairuLicensesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuLicenses" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuLicenses" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuLicensesQuery,
  ApiFairuLicensesQueryVariables
>;
export const ApiFairuLicenseDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuLicense" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuLicense" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuLicenseQuery,
  ApiFairuLicenseQueryVariables
>;
export const ApiFairuWorkflowsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuWorkflows" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuWorkflows" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "status" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuWorkflowsQuery,
  ApiFairuWorkflowsQueryVariables
>;
export const ApiFairuWorkflowDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuWorkflow" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuWorkflow" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuWorkflowQuery,
  ApiFairuWorkflowQueryVariables
>;
export const ApiFairuUsersDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuUsers" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuUsers" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "status" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApiFairuUsersQuery, ApiFairuUsersQueryVariables>;
export const ApiFairuUserDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuUser" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuUser" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApiFairuUserQuery, ApiFairuUserQueryVariables>;
export const ApiFairuRolesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuRoles" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuRoles" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApiFairuRolesQuery, ApiFairuRolesQueryVariables>;
export const ApiFairuRoleDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuRole" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuRole" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApiFairuRoleQuery, ApiFairuRoleQueryVariables>;
export const ApiFairuDisksDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuDisks" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuDisks" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApiFairuDisksQuery, ApiFairuDisksQueryVariables>;
export const ApiFairuDiskDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuDisk" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuDisk" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApiFairuDiskQuery, ApiFairuDiskQueryVariables>;
export const ApiFairuDiskStatusDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuDiskStatus" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuDiskStatus" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuDiskStatusQuery,
  ApiFairuDiskStatusQueryVariables
>;
export const ApiFairuBackupsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuBackups" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuBackups" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuBackupsQuery,
  ApiFairuBackupsQueryVariables
>;
export const ApiFairuBackupDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuBackup" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuBackup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApiFairuBackupQuery, ApiFairuBackupQueryVariables>;
export const ApiFairuDmcasDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuDmcas" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuDmcas" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "status" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApiFairuDmcasQuery, ApiFairuDmcasQueryVariables>;
export const ApiFairuDmcaDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuDmca" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuDmca" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApiFairuDmcaQuery, ApiFairuDmcaQueryVariables>;
export const ApiFairuRakuCredentialsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuRakuCredentials" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuRakuCredentials" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "expires_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuRakuCredentialsQuery,
  ApiFairuRakuCredentialsQueryVariables
>;
export const ApiFairuWebhooksDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuWebhooks" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuWebhooks" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "url" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuWebhooksQuery,
  ApiFairuWebhooksQueryVariables
>;
export const ApiFairuWebhookDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuWebhook" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuWebhook" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuWebhookQuery,
  ApiFairuWebhookQueryVariables
>;
export const ApiFairuSubTenantsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuSubTenants" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuSubTenants" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuSubTenantsQuery,
  ApiFairuSubTenantsQueryVariables
>;
export const ApiFairuVideoChannelsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuVideoChannels" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "search" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuVideoChannels" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "search" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "search" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuVideoChannelsQuery,
  ApiFairuVideoChannelsQueryVariables
>;
export const ApiFairuPublicRadioStationDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuPublicRadioStation" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuPublicRadioStation" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "website" } },
                { kind: "Field", name: { kind: "Name", value: "logo" } },
                { kind: "Field", name: { kind: "Name", value: "cover" } },
                { kind: "Field", name: { kind: "Name", value: "accent" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "publicDesign" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "background" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "surface" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "accent" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "border" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "border_width" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "radius" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "radio" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "channel_id" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "status" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "revision" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "program_revision" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "program_update" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "loop" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "shuffle" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "server_time_ms" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "stream_origin_ms" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "position_seconds" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "elapsed_seconds" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "duration_seconds" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "current_index" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "current_title" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "listener_count" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "listener_url" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "share_url" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "state_url" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "stream_url" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "expires_at" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "items" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "__typename" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "episode_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "kind" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "title" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "artwork_url" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "offset_seconds" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "duration_seconds" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuPublicRadioStationQuery,
  ApiFairuPublicRadioStationQueryVariables
>;
export const ApiFairuPodcastImportDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuPodcastImport" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuPodcastImport" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "source_url" } },
                { kind: "Field", name: { kind: "Name", value: "feed_url" } },
                { kind: "Field", name: { kind: "Name", value: "channel_id" } },
                { kind: "Field", name: { kind: "Name", value: "message" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "episodes_total" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "episodes_queued" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "episodes_skipped" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "episodes_failed" },
                },
                { kind: "Field", name: { kind: "Name", value: "created_at" } },
                { kind: "Field", name: { kind: "Name", value: "updated_at" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuPodcastImportQuery,
  ApiFairuPodcastImportQueryVariables
>;
export const ApiFairuVideoChannelDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuVideoChannel" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuVideoChannel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "kind" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "playlist_enabled" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "playlist_shuffle" },
                },
                { kind: "Field", name: { kind: "Name", value: "auto_sync" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "auto_import_files" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "radio_settings" },
                },
                { kind: "Field", name: { kind: "Name", value: "ad_clips" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "episodes" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "description" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "asset" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "__typename" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "name" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "mime" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "url" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "cover_image" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "__typename" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "url" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "advertising" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "__typename" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "vmap" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "preRoll" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "midRolls" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "__typename" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "at" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "tagUrl" },
                                  },
                                ],
                              },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "clips" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "__typename" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "id" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "title" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "src" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "position" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "time" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "duration" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "skip_after" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "click_url" },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuVideoChannelQuery,
  ApiFairuVideoChannelQueryVariables
>;
export const ApiFairuVideoChannelRadiosDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuVideoChannelRadios" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "channel" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuVideoChannelRadios" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "channel" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "channel" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "channel_id" } },
                { kind: "Field", name: { kind: "Name", value: "revision" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "program_revision" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "program_update" },
                },
                { kind: "Field", name: { kind: "Name", value: "loop" } },
                { kind: "Field", name: { kind: "Name", value: "shuffle" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "server_time_ms" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "stream_origin_ms" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "position_seconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "elapsed_seconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "duration_seconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "current_index" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "current_title" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "listener_count" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "listener_url" },
                },
                { kind: "Field", name: { kind: "Name", value: "share_url" } },
                { kind: "Field", name: { kind: "Name", value: "state_url" } },
                { kind: "Field", name: { kind: "Name", value: "stream_url" } },
                { kind: "Field", name: { kind: "Name", value: "expires_at" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "duration_seconds" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "episode_id" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "artwork_url" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "offset_seconds" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuVideoChannelRadiosQuery,
  ApiFairuVideoChannelRadiosQueryVariables
>;
export const ApiFairuVideoChannelRadioDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuVideoChannelRadio" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuVideoChannelRadio" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "channel_id" } },
                { kind: "Field", name: { kind: "Name", value: "revision" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "program_revision" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "program_update" },
                },
                { kind: "Field", name: { kind: "Name", value: "loop" } },
                { kind: "Field", name: { kind: "Name", value: "shuffle" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "server_time_ms" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "stream_origin_ms" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "position_seconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "elapsed_seconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "duration_seconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "current_index" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "current_title" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "listener_count" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "listener_url" },
                },
                { kind: "Field", name: { kind: "Name", value: "share_url" } },
                { kind: "Field", name: { kind: "Name", value: "state_url" } },
                { kind: "Field", name: { kind: "Name", value: "stream_url" } },
                { kind: "Field", name: { kind: "Name", value: "expires_at" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "duration_seconds" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "episode_id" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "artwork_url" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "offset_seconds" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuVideoChannelRadioQuery,
  ApiFairuVideoChannelRadioQueryVariables
>;
export const ApiFairuPublicVideoChannelRadioDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuPublicVideoChannelRadio" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "token" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuPublicVideoChannelRadio" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "token" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "token" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "channel_id" } },
                { kind: "Field", name: { kind: "Name", value: "revision" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "program_revision" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "program_update" },
                },
                { kind: "Field", name: { kind: "Name", value: "loop" } },
                { kind: "Field", name: { kind: "Name", value: "shuffle" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "server_time_ms" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "stream_origin_ms" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "position_seconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "elapsed_seconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "duration_seconds" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "current_index" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "current_title" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "listener_count" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "listener_url" },
                },
                { kind: "Field", name: { kind: "Name", value: "share_url" } },
                { kind: "Field", name: { kind: "Name", value: "state_url" } },
                { kind: "Field", name: { kind: "Name", value: "stream_url" } },
                { kind: "Field", name: { kind: "Name", value: "expires_at" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "duration_seconds" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "episode_id" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "artwork_url" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "offset_seconds" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuPublicVideoChannelRadioQuery,
  ApiFairuPublicVideoChannelRadioQueryVariables
>;
export const ApiFairuVideoChannelBySlugDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuVideoChannelBySlug" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "slug" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuVideoChannelBySlug" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "slug" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "slug" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "kind" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuVideoChannelBySlugQuery,
  ApiFairuVideoChannelBySlugQueryVariables
>;
export const ApiFairuVideoChannelScheduleDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuVideoChannelSchedule" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "from" } },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "DateTime" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "to" } },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "DateTime" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "limit" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuVideoChannelSchedule" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "from" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "from" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "to" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "to" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "limit" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuVideoChannelScheduleQuery,
  ApiFairuVideoChannelScheduleQueryVariables
>;
export const ApiFairuPublicVideoChannelDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuPublicVideoChannel" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuPublicVideoChannel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "kind" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "cover_image" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "url" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "episodes" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "description" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "asset" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "__typename" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "name" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "mime" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "url" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "cover_image" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "__typename" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "url" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "advertising" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "__typename" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "vmap" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "preRoll" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "midRolls" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "__typename" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "at" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "tagUrl" },
                                  },
                                ],
                              },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "clips" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "__typename" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "id" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "title" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "src" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "position" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "time" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "duration" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "skip_after" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "click_url" },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuPublicVideoChannelQuery,
  ApiFairuPublicVideoChannelQueryVariables
>;
export const ApiFairuPublicVideoChannelsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuPublicVideoChannels" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tenant" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "search" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuPublicVideoChannels" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "tenant" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tenant" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "search" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "search" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "kind" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "__typename" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuPublicVideoChannelsQuery,
  ApiFairuPublicVideoChannelsQueryVariables
>;
export const ApiFairuPublicVideoChannelBySlugDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ApiFairuPublicVideoChannelBySlug" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tenant" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "slug" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuPublicVideoChannelBySlug" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "tenant" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tenant" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "slug" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "slug" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "kind" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ApiFairuPublicVideoChannelBySlugQuery,
  ApiFairuPublicVideoChannelBySlugQueryVariables
>;
export const Api_EntitiesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Api_entities" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "representations" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "_Any" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "_entities" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "representations" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "representations" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<Api_EntitiesQuery, Api_EntitiesQueryVariables>;
export const Api_ServiceDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Api_service" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "__typename" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "_service" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "__typename" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<Api_ServiceQuery, Api_ServiceQueryVariables>;
export const FairuFileDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuFile" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFile" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssetWithRelations" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssetCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuAsset" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "mime" } },
          { kind: "Field", name: { kind: "Name", value: "alt" } },
          { kind: "Field", name: { kind: "Name", value: "caption" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "copyright_text" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "width" } },
          { kind: "Field", name: { kind: "Name", value: "height" } },
          { kind: "Field", name: { kind: "Name", value: "original_width" } },
          { kind: "Field", name: { kind: "Name", value: "original_height" } },
          { kind: "Field", name: { kind: "Name", value: "blurhash" } },
          { kind: "Field", name: { kind: "Name", value: "focal_point" } },
          { kind: "Field", name: { kind: "Name", value: "blocked" } },
          { kind: "Field", name: { kind: "Name", value: "has_error" } },
          { kind: "Field", name: { kind: "Name", value: "size" } },
          { kind: "Field", name: { kind: "Name", value: "versions" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssetWithRelations" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuAsset" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "AssetCore" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "copyrights" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "website" } },
                { kind: "Field", name: { kind: "Name", value: "active" } },
                { kind: "Field", name: { kind: "Name", value: "blocked" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "licenses" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "start" } },
                { kind: "Field", name: { kind: "Name", value: "end" } },
                { kind: "Field", name: { kind: "Name", value: "active" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuFileQuery, FairuFileQueryVariables>;
export const FairuFileByPathDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuFileByPath" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "path" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFileByPath" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "path" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "path" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssetWithRelations" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssetCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuAsset" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "mime" } },
          { kind: "Field", name: { kind: "Name", value: "alt" } },
          { kind: "Field", name: { kind: "Name", value: "caption" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "copyright_text" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "width" } },
          { kind: "Field", name: { kind: "Name", value: "height" } },
          { kind: "Field", name: { kind: "Name", value: "original_width" } },
          { kind: "Field", name: { kind: "Name", value: "original_height" } },
          { kind: "Field", name: { kind: "Name", value: "blurhash" } },
          { kind: "Field", name: { kind: "Name", value: "focal_point" } },
          { kind: "Field", name: { kind: "Name", value: "blocked" } },
          { kind: "Field", name: { kind: "Name", value: "has_error" } },
          { kind: "Field", name: { kind: "Name", value: "size" } },
          { kind: "Field", name: { kind: "Name", value: "versions" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssetWithRelations" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuAsset" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "AssetCore" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "copyrights" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "website" } },
                { kind: "Field", name: { kind: "Name", value: "active" } },
                { kind: "Field", name: { kind: "Name", value: "blocked" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "licenses" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "start" } },
                { kind: "Field", name: { kind: "Name", value: "end" } },
                { kind: "Field", name: { kind: "Name", value: "active" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FairuFileByPathQuery,
  FairuFileByPathQueryVariables
>;
export const FairuFilesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuFiles" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "folder" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFiles" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "folder" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "folder" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "AssetCore" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstItem" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastItem" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssetCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuAsset" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "mime" } },
          { kind: "Field", name: { kind: "Name", value: "alt" } },
          { kind: "Field", name: { kind: "Name", value: "caption" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "copyright_text" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "width" } },
          { kind: "Field", name: { kind: "Name", value: "height" } },
          { kind: "Field", name: { kind: "Name", value: "original_width" } },
          { kind: "Field", name: { kind: "Name", value: "original_height" } },
          { kind: "Field", name: { kind: "Name", value: "blurhash" } },
          { kind: "Field", name: { kind: "Name", value: "focal_point" } },
          { kind: "Field", name: { kind: "Name", value: "blocked" } },
          { kind: "Field", name: { kind: "Name", value: "has_error" } },
          { kind: "Field", name: { kind: "Name", value: "size" } },
          { kind: "Field", name: { kind: "Name", value: "versions" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuFilesQuery, FairuFilesQueryVariables>;
export const FairuMultipleFilesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuMultipleFiles" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "ids" } },
          type: {
            kind: "ListType",
            type: {
              kind: "NonNullType",
              type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuMultipleFiles" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "ids" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ids" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "AssetCore" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssetCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuAsset" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "mime" } },
          { kind: "Field", name: { kind: "Name", value: "alt" } },
          { kind: "Field", name: { kind: "Name", value: "caption" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "copyright_text" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "width" } },
          { kind: "Field", name: { kind: "Name", value: "height" } },
          { kind: "Field", name: { kind: "Name", value: "original_width" } },
          { kind: "Field", name: { kind: "Name", value: "original_height" } },
          { kind: "Field", name: { kind: "Name", value: "blurhash" } },
          { kind: "Field", name: { kind: "Name", value: "focal_point" } },
          { kind: "Field", name: { kind: "Name", value: "blocked" } },
          { kind: "Field", name: { kind: "Name", value: "has_error" } },
          { kind: "Field", name: { kind: "Name", value: "size" } },
          { kind: "Field", name: { kind: "Name", value: "versions" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FairuMultipleFilesQuery,
  FairuMultipleFilesQueryVariables
>;
export const FairuFilesTotalSizeDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuFilesTotalSize" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "ids" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "ID" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFilesTotalSize" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "ids" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ids" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FairuFilesTotalSizeQuery,
  FairuFilesTotalSizeQueryVariables
>;
export const FairuSearchDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuSearch" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "search" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "orderBy" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "orderDirection" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "FairuSortingDirection" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuSearch" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "search" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "search" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "orderBy" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "orderBy" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "orderDirection" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "orderDirection" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "AssetCore" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstItem" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastItem" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "AssetCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuAsset" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "mime" } },
          { kind: "Field", name: { kind: "Name", value: "alt" } },
          { kind: "Field", name: { kind: "Name", value: "caption" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "copyright_text" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "width" } },
          { kind: "Field", name: { kind: "Name", value: "height" } },
          { kind: "Field", name: { kind: "Name", value: "original_width" } },
          { kind: "Field", name: { kind: "Name", value: "original_height" } },
          { kind: "Field", name: { kind: "Name", value: "blurhash" } },
          { kind: "Field", name: { kind: "Name", value: "focal_point" } },
          { kind: "Field", name: { kind: "Name", value: "blocked" } },
          { kind: "Field", name: { kind: "Name", value: "has_error" } },
          { kind: "Field", name: { kind: "Name", value: "size" } },
          { kind: "Field", name: { kind: "Name", value: "versions" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuSearchQuery, FairuSearchQueryVariables>;
export const FairuAllFilesFlatDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuAllFilesFlat" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "afterCursor" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "limit" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuAllFilesFlat" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "afterCursor" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "afterCursor" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "limit" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "entries" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "path" } },
                      { kind: "Field", name: { kind: "Name", value: "size" } },
                      { kind: "Field", name: { kind: "Name", value: "mime" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "isFolder" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "updatedAt" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "nextCursor" } },
                { kind: "Field", name: { kind: "Name", value: "hasMore" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FairuAllFilesFlatQuery,
  FairuAllFilesFlatQueryVariables
>;
export const FairuCopyrightsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuCopyrights" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuCopyrights" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "CopyrightCore" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstItem" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastItem" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "CopyrightCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuCopyright" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "email" } },
          { kind: "Field", name: { kind: "Name", value: "phone" } },
          { kind: "Field", name: { kind: "Name", value: "website" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "blocked" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FairuCopyrightsQuery,
  FairuCopyrightsQueryVariables
>;
export const FairuCopyrightDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuCopyright" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuCopyright" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "CopyrightCore" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "CopyrightCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuCopyright" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "email" } },
          { kind: "Field", name: { kind: "Name", value: "phone" } },
          { kind: "Field", name: { kind: "Name", value: "website" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "blocked" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuCopyrightQuery, FairuCopyrightQueryVariables>;
export const FairuDisksDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuDisks" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuDisks" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "DiskCore" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstItem" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastItem" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DiskCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuDisk" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "path" } },
          { kind: "Field", name: { kind: "Name", value: "pattern" } },
          { kind: "Field", name: { kind: "Name", value: "delete_at_origin" } },
          { kind: "Field", name: { kind: "Name", value: "healthy" } },
          { kind: "Field", name: { kind: "Name", value: "syncing" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuDisksQuery, FairuDisksQueryVariables>;
export const FairuDiskDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuDisk" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuDisk" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "DiskWithCredentials" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DiskCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuDisk" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "path" } },
          { kind: "Field", name: { kind: "Name", value: "pattern" } },
          { kind: "Field", name: { kind: "Name", value: "delete_at_origin" } },
          { kind: "Field", name: { kind: "Name", value: "healthy" } },
          { kind: "Field", name: { kind: "Name", value: "syncing" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DiskWithCredentials" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuDisk" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "FragmentSpread", name: { kind: "Name", value: "DiskCore" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "folder" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "credentials" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "InlineFragment",
                  typeCondition: {
                    kind: "NamedType",
                    name: { kind: "Name", value: "FairuDiskFTPCredentials" },
                  },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "ftp_host" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "ftp_port" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "ftp_username" },
                      },
                    ],
                  },
                },
                {
                  kind: "InlineFragment",
                  typeCondition: {
                    kind: "NamedType",
                    name: { kind: "Name", value: "FairuDiskS3Credentials" },
                  },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "key" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "region" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "bucket" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "endpoint" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "url" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuDiskQuery, FairuDiskQueryVariables>;
export const FairuDiskStatusDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuDiskStatus" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuDiskStatus" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "syncing" } },
                { kind: "Field", name: { kind: "Name", value: "open" } },
                { kind: "Field", name: { kind: "Name", value: "pending" } },
                { kind: "Field", name: { kind: "Name", value: "synced" } },
                { kind: "Field", name: { kind: "Name", value: "failed" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FairuDiskStatusQuery,
  FairuDiskStatusQueryVariables
>;
export const FairuDmcasDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuDmcas" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuDmcas" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "DmcaCore" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstItem" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastItem" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DmcaCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuDmca" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "email" } },
          { kind: "Field", name: { kind: "Name", value: "reply" } },
          { kind: "Field", name: { kind: "Name", value: "reply_send" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuDmcasQuery, FairuDmcasQueryVariables>;
export const FairuDmcaDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuDmca" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuDmca" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "DmcaWithFile" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DmcaCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuDmca" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "email" } },
          { kind: "Field", name: { kind: "Name", value: "reply" } },
          { kind: "Field", name: { kind: "Name", value: "reply_send" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DmcaWithFile" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuDmca" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "FragmentSpread", name: { kind: "Name", value: "DmcaCore" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "file" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuDmcaQuery, FairuDmcaQueryVariables>;
export const FairuFolderDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuFolder" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "folder" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "search" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "globalSearch" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "orderBy" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "orderDirection" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "FairuSortingDirection" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "onlyFolder" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFolder" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "folder" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "folder" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "search" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "search" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "globalSearch" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "globalSearch" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "orderBy" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "orderBy" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "orderDirection" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "orderDirection" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "onlyFolder" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "onlyFolder" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "InlineFragment",
                        typeCondition: {
                          kind: "NamedType",
                          name: { kind: "Name", value: "FairuAsset" },
                        },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "__typename" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "name" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "mime" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "alt" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "url" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "width" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "height" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "blurhash" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "focal_point" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "blocked" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "has_error" },
                            },
                            {
                              kind: "Field",
                              alias: { kind: "Name", value: "assetCreatedAt" },
                              name: { kind: "Name", value: "created_at" },
                            },
                            {
                              kind: "Field",
                              alias: { kind: "Name", value: "assetUpdatedAt" },
                              name: { kind: "Name", value: "updated_at" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "InlineFragment",
                        typeCondition: {
                          kind: "NamedType",
                          name: { kind: "Name", value: "FairuFolder" },
                        },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "__typename" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "name" },
                            },
                            {
                              kind: "Field",
                              name: {
                                kind: "Name",
                                value: "auto_assign_copyright",
                              },
                            },
                            {
                              kind: "Field",
                              alias: { kind: "Name", value: "folderCreatedAt" },
                              name: { kind: "Name", value: "created_at" },
                            },
                            {
                              kind: "Field",
                              alias: { kind: "Name", value: "folderUpdatedAt" },
                              name: { kind: "Name", value: "updated_at" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstItem" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastItem" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuFolderQuery, FairuFolderQueryVariables>;
export const FairuFolderByPathDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuFolderByPath" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "path" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFolderByPath" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "path" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "path" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "FolderWithCopyrights" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "content" },
                  arguments: [
                    {
                      kind: "Argument",
                      name: { kind: "Name", value: "page" },
                      value: { kind: "IntValue", value: "1" },
                    },
                    {
                      kind: "Argument",
                      name: { kind: "Name", value: "perPage" },
                      value: { kind: "IntValue", value: "50" },
                    },
                  ],
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "data" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "InlineFragment",
                              typeCondition: {
                                kind: "NamedType",
                                name: { kind: "Name", value: "FairuAsset" },
                              },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "__typename" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "id" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "name" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "mime" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "url" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "width" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "height" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "blurhash" },
                                  },
                                ],
                              },
                            },
                            {
                              kind: "InlineFragment",
                              typeCondition: {
                                kind: "NamedType",
                                name: { kind: "Name", value: "FairuFolder" },
                              },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "__typename" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "id" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "name" },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "paginatorInfo" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "total" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "hasMorePages" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FolderCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuFolder" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "auto_assign_copyright" },
          },
          {
            kind: "Field",
            alias: { kind: "Name", value: "createdAt" },
            name: { kind: "Name", value: "created_at" },
          },
          {
            kind: "Field",
            alias: { kind: "Name", value: "updatedAt" },
            name: { kind: "Name", value: "updated_at" },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FolderWithCopyrights" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuFolder" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "FolderCore" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "copyrights" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "active" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FairuFolderByPathQuery,
  FairuFolderByPathQueryVariables
>;
export const FairuFolderAllAssetsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuFolderAllAssets" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "path" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "limit" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuFolderByPath" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "path" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "path" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "allAssets" },
                  arguments: [
                    {
                      kind: "Argument",
                      name: { kind: "Name", value: "limit" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "limit" },
                      },
                    },
                  ],
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "mime" } },
                      { kind: "Field", name: { kind: "Name", value: "url" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FairuFolderAllAssetsQuery,
  FairuFolderAllAssetsQueryVariables
>;
export const FairuGalleryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuGallery" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuGallery" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "GalleryWithItems" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "GalleryCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuGallery" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "date" } },
          { kind: "Field", name: { kind: "Name", value: "location" } },
          { kind: "Field", name: { kind: "Name", value: "sorting_direction" } },
          { kind: "Field", name: { kind: "Name", value: "sorting_field" } },
          { kind: "Field", name: { kind: "Name", value: "copyright_text" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "exclude_from_list" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "GalleryWithItems" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuGallery" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "GalleryCore" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "items" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "mime" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "width" } },
                { kind: "Field", name: { kind: "Name", value: "height" } },
                { kind: "Field", name: { kind: "Name", value: "blurhash" } },
                { kind: "Field", name: { kind: "Name", value: "focal_point" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "cover_image" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "width" } },
                { kind: "Field", name: { kind: "Name", value: "height" } },
                { kind: "Field", name: { kind: "Name", value: "blurhash" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "copyrights" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "website" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuGalleryQuery, FairuGalleryQueryVariables>;
export const FairuGalleriesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuGalleries" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tenants" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "ID" },
                },
              },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "from" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "until" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "search" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "orderBy" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "orderDirection" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuGalleries" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "tenants" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tenants" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "from" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "from" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "until" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "until" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "search" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "search" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "orderBy" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "orderBy" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "orderDirection" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "orderDirection" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "GalleryCore" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "cover_image" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "url" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "width" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "height" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "blurhash" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstItem" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastItem" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "GalleryCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuGallery" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "date" } },
          { kind: "Field", name: { kind: "Name", value: "location" } },
          { kind: "Field", name: { kind: "Name", value: "sorting_direction" } },
          { kind: "Field", name: { kind: "Name", value: "sorting_field" } },
          { kind: "Field", name: { kind: "Name", value: "copyright_text" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "exclude_from_list" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuGalleriesQuery, FairuGalleriesQueryVariables>;
export const FairuGalleryItemsPaginatedDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuGalleryItemsPaginated" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "orderBy" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "orderDirection" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuGallery" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "itemsPaginated" },
                  arguments: [
                    {
                      kind: "Argument",
                      name: { kind: "Name", value: "page" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "page" },
                      },
                    },
                    {
                      kind: "Argument",
                      name: { kind: "Name", value: "perPage" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "perPage" },
                      },
                    },
                    {
                      kind: "Argument",
                      name: { kind: "Name", value: "orderBy" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "orderBy" },
                      },
                    },
                    {
                      kind: "Argument",
                      name: { kind: "Name", value: "orderDirection" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "orderDirection" },
                      },
                    },
                  ],
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "data" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "name" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "mime" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "url" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "width" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "height" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "blurhash" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "focal_point" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "alt" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "caption" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "paginatorInfo" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "total" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "count" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "perPage" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "currentPage" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "lastPage" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "hasMorePages" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "firstItem" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "lastItem" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FairuGalleryItemsPaginatedQuery,
  FairuGalleryItemsPaginatedQueryVariables
>;
export const FairuLicensesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuLicenses" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuLicenses" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "LicenseWithRelations" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstItem" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastItem" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "LicenseCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuLicense" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "interval" } },
          { kind: "Field", name: { kind: "Name", value: "default" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "start" } },
          { kind: "Field", name: { kind: "Name", value: "end" } },
          { kind: "Field", name: { kind: "Name", value: "days" } },
          { kind: "Field", name: { kind: "Name", value: "replace_license" } },
          { kind: "Field", name: { kind: "Name", value: "replace_date" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "LicenseWithRelations" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuLicense" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "LicenseCore" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "copyright" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replace_license_entry" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replaced_by_license_entry" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuLicensesQuery, FairuLicensesQueryVariables>;
export const FairuLicenseDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuLicense" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuLicense" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "LicenseWithRelations" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "LicenseCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuLicense" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "interval" } },
          { kind: "Field", name: { kind: "Name", value: "default" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "start" } },
          { kind: "Field", name: { kind: "Name", value: "end" } },
          { kind: "Field", name: { kind: "Name", value: "days" } },
          { kind: "Field", name: { kind: "Name", value: "replace_license" } },
          { kind: "Field", name: { kind: "Name", value: "replace_date" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "LicenseWithRelations" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuLicense" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "LicenseCore" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "copyright" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replace_license_entry" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replaced_by_license_entry" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuLicenseQuery, FairuLicenseQueryVariables>;
export const FairuRakuCredentialsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuRakuCredentials" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuRakuCredentials" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "RakuCredentialCore" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "RakuCredentialCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuRakuCredential" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "access_key_id" } },
          { kind: "Field", name: { kind: "Name", value: "bucket" } },
          { kind: "Field", name: { kind: "Name", value: "permissions" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "last_used_at" } },
          { kind: "Field", name: { kind: "Name", value: "expires_at" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FairuRakuCredentialsQuery,
  FairuRakuCredentialsQueryVariables
>;
export const FairuRolesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuRoles" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuRoles" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "RoleCore" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstItem" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastItem" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "RoleCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuRole" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "permissions" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuRolesQuery, FairuRolesQueryVariables>;
export const FairuRoleDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuRole" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuRole" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "RoleCore" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "RoleCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuRole" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "permissions" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuRoleQuery, FairuRoleQueryVariables>;
export const FairuTenantDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuTenant" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuTenant" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "TenantWithAvatar" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TenantCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuTenant" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "use_ai" } },
          { kind: "Field", name: { kind: "Name", value: "use_ai_onupload" } },
          { kind: "Field", name: { kind: "Name", value: "ai_language" } },
          { kind: "Field", name: { kind: "Name", value: "force_file_alt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "force_file_description" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "force_file_caption" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "force_filce_copyright" },
          },
          { kind: "Field", name: { kind: "Name", value: "force_file_policy" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "block_files_with_error" },
          },
          { kind: "Field", name: { kind: "Name", value: "force_license" } },
          { kind: "Field", name: { kind: "Name", value: "custom_domain" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "custom_domain_verified" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "custom_domain_status" },
          },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
          { kind: "Field", name: { kind: "Name", value: "trial_ends_at" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "TenantWithAvatar" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuTenant" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "TenantCore" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "avatar" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "width" } },
                { kind: "Field", name: { kind: "Name", value: "height" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuTenantQuery, FairuTenantQueryVariables>;
export const FairuHealthCheckDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuHealthCheck" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuHealthCheck" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "version" } },
                { kind: "Field", name: { kind: "Name", value: "healthy" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FairuHealthCheckQuery,
  FairuHealthCheckQueryVariables
>;
export const FairuSupportedDomainsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuSupportedDomains" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuSupportedDomains" },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  FairuSupportedDomainsQuery,
  FairuSupportedDomainsQueryVariables
>;
export const FairuUsersDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuUsers" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuUsers" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "UserCore" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstItem" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastItem" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "UserCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuUser" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "email" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "owner" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuUsersQuery, FairuUsersQueryVariables>;
export const FairuUserDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuUser" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuUser" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "UserCore" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "UserCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuUser" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "email" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "owner" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuUserQuery, FairuUserQueryVariables>;
export const FairuWorkflowsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuWorkflows" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "perPage" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuWorkflows" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "page" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "page" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "perPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "perPage" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "data" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "WorkflowCore" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "paginatorInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "total" } },
                      { kind: "Field", name: { kind: "Name", value: "count" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "perPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currentPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastPage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hasMorePages" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstItem" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastItem" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "WorkflowCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuWorkflow" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "has_error" } },
          { kind: "Field", name: { kind: "Name", value: "last_at" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuWorkflowsQuery, FairuWorkflowsQueryVariables>;
export const FairuWorkflowDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FairuWorkflow" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "fairuWorkflow" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "WorkflowCore" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "WorkflowCore" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "FairuWorkflow" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "active" } },
          { kind: "Field", name: { kind: "Name", value: "status" } },
          { kind: "Field", name: { kind: "Name", value: "has_error" } },
          { kind: "Field", name: { kind: "Name", value: "last_at" } },
          { kind: "Field", name: { kind: "Name", value: "created_at" } },
          { kind: "Field", name: { kind: "Name", value: "updated_at" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FairuWorkflowQuery, FairuWorkflowQueryVariables>;
