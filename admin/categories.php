<?php
declare(strict_types=1);

require_once __DIR__ . '/auth.php';
require_once __DIR__ . '/../config/db.php';

$categories = $pdo->query('SELECT id, name, name_ar, image FROM categories ORDER BY name')->fetchAll();

function admin_image_url(?string $path): string
{
    if (!$path) {
        return '';
    }
    if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://') || str_starts_with($path, '/')) {
        return $path;
    }
    if (!str_contains($path, '/')) {
        return '../uploads/categories/' . $path;
    }
    return '../' . ltrim($path, '/');
}
$error = $_GET['error'] ?? '';
$success = $_GET['success'] ?? '';
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Manage Categories</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f6f6f6;
            margin: 0;
        }
        .app {
            display: flex;
            min-height: 100vh;
        }
        .sidebar {
            width: 220px;
            background: #111;
            color: #fff;
            padding: 24px 18px;
            box-sizing: border-box;
        }
        .brand {
            font-size: 18px;
            font-weight: bold;
            margin-bottom: 24px;
        }
        .nav-link {
            display: block;
            color: #cfcfcf;
            text-decoration: none;
            padding: 10px 12px;
            border-radius: 6px;
            margin-bottom: 8px;
        }
        .nav-link.active,
        .nav-link:hover {
            background: #2a2a2a;
            color: #fff;
        }
        .logout-link {
            margin-top: 16px;
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .content {
            flex: 1;
            padding: 24px;
        }
        .container {
            max-width: 1000px;
            margin: 0 auto;
        }
        h1 {
            margin: 0 0 16px;
        }
        .card {
            background: #fff;
            padding: 16px;
            border-radius: 8px;
            box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
            margin-bottom: 20px;
        }
        label {
            display: block;
            margin: 10px 0 6px;
            font-size: 14px;
        }
        input {
            width: 100%;
            padding: 8px;
            border: 1px solid #ccc;
            border-radius: 6px;
            box-sizing: border-box;
        }
        .actions {
            display: flex;
            gap: 8px;
            margin-top: 12px;
        }
        button {
            padding: 8px 14px;
            border: 0;
            border-radius: 6px;
            background: #111;
            color: #fff;
            cursor: pointer;
        }
        .danger {
            background: #b00020;
        }
        table {
            width: 100%;
            border-collapse: collapse;
        }
        th, td {
            border-bottom: 1px solid #eee;
            padding: 10px;
            text-align: left;
            vertical-align: top;
        }
        .message {
            padding: 10px 12px;
            border-radius: 6px;
            margin-bottom: 12px;
            font-size: 14px;
        }
        .message.error {
            background: #fde7ea;
            color: #b00020;
        }
        .message.success {
            background: #e7f6ea;
            color: #0a7a2b;
        }
        .thumb {
            max-width: 80px;
            height: auto;
            display: block;
        }
        .help {
            font-size: 12px;
            color: #555;
        }
        @media (max-width: 900px) {
            .app {
                flex-direction: column;
            }
            .sidebar {
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
            }
            .sidebar nav {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
            }
            .nav-link {
                margin-bottom: 0;
            }
            .logout-link {
                margin-top: 0;
            }
            .content {
                padding: 16px;
            }
        }
        @media (max-width: 600px) {
            .sidebar {
                flex-direction: column;
                align-items: flex-start;
            }
            .sidebar nav {
                width: 100%;
            }
            .nav-link {
                width: 100%;
            }
            .row {
                grid-template-columns: 1fr;
            }
            table, thead, tbody, th, td, tr {
                display: block;
            }
            thead {
                display: none;
            }
            tr {
                margin-bottom: 16px;
                border: 1px solid #eee;
                border-radius: 8px;
                padding: 10px;
                background: #fafafa;
            }
            td {
                border: 0;
                padding: 6px 0;
            }
            td::before {
                content: attr(data-label);
                display: block;
                font-size: 12px;
                color: #666;
                margin-bottom: 2px;
                text-transform: uppercase;
                letter-spacing: 0.02em;
            }
        }
    </style>
</head>
<body>
    <div class="app">
        <aside class="sidebar">
            <div class="brand">E22 Admin</div>
            <nav>
                <a class="nav-link active" href="categories.php">Categories</a>
                <a class="nav-link" href="items.php">Items</a>
                <a class="nav-link logout-link" href="logout.php">Logout</a>
            </nav>
        </aside>
        <main class="content">
            <div class="container">
                <h1>Manage Categories</h1>

                <?php if ($error === '1'): ?>
                    <div class="message error">Please enter a category name.</div>
                <?php elseif ($error === '2'): ?>
                    <div class="message error">Image upload failed. Try again.</div>
                <?php elseif ($error === '3'): ?>
                    <div class="message error">Delete failed. Remove related items first.</div>
                <?php elseif ($success === '1'): ?>
                    <div class="message success">Category saved successfully.</div>
                <?php elseif ($success === '2'): ?>
                    <div class="message success">Category deleted successfully.</div>
                <?php endif; ?>

                <div class="card">
                    <h2>Add Category</h2>
                    <form method="POST" action="../api/categories.php" enctype="multipart/form-data">
                        <input type="hidden" name="action" value="add">
                        <label for="add-name">Name</label>
                        <input id="add-name" name="name" type="text" required>
                        <label for="add-name-ar">Name (Arabic)</label>
                        <input id="add-name-ar" name="name_ar" type="text" placeholder="Optional">
                        <label for="add-image">Image (optional)</label>
                        <input id="add-image" name="image" type="file" accept="image/*">
                        <p class="help">Uploads to /uploads/categories/</p>
                        <div class="actions">
                            <button type="submit">Add Category</button>
                        </div>
                    </form>
                </div>

                <div class="card">
                    <h2>Existing Categories</h2>
                    <?php if (empty($categories)): ?>
                        <p>No categories yet.</p>
                    <?php else: ?>
                        <table>
                            <thead>
                                <tr>
                                    <th>Image</th>
                                    <th>Name</th>
                                    <th>Edit</th>
                                    <th>Delete</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php foreach ($categories as $category): ?>
                                    <tr>
                                        <td data-label="Image">
                                        <?php if (!empty($category['image'])): ?>
                                            <img class="thumb" src="<?php echo htmlspecialchars(admin_image_url($category['image'])); ?>" alt="">
                                            <?php endif; ?>
                                        </td>
                                        <td data-label="Name">
                                            <strong><?php echo htmlspecialchars($category['name']); ?></strong>
                                        </td>
                                        <td data-label="Edit">
                                            <form method="POST" action="../api/categories.php" enctype="multipart/form-data">
                                                <input type="hidden" name="action" value="edit">
                                                <input type="hidden" name="id" value="<?php echo (int) $category['id']; ?>">
                                                <label>Name</label>
                                                <input name="name" type="text" value="<?php echo htmlspecialchars($category['name']); ?>" required>
                                                <label>Name (Arabic)</label>
                                                <input name="name_ar" type="text" value="<?php echo htmlspecialchars($category['name_ar'] ?? ''); ?>" placeholder="Optional">
                                                <label>Replace Image (optional)</label>
                                                <input name="image" type="file" accept="image/*">
                                                <div class="actions">
                                                    <button type="submit">Save</button>
                                                </div>
                                            </form>
                                        </td>
                                        <td data-label="Delete">
                                            <form method="POST" action="../api/categories.php" onsubmit="return confirm('Delete this category?');">
                                                <input type="hidden" name="action" value="delete">
                                                <input type="hidden" name="id" value="<?php echo (int) $category['id']; ?>">
                                                <button class="danger" type="submit">Delete</button>
                                            </form>
                                        </td>
                                    </tr>
                                <?php endforeach; ?>
                            </tbody>
                        </table>
                    <?php endif; ?>
                </div>
            </div>
        </main>
    </div>
</body>
</html>
