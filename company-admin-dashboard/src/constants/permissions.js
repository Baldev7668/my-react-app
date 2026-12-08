
import { ROLES } from "./roles";

// Project ki saari permissions
export const PERMISSIONS = {
  DASHBOARD_VIEW: "dashboard:view",

  USERS_VIEW: "users:view",
  USERS_CREATE: "users:create",
  USERS_EDIT: "users:edit",
  USERS_DELETE: "users:delete",

  DOCUMENTS_VIEW: "documents:view",

  SETTINGS_VIEW: "settings:view",
};

// Har role ko kaunsi permissions milengi
export const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: [
    PERMISSIONS.DASHBOARD_VIEW,

    PERMISSIONS.USERS_VIEW,
    PERMISSIONS.USERS_CREATE,
    PERMISSIONS.USERS_EDIT,
    PERMISSIONS.USERS_DELETE,

    PERMISSIONS.DOCUMENTS_VIEW,
    PERMISSIONS.SETTINGS_VIEW,
  ],

  [ROLES.USER]: [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.DOCUMENTS_VIEW,
  ],
};

// Check karo ki user ke paas permission hai ya nahi
export const hasPermission = (user, permission) => {
  // Agar user ya role nahi hai toh access nahi milega
  if (!user?.role) {
    return false;
  }

  // User ke role ki permissions nikalo
  const userPermissions = ROLE_PERMISSIONS[user.role] || [];

  // Check karo required permission available hai ya nahi
  return userPermissions.includes(permission);
};
