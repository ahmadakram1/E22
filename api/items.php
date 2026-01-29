<?php
declare(strict_types=1);

session_start();

require_once __DIR__ . '/../config/db.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    header('Content-Type: application/json; charset=utf-8');
    $stmt = $pdo->query('SELECT id, category_id, name, name_ar, price, description, description_ar, image FROM items ORDER BY id DESC');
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
    header('Location: ../admin/items.php' . $query);
    exit;
}

function is_valid_category(PDO $pdo, int $categoryId): bool
{
    $stmt = $pdo->prepare('SELECT id FROM categories WHERE id = :id');
    $stmt->execute(['id' => $categoryId]);
    return (bool) $stmt->fetchColumn();
}

function handle_image_upload(array $file): string
{
    if (!isset($file['tmp_name']) || $file['error'] !== UPLOAD_ERR_OK) {
        return '';
    }

    $uploadsDir = dirname(__DIR__) . '/uploads/items';
    if (!is_dir($uploadsDir)) {
        mkdir($uploadsDir, 0755, true);
    }

    $originalName = basename($file['name']);
    $extension = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));
    $allowed = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
    if (!in_array($extension, $allowed, true)) {
        return '';
    }

    $filename = uniqid('item_', true) . '.' . $extension;
    $targetPath = $uploadsDir . '/' . $filename;

    if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
        return '';
    }

    return 'uploads/items/' . $filename;
}

if ($action === 'add') {
    $name = trim($_POST['name'] ?? '');
    $nameAr = trim($_POST['name_ar'] ?? '');
    $price = $_POST['price'] ?? '';
    $description = trim($_POST['description'] ?? '');
    $descriptionAr = trim($_POST['description_ar'] ?? '');
    $categoryId = (int) ($_POST['category_id'] ?? 0);

    if ($name === '' || $price === '' || $description === '' || $categoryId === 0) {
        redirect_with('?error=1');
    }
    if (!is_valid_category($pdo, $categoryId)) {
        redirect_with('?error=3');
    }
    $nameAr = $nameAr === '' ? $name : $nameAr;
    $descriptionAr = $descriptionAr === '' ? $description : $descriptionAr;

    $imagePath = handle_image_upload($_FILES['image'] ?? []);
    if ($imagePath === '') {
        redirect_with('?error=2');
    }

    $stmt = $pdo->prepare(
        'INSERT INTO items (category_id, name, name_ar, price, description, description_ar, image)
         VALUES (:category_id, :name, :name_ar, :price, :description, :description_ar, :image)'
    );
    $stmt->execute([
        'category_id' => $categoryId,
        'name' => $name,
        'name_ar' => $nameAr,
        'price' => $price,
        'description' => $description,
        'description_ar' => $descriptionAr,
        'image' => $imagePath,
    ]);

    redirect_with('?success=1');
}

if ($action === 'edit') {
    $id = (int) ($_POST['id'] ?? 0);
    $name = trim($_POST['name'] ?? '');
    $nameAr = trim($_POST['name_ar'] ?? '');
    $price = $_POST['price'] ?? '';
    $description = trim($_POST['description'] ?? '');
    $descriptionAr = trim($_POST['description_ar'] ?? '');
    $categoryId = (int) ($_POST['category_id'] ?? 0);

    if ($id === 0 || $name === '' || $price === '' || $description === '' || $categoryId === 0) {
        redirect_with('?error=1');
    }
    if (!is_valid_category($pdo, $categoryId)) {
        redirect_with('?error=3');
    }
    $nameAr = $nameAr === '' ? null : $nameAr;
    $descriptionAr = $descriptionAr === '' ? null : $descriptionAr;

    $imagePath = '';
    if (!empty($_FILES['image']['name'])) {
        $imagePath = handle_image_upload($_FILES['image']);
        if ($imagePath === '') {
            redirect_with('?error=2');
        }
    }

    if ($imagePath !== '') {
        $stmt = $pdo->prepare(
            'UPDATE items
             SET category_id = :category_id,
                 name = :name,
                 name_ar = COALESCE(:name_ar, name_ar),
                 price = :price,
                 description = :description,
                 description_ar = COALESCE(:description_ar, description_ar),
                 image = :image
             WHERE id = :id'
        );
        $stmt->execute([
            'category_id' => $categoryId,
            'name' => $name,
            'name_ar' => $nameAr,
            'price' => $price,
            'description' => $description,
            'description_ar' => $descriptionAr,
            'image' => $imagePath,
            'id' => $id,
        ]);
    } else {
        $stmt = $pdo->prepare(
            'UPDATE items
             SET category_id = :category_id,
                 name = :name,
                 name_ar = COALESCE(:name_ar, name_ar),
                 price = :price,
                 description = :description,
                 description_ar = COALESCE(:description_ar, description_ar)
             WHERE id = :id'
        );
        $stmt->execute([
            'category_id' => $categoryId,
            'name' => $name,
            'name_ar' => $nameAr,
            'price' => $price,
            'description' => $description,
            'description_ar' => $descriptionAr,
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

    $stmt = $pdo->prepare('SELECT image FROM items WHERE id = :id');
    $stmt->execute(['id' => $id]);
    $image = $stmt->fetchColumn();

    $deleteStmt = $pdo->prepare('DELETE FROM items WHERE id = :id');
    $deleteStmt->execute(['id' => $id]);

    if ($image) {
        $path = dirname(__DIR__) . $image;
        if (is_file($path)) {
            unlink($path);
        }
    }

    redirect_with('?success=2');
}

redirect_with('?error=1');
