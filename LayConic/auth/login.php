<?php
session_start();
require_once __DIR__ . '/../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../index.php');
    exit;
}

$email    = strtolower(trim($_POST['email'] ?? ''));
$password = $_POST['password'] ?? '';

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || $password === '') {
    $_SESSION['auth_error'] = 'يرجى إدخال البريد الإلكتروني وكلمة المرور.';
    $_SESSION['auth_mode']  = 'login';
    header('Location: ../index.php');
    exit;
}

$stmt = $pdo->prepare('SELECT name, email, password FROM users WHERE email = :email LIMIT 1');
$stmt->execute(['email' => $email]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, $user['password'])) {
    $_SESSION['auth_error'] = 'البريد الإلكتروني أو كلمة المرور غير صحيحة.';
    $_SESSION['auth_mode']  = 'login';
    header('Location: ../index.php');
    exit;
}

$_SESSION['user_email']   = $user['email'];
$_SESSION['user_name']    = $user['name'];
$_SESSION['auth_success'] = 'تم تسجيل الدخول بنجاح!';

header('Location: ../index.php');
exit;