<!DOCTYPE html>
<html>

<head>

    <title>Library Management</title>

    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>

    <script src="ajax.js"></script>

</head>

<body>

<h2>Add Book</h2>

<input type="text" id="title" placeholder="Title">

<input type="text" id="author" placeholder="Author">

<input type="text" id="category" placeholder="Category">

<select id="status">

    <option>Available</option>
    <option>Issued</option>

</select>

<button onclick="addBook()">Add Book</button>

<hr>

<h2>Book List</h2>

<table border="1" width="100%">

    <thead>

        <tr>

            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Status</th>
            <th>Action</th>

        </tr>

    </thead>

    <tbody id="bookData">

    </tbody>

</table>

</body>
</html>