<?php

include "db.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name = $_POST["name"];
    $email = $_POST["email"];

    $sql = "INSERT INTO contacts (name, email) VALUES ('$name', '$email')";

    if (mysqli_query($conn, $sql)) {
        echo "<h2>Data Inserted Successfully!</h2>";
        echo "<a href='form.php'>Go Back</a>";
    } else {
        echo "Error: " . mysqli_error($conn);
    }

    mysqli_close($conn);

} else {
    echo "Invalid Request!";
}

?>