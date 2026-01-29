<?php
declare(strict_types=1);

session_start();

require_once __DIR__ . '/../config/db.php';

$email = trim($_POST['email'] ?? '');
$password = $_POST['password'] ?? '';
$remember = ($_POST['remember'] ?? '') === '1';

if ($email === '' || $password === '') {
    header('Location: ../admin/login.php?error=2');
    exit;
}

$stmt = $pdo->prepare('SELECT id, email, password_hash FROM admins WHERE email = :email LIMIT 1');
$stmt->execute(['email' => $email]);
$admin = $stmt->fetch();

if (!$admin || !password_verify($password, $admin['password_hash'])) {
    header('Location: ../admin/login.php?error=1');
    exit;
}

session_regenerate_id(true);
$_SESSION['admin_id'] = $admin['id'];
$_SESSION['admin_email'] = $admin['email'];

if ($remember) {
    setcookie('admin_email', $email, time() + 60 * 60 * 24 * 30, '/');
} else {
    setcookie('admin_email', '', time() - 3600, '/');
}

header('Location: ../admin/categories.php');
exit;
