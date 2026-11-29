<?php

$host = "db_baap.mysql.dbaas.com.br";
$port = "3306";
$dbname = "NOME_DO_BANCO";
$username = "db_baap";
$password = getenv("DB_PASSWORD");

try {

    $pdo = new PDO(
        "mysql:host=$host;port=$port;dbname=$dbname;charset=utf8mb4",
        $username,
        $password
    );

    $pdo->setAttribute(
        PDO::ATTR_ERRMODE,
        PDO::ERRMODE_EXCEPTION
    );

    $pdo->setAttribute(
        PDO::ATTR_DEFAULT_FETCH_MODE,
        PDO::FETCH_ASSOC
    );

} catch (PDOException $e) {

    error_log($e->getMessage());

    die("Não foi possível conectar ao banco de dados.");

}