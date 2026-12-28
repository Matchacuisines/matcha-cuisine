
/**
 * Matcha Cuisine — Staff Permission Registry
 *
 * Discord is the source of truth for staff roles.
 * Permissions are additive across verified, active roles.
 * Role hierarchy does NOT automatically grant permissions.
 *
 * IMPORTANT:
 * This file defines permissions; it does not authenticate users.
 * Always enforce access on the server before protected operations.
 */

export const STAFF_ROLE_IDS = {
  OWNER: "1586836895361405029",
  MOD_TEAM: "1586860997241733181",
  ALL_CHEFS: "1586871934149333002",
  CHEF_OVERSIGHT: "1586871892252299315",
} as const;

export type StaffRoleKey = keyof typeof STAFF_ROLE_IDS;

export const STAFF_ROLES = {
  OWNER: {
    id: STAFF_ROLE_IDS.OWNER,
    name: "Owner",
    rank: 100,
  },
  MOD_TEAM: {
    id: STAFF_ROLE_IDS.MOD_TEAM,
    name: "Mod Team",
    rank: 80,
  },
  CHEF_OVERSIGHT: {
    id: STAFF_ROLE_IDS.CHEF_OVERSIGHT,
    name: "Chef Oversight",
    rank: 60,
  },
  ALL_CHEFS: {
    id: STAFF_ROLE_IDS.ALL_CHEFS,
    name: "All Chefs",
    rank: 40,
  },
} as const;

export const PERMISSIONS = [
  // Dashboard and orders
  "dashboard.view",
  "orders.view",
  "orders.view_assigned",
  "orders.view_unassigned",
  "orders.view_chef_details",
  "orders.view_all_details",
  "orders.view_own_history",
  "orders.claim",
  "orders.update_progress",
  "orders.assign",
  "orders.reassign",
  "orders.edit",
  "orders.cancel",

  // Member profiles
  "members.view",
  "members.manage",
  "members.edit_profile",
  "members.manage_accounts",

  // Staff management
  "staff.view",
  "staff.view_chef_profiles",
  "staff.manage",
  "staff.assign_roles",
  "staff.manage_status",
  "staff.suspend",
  "staff.view_audit_log",

  // Roles and permission configuration
  "roles.create",
  "roles.edit",
  "roles.delete",
  "roles.assign",
  "permissions.configure",
  "permissions.override",
  "discord.mappings.configure",

  // Account linking and system security
  "staff.link_account",
  "staff.verify_identity",
  "settings.view",
  "settings.manage",
  "security.manage",
  "audit.retention.configure",
] as const;

export type Permission = (typeof PERMISSIONS)[number];

const ALL_PERMISSIONS: readonly Permission[] = PERMISSIONS;

const ROLE_PERMISSIONS: Record<StaffRoleKey, readonly Permission[]> = {
  OWNER: ALL_PERMISSIONS,

  MOD_TEAM: [
    "dashboard.view",
    "orders.view",
    "orders.view_assigned",
    "orders.view_unassigned",
    "orders.view_all_details",
    "orders.view_own_history",
    "orders.claim",
    "orders.update_progress",
    "orders.assign",
    "orders.reassign",
    "orders.edit",
    "orders.cancel",

    "members.view",
    "members.manage",
    "members.edit_profile",
    "members.manage_accounts",

    "staff.view",
    "staff.manage",
    "staff.assign_roles",
    "staff.manage_status",
    "staff.suspend",
    "staff.view_audit_log",
  ],

  ALL_CHEFS: [
    "dashboard.view",
    "orders.view",
    "orders.view_assigned",
    "orders.view_unassigned",
    "orders.view_own_history",
    "orders.claim",
    "orders.update_progress",
    "orders.view_chef_details",
    "staff.link_account",
  ],

  CHEF_OVERSIGHT: [
    "dashboard.view",
    "orders.view",
    "orders.view_assigned",
    "orders.view_unassigned",
    "orders.view_chef_details",
    "orders.assign",
    "orders.reassign",
    "staff.view_chef_profiles",
  ],
};

export interface VerifiedStaffAccess {
  /** Discord user ID verified against the signed-in account. */
  discordUserId: string;

  /** Role IDs confirmed from Discord, never supplied by the browser. */
  discordRoleIds: string[];

  /** Must be true only after server-side identity verification. */
  identityVerified: boolean;

  /** Must be true only when the staff record is active. */
  active: boolean;

  /** Set when the account has been suspended. */
  suspended: boolean;
}

/**
 * Convert Discord role IDs into known Matcha staff role keys.
 * Unknown Discord roles grant no permissions.
 */
export function getStaffRoleKeys(
  discordRoleIds: readonly string[],
): StaffRoleKey[] {
  const assigned = new Set(discordRoleIds);

  return (
    Object.keys(STAFF_ROLE_IDS) as StaffRoleKey[]
  ).filter((key) => assigned.has(STAFF_ROLE_IDS[key]));
}

/**
 * Return the union of permissions for the supplied known roles.
 * This function does not verify identity or active status.
 * Call it only after secure server-side verification.
 */
export function getRolePermissions(
  roleKeys: readonly StaffRoleKey[],
): Set<Permission> {
  const permissions = new Set<Permission>();

  for (const roleKey of roleKeys) {
    for (const permission of ROLE_PERMISSIONS[roleKey]) {
      permissions.add(permission);
    }
  }

  return permissions;
}

/**
 * Fail closed unless the account is active, verified,
 * and not suspended.
 */
export function canAccessStaffSystem(
  staff: VerifiedStaffAccess | null,
): boolean {
  if (!staff) return false;

  return (
    staff.identityVerified &&
    staff.active &&
    !staff.suspended &&
    staff.discordUserId.trim().length > 0
  );
}

/**
 * Check one permission against a verified staff record.
 * An unknown or unassigned role grants nothing.
 */
export function hasPermission(
  staff: VerifiedStaffAccess | null,
  permission: Permission,
): boolean {
  if (!staff || !canAccessStaffSystem(staff)) return false;

  const roleKeys = getStaffRoleKeys(staff.discordRoleIds);

  if (roleKeys.length === 0) return false;

  return getRolePermissions(roleKeys).has(permission);
}

/**
 * Only an existing, verified Owner can change Owner access.
 * This helper is an additional policy check, not a substitute
 * for verifying the actor's actual Discord roles on the server.
 */
export function canManageOwnerAccess(
  actor: VerifiedStaffAccess | if (!actor || !canAccessStaffSystem(actor)) return false;,
): boolean {
  if (!canAccessStaffSystem(actor)) return false;

  return actor.discordRoleIds.includes(STAFF_ROLE_IDS.OWNER);
}

/**
 * Owner-only actions must not be granted by combining
 * permissions from other roles.
 */
export function isOwner(
  staff: VerifiedStaffAccess | if (!staff || !canAccessStaffSystem(staff)) return false;,
): boolean {
  if (!canAccessStaffSystem(staff)) return false;

  return staff.discordRoleIds.includes(STAFF_ROLE_IDS.OWNER);
}

/**
 * Explicit restrictions for staff-management operations.
 * Mod Team may manage non-Owner staff, but cannot modify
 * Owner access or configure the security system.
 */
export function canManageStaffRole(
  actor: VerifiedStaffAccess | null,
  targetRoleId: string,
): boolean {
  if (!canAccessStaffSystem(actor)) return false;

  if (targetRoleId === STAFF_ROLE_IDS.OWNER) {
    return isOwner(actor);
  }

  return (
    isOwner(actor) ||
    hasPermission(actor, "staff.assign_roles")
  );
}

/**
 * Only Owners can configure role definitions, permissions,
 * Discord mappings, security settings, and audit retention.
 */
export function canConfigureSecurity(
  actor: VerifiedStaffAccess | null,
): boolean {
  return isOwner(actor);
}
