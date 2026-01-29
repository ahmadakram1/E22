<?php
declare(strict_types=1);

session_start();

if (!empty($_SESSION['admin_id'])) {
    header('Location: ../admin/categories.php');
    exit;
}

$error = $_GET['error'] ?? '';
$savedEmail = $_COOKIE['admin_email'] ?? '';
$rememberChecked = $savedEmail !== '';
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Login</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f6f6f6;
        }
        .login-card {
            max-width: 360px;
            margin: 80px auto;
            padding: 24px;
            background: #fff;
            border-radius: 8px;
            box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
        }
        .login-logo {
            display: flex;
            justify-content: center;
            margin-bottom: 16px;
        }
        .login-logo img {
            max-width: 140px;
            height: auto;
        }
        .login-card h1 {
            margin: 0 0 16px;
            font-size: 22px;
        }
        .login-card label {
            display: block;
            margin: 12px 0 6px;
            font-size: 14px;
        }
        .login-card input {
            width: 100%;
            padding: 10px;
            border: 1px solid #ccc;
            border-radius: 6px;
            box-sizing: border-box;
        }
        .login-card button {
            width: 100%;
            margin-top: 16px;
            padding: 10px;
            border: 0;
            background: #111;
            color: #fff;
            border-radius: 6px;
            cursor: pointer;
        }
        .remember-row {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-top: 12px;
        }
        .remember-row input {
            width: auto;
        }
        .error {
            color: #b00020;
            background: #fde7ea;
            padding: 8px 10px;
            border-radius: 6px;
            margin-bottom: 12px;
            font-size: 13px;
        }
    </style>
</head>
<body>
    <div class="login-card">
        <div class="login-logo">
            <img src="../images/e22Logo.png" alt="E22 Cafe">
        </div>
        <h1>Admin Login</h1>
        <?php if ($error === '1'): ?>
            <div class="error">Invalid email or password.</div>
        <?php elseif ($error === '2'): ?>
            <div class="error">Please enter your email and password.</div>
        <?php endif; ?>
        <form method="POST" action="../api/login.php" autocomplete="off">
            <label for="email">Email</label>
            <input id="email" name="email" type="email" value="<?php echo htmlspecialchars($savedEmail); ?>" required>
            <label for="password">Password</label>
            <input id="password" name="password" type="password" required>
            <div class="remember-row">
                <input id="remember" name="remember" type="checkbox" value="1" <?php echo $rememberChecked ? 'checked' : ''; ?>>
                <label for="remember">Remember me</label>
            </div>
            <button type="submit">Sign in</button>
        </form>
    </div>
</body>
</html>
