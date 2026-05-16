-- Insert default roles
INSERT INTO roles (name, description) VALUES 
('ADMIN', 'Administrator - Full access'),
('GESTIONNAIRE', 'Product Manager - Can manage products and categories'),
('EMPLOYEE', 'Employee - Limited access');

-- Insert permissions
INSERT INTO permissions (code, description) VALUES
('CREATE_PRODUCT', 'Create products'),
('READ_PRODUCT', 'View products'),
('UPDATE_PRODUCT', 'Update products'),
('DELETE_PRODUCT', 'Delete products'),
('CREATE_CATEGORY', 'Create categories'),
('READ_CATEGORY', 'View categories'),
('UPDATE_CATEGORY', 'Update categories'),
('DELETE_CATEGORY', 'Delete categories'),
('MANAGE_INVENTORY', 'Manage inventory movements'),
('MANAGE_USERS', 'Manage users'),
('VIEW_REPORTS', 'View reports');

-- Assign permissions to ADMIN role
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r, permissions p
WHERE r.name = 'ADMIN';

-- Assign permissions to GESTIONNAIRE role
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r, permissions p
WHERE r.name = 'GESTIONNAIRE' AND p.code IN (
    'CREATE_PRODUCT', 'READ_PRODUCT', 'UPDATE_PRODUCT', 
    'CREATE_CATEGORY', 'READ_CATEGORY', 'UPDATE_CATEGORY',
    'MANAGE_INVENTORY', 'VIEW_REPORTS'
);

-- Assign permissions to EMPLOYEE role
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r, permissions p
WHERE r.name = 'EMPLOYEE' AND p.code IN (
    'READ_PRODUCT', 'READ_CATEGORY', 'VIEW_REPORTS'
);
