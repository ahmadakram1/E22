<?php
declare(strict_types=1);

require_once __DIR__ . '/auth.php';
require_once __DIR__ . '/../config/db.php';

$categories = $pdo->query('SELECT id, name FROM categories ORDER BY name')->fetchAll();

$search = trim((string) ($_GET['q'] ?? ''));
$page = max(1, (int) ($_GET['page'] ?? 1));
$perPage = 10;
$params = [];
$whereSql = '';

if ($search !== '') {
    $whereSql = 'WHERE items.name LIKE :q_name
        OR items.name_ar LIKE :q_name_ar
        OR items.description LIKE :q_desc
        OR items.description_ar LIKE :q_desc_ar
        OR categories.name LIKE :q_cat';
    $like = '%' . $search . '%';
    $params['q_name'] = $like;
    $params['q_name_ar'] = $like;
    $params['q_desc'] = $like;
    $params['q_desc_ar'] = $like;
    $params['q_cat'] = $like;
}

$countStmt = $pdo->prepare(
    'SELECT COUNT(*)
     FROM items
     JOIN categories ON categories.id = items.category_id
     ' . $whereSql
);
$countStmt->execute($params);
$totalItems = (int) $countStmt->fetchColumn();
$totalPages = max(1, (int) ceil($totalItems / $perPage));
$page = min($page, $totalPages);
$offset = ($page - 1) * $perPage;

$itemsStmt = $pdo->prepare(
    'SELECT items.id, items.name, items.name_ar, items.price, items.description, items.description_ar, items.image, items.category_id, categories.name AS category_name
     FROM items
     JOIN categories ON categories.id = items.category_id
     ' . $whereSql . '
     ORDER BY items.id DESC
     LIMIT :limit OFFSET :offset'
);
foreach ($params as $key => $value) {
    $itemsStmt->bindValue(':' . $key, $value, PDO::PARAM_STR);
}
$itemsStmt->bindValue(':limit', $perPage, PDO::PARAM_INT);
$itemsStmt->bindValue(':offset', $offset, PDO::PARAM_INT);
$itemsStmt->execute();
$items = $itemsStmt->fetchAll();

$error = $_GET['error'] ?? '';
$success = $_GET['success'] ?? '';

function admin_image_url(?string $path): string
{
    if (!$path) {
        return '';
    }
    if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://') || str_starts_with($path, '/')) {
        return $path;
    }
    return '../' . ltrim($path, '/');
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Manage Items</title>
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
        input, select, textarea {
            width: 100%;
            padding: 8px;
            border: 1px solid #ccc;
            border-radius: 6px;
            box-sizing: border-box;
        }
        textarea {
            min-height: 80px;
        }
        .row {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 12px;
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
        .toolbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin-bottom: 12px;
            flex-wrap: wrap;
        }
        .search-form {
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .search-form input {
            min-width: 220px;
        }
        .link-button {
            display: inline-block;
            padding: 8px 12px;
            border-radius: 6px;
            border: 1px solid #ddd;
            text-decoration: none;
            color: #222;
            background: #fff;
        }
        .pagination {
            display: flex;
            justify-content: center;
            gap: 6px;
            margin-top: 16px;
            flex-wrap: wrap;
        }
        .page-link {
            padding: 6px 10px;
            border-radius: 6px;
            border: 1px solid #ddd;
            text-decoration: none;
            color: #222;
            background: #fff;
        }
        .page-link.active {
            background: #111;
            color: #fff;
            border-color: #111;
        }
        .page-link.disabled {
            opacity: 0.5;
            pointer-events: none;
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
                <a class="nav-link" href="categories.php">Categories</a>
                <a class="nav-link active" href="items.php">Items</a>
                <a class="nav-link logout-link" href="logout.php">Logout</a>
            </nav>
        </aside>
        <main class="content">
            <div class="container">
                <h1>Manage Items</h1>

        <?php if ($error === '1'): ?>
            <div class="message error">Please fill all required fields.</div>
        <?php elseif ($error === '2'): ?>
            <div class="message error">Image upload failed. Try again.</div>
        <?php elseif ($error === '3'): ?>
            <div class="message error">Invalid category selected.</div>
        <?php elseif ($success === '1'): ?>
            <div class="message success">Item saved successfully.</div>
        <?php elseif ($success === '2'): ?>
            <div class="message success">Item deleted successfully.</div>
        <?php endif; ?>

        <div class="card">
            <h2>Add Item</h2>
            <form method="POST" action="../api/items.php" enctype="multipart/form-data">
                <input type="hidden" name="action" value="add">
                <div class="row">
                    <div>
                        <label for="add-name">Name</label>
                        <input id="add-name" name="name" type="text" required>
                    </div>
                    <div>
                        <label for="add-name-ar">Name (Arabic)</label>
                        <input id="add-name-ar" name="name_ar" type="text" placeholder="Optional">
                    </div>
                    <div>
                        <label for="add-price">Price</label>
                        <input id="add-price" name="price" type="number" step="0.01" min="0" required>
                    </div>
                    <div>
                        <label for="add-category">Category</label>
                        <select id="add-category" name="category_id" required>
                            <option value="">Select category</option>
                            <?php foreach ($categories as $category): ?>
                                <option value="<?php echo (int) $category['id']; ?>">
                                    <?php echo htmlspecialchars($category['name']); ?>
                                </option>
                            <?php endforeach; ?>
                        </select>
                    </div>
                </div>
                <label for="add-description">Description</label>
                <textarea id="add-description" name="description" required></textarea>
                <label for="add-description-ar">Description (Arabic)</label>
                <textarea id="add-description-ar" name="description_ar" placeholder="Optional"></textarea>
                <label for="add-image">Image</label>
                <input id="add-image" name="image" type="file" accept="image/*" required>
                <p class="help">Uploads to /uploads/items/</p>
                <div class="actions">
                    <button type="submit">Add Item</button>
                </div>
            </form>
        </div>

        <div class="card">
            <h2>Existing Items</h2>
            <div class="toolbar">
                <form class="search-form" method="GET" action="items.php">
                    <input type="text" name="q" placeholder="Search items..." value="<?php echo htmlspecialchars($search); ?>">
                    <button type="submit">Search</button>
                </form>
                <?php if ($search !== ''): ?>
                    <a class="link-button" href="items.php">Clear</a>
                <?php endif; ?>
            </div>
            <?php if (empty($items)): ?>
                <p>No items yet.</p>
            <?php else: ?>
                <table>
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Details</th>
                            <th>Edit</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($items as $item): ?>
                            <tr>
                                <td data-label="Image">
                                    <?php if (!empty($item['image'])): ?>
                                        <img class="thumb" src="<?php echo htmlspecialchars(admin_image_url($item['image'])); ?>" alt="">
                                    <?php endif; ?>
                                </td>
                                <td data-label="Details">
                                    <strong><?php echo htmlspecialchars($item['name']); ?></strong><br>
                                    <?php echo htmlspecialchars($item['category_name']); ?> |
                                    <?php echo number_format((float) $item['price'], 2); ?> AED
                                    <div class="help"><?php echo htmlspecialchars($item['description']); ?></div>
                                </td>
                                <td data-label="Edit">
                                    <form method="POST" action="../api/items.php" enctype="multipart/form-data">
                                        <input type="hidden" name="action" value="edit">
                                        <input type="hidden" name="id" value="<?php echo (int) $item['id']; ?>">
                                        <label>Name</label>
                                        <input name="name" type="text" value="<?php echo htmlspecialchars($item['name']); ?>" required>
                                        <label>Name (Arabic)</label>
                                        <input name="name_ar" type="text" value="<?php echo htmlspecialchars($item['name_ar'] ?? ''); ?>" placeholder="Optional">
                                        <label>Price</label>
                                        <input name="price" type="number" step="0.01" min="0" value="<?php echo htmlspecialchars((string) $item['price']); ?>" required>
                                        <label>Category</label>
                                        <select name="category_id" required>
                                            <?php foreach ($categories as $category): ?>
                                                <option value="<?php echo (int) $category['id']; ?>" <?php echo ((int) $category['id'] === (int) $item['category_id']) ? 'selected' : ''; ?>>
                                                    <?php echo htmlspecialchars($category['name']); ?>
                                                </option>
                                            <?php endforeach; ?>
                                        </select>
                                        <label>Description</label>
                                        <textarea name="description" required><?php echo htmlspecialchars($item['description']); ?></textarea>
                                        <label>Description (Arabic)</label>
                                        <textarea name="description_ar" placeholder="Optional"><?php echo htmlspecialchars($item['description_ar'] ?? ''); ?></textarea>
                                        <label>Replace Image (optional)</label>
                                        <input name="image" type="file" accept="image/*">
                                        <div class="actions">
                                            <button type="submit">Save</button>
                                        </div>
                                    </form>
                                </td>
                                <td data-label="Delete">
                                    <form method="POST" action="../api/items.php" onsubmit="return confirm('Delete this item?');">
                                        <input type="hidden" name="action" value="delete">
                                        <input type="hidden" name="id" value="<?php echo (int) $item['id']; ?>">
                                        <button class="danger" type="submit">Delete</button>
                                    </form>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
                <?php if ($totalPages > 1): ?>
                    <div class="pagination">
                        <?php
                        $baseQuery = [];
                        if ($search !== '') {
                            $baseQuery['q'] = $search;
                        }
                        $prevPage = max(1, $page - 1);
                        $nextPage = min($totalPages, $page + 1);
                        $prevQuery = http_build_query(array_merge($baseQuery, ['page' => $prevPage]));
                        $nextQuery = http_build_query(array_merge($baseQuery, ['page' => $nextPage]));
                        ?>
                        <a class="page-link <?php echo $page === 1 ? 'disabled' : ''; ?>" href="items.php?<?php echo $prevQuery; ?>">Prev</a>
                        <?php for ($i = 1; $i <= $totalPages; $i++): ?>
                            <?php $pageQuery = http_build_query(array_merge($baseQuery, ['page' => $i])); ?>
                            <a class="page-link <?php echo $i === $page ? 'active' : ''; ?>" href="items.php?<?php echo $pageQuery; ?>">
                                <?php echo $i; ?>
                            </a>
                        <?php endfor; ?>
                        <a class="page-link <?php echo $page === $totalPages ? 'disabled' : ''; ?>" href="items.php?<?php echo $nextQuery; ?>">Next</a>
                    </div>
                <?php endif; ?>
            <?php endif; ?>
        </div>
            </div>
        </main>
    </div>
</body>
</html>
