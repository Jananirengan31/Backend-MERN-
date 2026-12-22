import { getItems, saveItems } from './storageService.js';

export const AUDIT_STORAGE_KEY = 'revtrust_auditlogs_v2';
export const USERS_STORAGE_KEY = 'revtrust_users_v2';
export const SESSION_STORAGE_KEY = 'revtrust_session';

// Specific credentials for Administration vs regular Customer demo access
const ADMIN_EMAIL = 'admin@revtrust.demo';
const ADMIN_PASSWORD = 'RevAdmin@2026';

const BASE_ACCOUNTS = [
  {
    id: 'acc-customer-demo',
    name: 'Demo Customer',
    email: 'customer@revtrust.demo',
    password: 'demo123',
    role: 'customer',
    status: 'Active',
    createdAt: 'Built-in',
  },
  {
    id: 'acc-admin-primary',
    name: 'RevTrust Administrator',
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    role: 'admin',
    status: 'Active',
    createdAt: 'Built-in',
  },
];

export function appendAuditLog({ action, module, actor, details = '', status = 'Completed' }) {
  const logs = getItems(AUDIT_STORAGE_KEY, []);
  const entry = {
    id: `audit-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    action,
    module,
    actor: actor || 'System',
    details,
    status,
  };
  saveItems(AUDIT_STORAGE_KEY, [entry, ...logs].slice(0, 100));
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('revtrust-audit-updated'));
  }
  return entry;
}

export function getRegisteredUsers() {
  const customUsers = getItems(USERS_STORAGE_KEY, []);
  return [...BASE_ACCOUNTS, ...customUsers];
}

export function updateUserAccountStatus(email, nextStatus, actor = 'RevTrust Administrator') {
  if (email.toLowerCase() === ADMIN_EMAIL) {
    throw new Error('The primary Administrator account cannot be disabled.');
  }
  const customUsers = getItems(USERS_STORAGE_KEY, []);
  const overrides = getItems('revtrust_user_status_overrides', {});
  overrides[email.toLowerCase()] = nextStatus;
  saveItems('revtrust_user_status_overrides', overrides);

  const updatedCustom = customUsers.map((u) =>
    u.email.toLowerCase() === email.toLowerCase() ? { ...u, status: nextStatus } : u
  );
  saveItems(USERS_STORAGE_KEY, updatedCustom);

  appendAuditLog({
    action: `Account ${nextStatus}`,
    module: 'User Management',
    actor,
    details: `${email} marked as ${nextStatus}`,
    status: 'Completed',
  });
}

export function getUserEffectiveStatus(user) {
  const overrides = getItems('revtrust_user_status_overrides', {});
  return overrides[user.email.toLowerCase()] || user.status || 'Active';
}

export const registerUser = (user) => {
  const email = String(user.email || '').trim().toLowerCase();
  const name = String(user.name || '').trim();
  const password = String(user.password || '');

  if (!name || !email || password.length < 6) {
    throw new Error('Please provide name, email, and a password of at least 6 characters.');
  }
  if (email === ADMIN_EMAIL) {
    throw new Error('This email is reserved for Administration.');
  }

  const allUsers = getRegisteredUsers();
  if (allUsers.some((x) => x.email.toLowerCase() === email)) {
    throw new Error('An account with this email already exists.');
  }

  const newUser = {
    id: `user-${Date.now()}`,
    name,
    email,
    password,
    role: 'customer',
    status: 'Active',
    createdAt: new Date().toISOString(),
  };

  const customUsers = getItems(USERS_STORAGE_KEY, []);
  saveItems(USERS_STORAGE_KEY, [...customUsers, newUser]);

  appendAuditLog({
    action: 'Customer Registered',
    module: 'Auth',
    actor: name,
    details: `Registered customer account (${email})`,
    status: 'Completed',
  });

  return newUser;
};

export const loginUser = (email, password, { expectedRole = null } = {}) => {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const allUsers = getRegisteredUsers();
  const found = allUsers.find(
    (x) => x.email.toLowerCase() === cleanEmail && x.password === password
  );

  if (!found) {
    if (expectedRole === 'admin' || cleanEmail === ADMIN_EMAIL) {
      appendAuditLog({
        action: 'Admin Login Failed',
        module: 'Security',
        actor: cleanEmail || 'Unknown',
        details: 'Invalid administrator credentials entered',
        status: 'Blocked',
      });
    }
    throw new Error(
      expectedRole === 'admin'
        ? 'Invalid administrator email or specific admin password.'
        : 'Email or password is incorrect.'
    );
  }

  if (expectedRole && found.role !== expectedRole) {
    throw new Error(
      expectedRole === 'admin'
        ? 'Only Administration accounts can sign in here.'
        : 'Please use the Administrator Sign In tab for admin access.'
    );
  }

  const effectiveStatus = getUserEffectiveStatus(found);
  if (effectiveStatus === 'Disabled') {
    throw new Error('This account has been disabled by an administrator.');
  }

  const sessionUser = {
    id: found.id,
    name: found.name,
    email: found.email,
    role: found.role,
    signedInAt: new Date().toISOString(),
  };

  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionUser));

  appendAuditLog({
    action: found.role === 'admin' ? 'Admin Signed In' : 'Customer Signed In',
    module: 'Auth',
    actor: found.name,
    details: `${found.email} (${found.role})`,
    status: 'Completed',
  });

  return sessionUser;
};

export const verifyAndUnlockAdmin = (password) => {
  if (password !== ADMIN_PASSWORD) {
    appendAuditLog({
      action: 'Admin Unlock Failed',
      module: 'Security',
      actor: 'Current Session',
      details: 'Incorrect administrator password attempted',
      status: 'Blocked',
    });
    throw new Error('Incorrect administrator password.');
  }

  const sessionUser = {
    id: 'acc-admin-primary',
    name: 'RevTrust Administrator',
    email: ADMIN_EMAIL,
    role: 'admin',
    signedInAt: new Date().toISOString(),
  };
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionUser));

  appendAuditLog({
    action: 'Admin Workspace Unlocked',
    module: 'Security',
    actor: sessionUser.name,
    details: 'Elevated session using specific administrator password',
    status: 'Completed',
  });

  return sessionUser;
};

export const logoutUser = (actor) => {
  if (actor) {
    appendAuditLog({
      action: 'User Signed Out',
      module: 'Auth',
      actor,
      details: 'Session ended',
      status: 'Completed',
    });
  }
  localStorage.removeItem(SESSION_STORAGE_KEY);
};
