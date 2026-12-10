<?php
session_start();
require_once __DIR__ . '/../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../index.php');
    exit;
}

$email    = strtolower(trim($_POST['email'] ?? ''));
$password = $_POST['password'] ?? '';

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $_SESSION['auth_error'] = 'يرجى إدخال بريد إلكتروني صحيح.';
    $_SESSION['auth_mode']  = 'register';
    header('Location: ../index.php');
    exit;
}

$hasLetter = preg_match('/[\p{L}]/u', $password);
$hasNumber = preg_match('/[0-9]/', $password);

if (!$hasLetter || !$hasNumber) {
    $_SESSION['auth_error'] = 'كلمة المرور يجب أن تحتوي على حروف وأرقام.';
    $_SESSION['auth_mode']  = 'register';
    header('Location: ../index.php');
    exit;
}

$checkStmt = $pdo->prepare('SELECT email FROM users WHERE email = :email LIMIT 1');
$checkStmt->execute(['email' => $email]);

if ($checkStmt->fetch()) {
    $_SESSION['auth_error'] = 'هذا البريد الإلكتروني مسجل مسبقاً.';
    $_SESSION['auth_mode']  = 'register';
    header('Location: ../index.php');
    exit;
}

$derivedName  = strstr($email, '@', true) ?: 'User';
$passwordHash = password_hash($password, PASSWORD_DEFAULT);

$insertStmt = $pdo->prepare(
    'INSERT INTO users (name, email, password) VALUES (:name, :email, :password)'
);
$insertStmt->execute([
    'name'     => $derivedName,
    'email'    => $email,
    'password' => $passwordHash,
]);

$_SESSION['user_email']   = $email;
$_SESSION['user_name']    = $derivedName;
$_SESSION['auth_success'] = 'تم إنشاء حسابك بنجاح!';

header('Location: ../index.php');
exit;