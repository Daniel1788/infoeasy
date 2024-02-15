<?php
/* Database credentials. Assuming you are running MySQL
server with default setting (user 'root' with no password) */
define('DB_HOST', 'aws-0-eu-central-1.pooler.supabase.com');
define('DB_PORT','5432');
define('DB_USER', 'postgres.gnoiespjmafsrbrtbjrt');
define('DB_PASSWORD', '');
define('DB_NAME', 'postgres');
 
/* Attempt to connect to MySQL database */
$link = mysqli_connect(DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME);
 
// Check connection
if($link === false){
    die("ERROR: Could not connect. " . mysqli_connect_error());
}
