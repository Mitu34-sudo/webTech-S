<?php
session_start();

$username = $_POST['username'];
$password = $_POST['password'];

// Simple fixed login
if ($username == "admin" && $password == "1234") {
    $_SESSION['username'] = $username;
    header("Location: dashboard.php");
    exit();
} else {
    echo "Invalid username or password!";
    echo "<br><a href='login.html'>Try Again</a>";
}
?>