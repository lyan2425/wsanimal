-- CTRL + ENTER ejecutar selección
CREATE DATABASE VETERINARIA;
USE VETERINARIA;

CREATE TABLE animales
(
	id 			INT AUTO_INCREMENT PRIMARY KEY,
    nombre 		VARCHAR(40) 	NOT NULL,
    tipo 		VARCHAR(40) 	NOT NULL,
    raza		VARCHAR(40)		NOT NULL,
    genero 		ENUM("macho","hembra") 		NOT NULL,
    peso 		DECIMAL(5,2) 		NOT NULL,
    color 		VARCHAR(40) 		NOT NULL
)ENGINE = INNODB;

INSERT INTO animales (nombre, tipo, raza, genero, peso, color) VALUES
	('Firulais','Perro','Chusca','macho',10.5,'negro'),
	('Tom','Gato','siamés','macho',5.5,'blanco'),
	('Bills','Gato','Esfinge','macho',6.1,'morado'),
	('Kira','Perro','Paston Alemán','hembra',15.5,'plomo');
 

SELECT * FROM animales;