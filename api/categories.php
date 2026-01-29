<?php
declare(strict_types=1);

session_start();

require_once __DIR__ . '/../config/db.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    header('Content-Type: application/json; charset=utf-8');
    $stmt = $pdo->query('SELECT id, name, name_ar, image FROM categories ORDER BY name');
    echo json_encode($stmt->fetchAll(), JSON_UNESCAPED_UNICODE);
    exit;
}

if (empty($_SESSION['admin_id'])) {
    header('Location: ../admin/login.php');
    exit;
}

$action = $_POST['action'] ?? '';

function redirect_with(string $query): void
{
    header('Location: ../admin/categories.php' . $query);
    exit;
}

function handle_image_upload(array $file): string
{
    if (!isset($file['tmp_name']) || $file['error'] !== UPLOAD_ERR_OK) {
        return '';
    }

    $uploadsDir = dirname(__DIR__) . '/uploads/categories';
    if (!is_dir($uploadsDir)) {
        mkdir($uploadsDir, 0755, true);
    }

    $originalName = basename($file['name']);
    $extension = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));
    $allowed = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
    if (!in_array($extension, $allowed, true)) {
        return '';
    }

    $filename = uniqid('cat_', true) . '.' . $extension;
    $targetPath = $uploadsDir . '/' . $filename;

    if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
        return '';
    }

    return $filename;
}

function category_image_path(?string $image): string
{
    if (!$image) {
        return '';
    }
    if (str_starts_with($image, 'uploads/')) {
        return dirname(__DIR__) . '/' . $image;
    }
    if (str_starts_with($image, '/uploads/')) {
        return dirname(__DIR__) . $image;
    }
    return dirname(__DIR__) . '/uploads/categories/' . ltrim($image, '/');
}

if ($action === 'add') {
    $name = trim($_POST['name'] ?? '');
    $nameAr = trim($_POST['name_ar'] ?? '');
    if ($name === '') {
        redirect_with('?error=1');
    }
    $nameAr = $nameAr === '' ? $name : $nameAr;

    $imagePath = '';
    if (!empty($_FILES['image']['name'])) {
        $imagePath = handle_image_upload($_FILES['image']);
        if ($imagePath === '') {
            redirect_with('?error=2');
        }
    }

    $stmt = $pdo->prepare('INSERT INTO categories (name, name_ar, image) VALUES (:name, :name_ar, :image)');
    $stmt->execute([
        'name' => $name,
        'name_ar' => $nameAr,
        'image' => $imagePath ?: null,
    ]);

    redirect_with('?success=1');
}

if ($action === 'edit') {
    $id = (int) ($_POST['id'] ?? 0);
    $name = trim($_POST['name'] ?? '');
    $nameAr = trim($_POST['name_ar'] ?? '');
    if ($id === 0 || $name === '') {
        redirect_with('?error=1');
    }
    $nameAr = $nameAr === '' ? null : $nameAr;

    $imagePath = '';
    if (!empty($_FILES['image']['name'])) {
        $imagePath = handle_image_upload($_FILES['image']);
        if ($imagePath === '') {
            redirect_with('?error=2');
        }
    }

    if ($imagePath !== '') {
        $stmt = $pdo->prepare('UPDATE categories SET name = :name, name_ar = COALESCE(:name_ar, name_ar), image = :image WHERE id = :id');
        $stmt->execute([
            'name' => $name,
            'name_ar' => $nameAr,
            'image' => $imagePath,
            'id' => $id,
        ]);
    } else {
        $stmt = $pdo->prepare('UPDATE categories SET name = :name, name_ar = COALESCE(:name_ar, name_ar) WHERE id = :id');
        $stmt->execute([
            'name' => $name,
            'name_ar' => $nameAr,
            'id' => $id,
        ]);
    }

    redirect_with('?success=1');
}

if ($action === 'delete') {
    $id = (int) ($_POST['id'] ?? 0);
    if ($id === 0) {
        redirect_with('?error=1');
    }

    $stmt = $pdo->prepare('SELECT image FROM categories WHERE id = :id');
    $stmt->execute(['id' => $id]);
    $image = $stmt->fetchColumn();

    try {
        $deleteStmt = $pdo->prepare('DELETE FROM categories WHERE id = :id');
        $deleteStmt->execute(['id' => $id]);
    } catch (PDOException $e) {
        redirect_with('?error=3');
    }

    if ($image) {
        $path = category_image_path((string) $image);
        if (is_file($path)) {
            unlink($path);
        }
    }

    redirect_with('?success=2');
}

redirect_with('?error=1');
